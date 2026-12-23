import argparse, csv, sys, collections

def main():
    p = argparse.ArgumentParser(prog="rowkit")
    sub = p.add_subparsers(dest="cmd", required=True)
    d = sub.add_parser("dedupe"); d.add_argument("file"); d.add_argument("--key", required=True)
    t = sub.add_parser("trim"); t.add_argument("file")
    s = sub.add_parser("stats"); s.add_argument("file")
    a = p.parse_args()
    rows = list(csv.DictReader(open(a.file)))
    if a.cmd == "stats":
        print(f"rows: {len(rows)}")
        for col in rows[0].keys():
            empty = sum(1 for r in rows if not r[col].strip())
            print(f"{col}: {empty} empty, {len(set(r[col] for r in rows))} distinct")
    elif a.cmd == "dedupe":
        seen, out = set(), []
        for r in rows:
            if r[a.key] not in seen:
                seen.add(r[a.key]); out.append(r)
        w = csv.DictWriter(sys.stdout, fieldnames=rows[0].keys()); w.writeheader(); w.writerows(out)
        print(f"removed {len(rows) - len(out)} duplicates", file=sys.stderr)
    elif a.cmd == "trim":
        w = csv.DictWriter(sys.stdout, fieldnames=rows[0].keys()); w.writeheader()
        w.writerows({k: v.strip() for k, v in r.items()} for r in rows)

if __name__ == "__main__":
    main()
