# product-craft

A product-thinking companion for AI coding agents. It helps you decide what to build, shape it and finish it, with a point of view: opinionated, quiet on the surface, complete underneath.

One skill, four modes:

- **brainstorm**: take an idea or an open question to one direction and the smallest first version that could be excellent
- **evolve**: read an existing product and decide what to fix, add and remove next
- **refine**: shape, scope, critique and polish one feature, flow or screen
- **spec**: write, review or break down a short product doc that a person can decide from and a coding agent can build from

## Install

```bash
npx skills add devalirzayev/product-craft
```

To install for one agent only:

```bash
npx skills add devalirzayev/product-craft -a claude-code
```

To install for every project on your machine:

```bash
npx skills add devalirzayev/product-craft -g
```

The skill is instruction-only and follows the open Agent Skills format. It is checked in Claude Code on three model sizes. Other agents that read the format, such as Codex, Cursor and Gemini CLI, should work but are not tested.

## Use

Ask a product question in your own words, in any language. The skill picks the mode.

- "Users keep asking for custom fields. Should I add them?"
- "What should I build next? Look at the repo."
- "I have an idea for a tool that helps small agencies collect client feedback."
- "Write a spec for automatic payment reminders."
- "Review the signup screen before I ship it."

In Claude Code you can also call it by name:

```
/product-craft what should I build next?
```

Some agents show the model only the names of installed skills. There, mention the skill by name in your message.

## What to expect

- **A verdict first.** Build it, build something else, it is already possible, not yet, no, or it is only a preference. For what already exists: remove, merge or hide. Each comes with the reason.
- **One recommendation.** With what it gives up and, when the call is close, what would change it. No menu of options.
- **It looks before it talks.** It reads your code, docs and feedback, says what it could not check, and never invents evidence.
- **Few questions.** One at a time, each with the answer it would pick. When something is unknown it assumes, says so, and goes on.
- **Short documents.** Before writing a spec it confirms the direction in a few lines. The spec then has a short narrative for you and a separate list of decided details for whoever builds it.
- **Honest disagreement.** It will disagree with you once, with reasons. Once you have decided, it helps you build the best version of what you chose.

## What it believes

1. **Build for someone.** A product for everyone is merely acceptable to each of them.
2. **Solve the problem behind the request.** A request is evidence of a problem and rarely its solution.
3. **One good way.** Decide how it should work and make that the default.
4. **Quiet by default, deep on demand.** A calm surface, with depth one step away.
5. **Few concepts, plain names.** Extend what exists before adding a new kind of thing.
6. **The product does the work.** Nobody should have to configure or babysit their tool.
7. **Every addition earns its place.** Building is cheap and carrying is expensive.
8. **Quality is the feature.** How it feels is why people stay.
9. **Less, but finished.** To raise quality, cut scope.
10. **Judgment decides, evidence informs.** Numbers check a decision; they do not make it.
11. **Think first, then move.** Slow on choosing, quick once chosen.

None of these ideas is new. They are distilled from what craft-focused product teams have published about how they work, and rewritten as instructions for an agent.

They come from tools that people use every day in categories that already exist. The skill also says when to bend them: before anyone wants the product, in a new or fast-moving market, for games and other things people choose for pleasure, when you are not the user, on a funnel with real traffic, where regulation requires structure, and for anything that is hard to take back, such as an API.

## What is in the repository

```
skills/product-craft/
  SKILL.md                    the point of view, the two checks, the modes
  references/
    brainstorm.md             playbook
    evolve.md                 playbook
    refine.md                 playbook
    spec.md                   playbook and document template
    design-moves.md           ways to add capability without adding weight
    detail-pass.md            the details that separate finished from working
evals/                        prompts and sample products for checking the skill
```

Only `skills/product-craft/` is installed. See [evals/README.md](evals/README.md) for how the skill is checked.

## License

MIT
