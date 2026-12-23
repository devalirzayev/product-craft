#!/usr/bin/env python3
"""Check that the skill fires on product questions and stays quiet on code tasks.

Needs the Claude Code CLI. Run from the repository root:

    python3 evals/trigger_eval.py            # default model, one run per prompt
    python3 evals/trigger_eval.py haiku 2    # model alias, runs per prompt

It copies evals/folio and the skill into a temporary project, asks each prompt
in evals/triggers.json, and reports whether the skill was invoked.
"""
import concurrent.futures as cf
import json
import pathlib
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILL = ROOT / "skills" / "product-craft"


def invoked(prompt, model, cwd):
    cmd = ["claude", "-p", prompt, "--output-format", "stream-json", "--verbose", "--max-turns", "4"]
    if model:
        cmd += ["--model", model]
    out = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=900).stdout
    for line in out.splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if event.get("type") != "assistant":
            continue
        for part in event.get("message", {}).get("content", []):
            if part.get("type") == "tool_use" and part.get("name") == "Skill" and "product-craft" in json.dumps(part.get("input", {})):
                return True
    return False


def main():
    model = sys.argv[1] if len(sys.argv) > 1 else None
    runs = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    prompts = json.loads((ROOT / "evals" / "triggers.json").read_text())
    with tempfile.TemporaryDirectory() as tmp:
        project = pathlib.Path(tmp) / "folio"
        shutil.copytree(ROOT / "evals" / "folio", project)
        shutil.copytree(SKILL, project / ".claude" / "skills" / "product-craft")
        subprocess.run(["git", "init", "-q"], cwd=project)
        cases = [(p, True) for p in prompts["should_trigger"]] + [(p, False) for p in prompts["should_not_trigger"]]
        with cf.ThreadPoolExecutor(max_workers=6) as pool:
            jobs = {(p, want): [pool.submit(invoked, p, model, project) for _ in range(runs)] for p, want in cases}
            failed = 0
            for (prompt, want), futures in jobs.items():
                fired = sum(f.result() for f in futures)
                ok = fired == runs if want else fired == 0
                failed += not ok
                print(f"{'ok  ' if ok else 'MISS'} expected={'fire' if want else 'quiet'} fired={fired}/{runs}  {prompt[:80]}")
    print(f"\n{len(cases) - failed}/{len(cases)} prompts behaved as expected")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
