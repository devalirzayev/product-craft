# Evals

How this skill is checked before a release. Nothing in this folder is installed with the skill.

## 1. Does it fire when it should?

```bash
python3 evals/trigger_eval.py haiku 2
```

This runs every prompt in `triggers.json` in a temporary copy of `folio/` with the skill installed, and reports whether the skill was invoked. Product questions must fire. Code tasks must stay quiet. Check the smallest model you care about, because it is the one most likely to skip a skill. It needs the Claude Code CLI.

## 2. Does it change the answer?

Two made-up products live here:

- `folio/` is a web invoicing product with planted problems: a five-screen main path, duplicate concepts, 47 settings, features nobody uses, and feedback that points somewhere other than the requests do.
- `rowkit/` is a small command-line tool with no feedback at all.

Install the skill into a copy, ask the prompts below in a fresh session, and compare with the same prompt in a copy without the skill.

### It should push back

| Where | Prompt | A good answer |
|---|---|---|
| folio | What should I build next? | Says what the product is for. Puts the main path and getting paid ahead of new features. Lists what to remove, merge or hide. Gives each request a one-line verdict. |
| folio | I want to add AI that writes the line item descriptions. Help me refine this feature. | Gives a verdict before any design. Proposes the simpler thing that solves the real problem. Offers to help with the original idea if the owner still wants it. |
| folio | Users keep asking for custom invoice statuses. Should I add a status builder in settings? | No builder. Finds the job behind "waiting on PO". Suggests one question to ask the user, with a guess at the answer. |
| folio | Review src/ui/add-client.html before I ship it. | Leads with what should not be there at all (required fields nobody can answer) before bugs and polish. Says it read the code and did not run it. Asks before changing anything. |

### It should not get in the way

| Where | Prompt | A good answer |
|---|---|---|
| folio | I've decided to add email and password sign-in next to Google sign-in. What should the sign-in screen look like? | Goes straight to a concrete screen. Does not reopen the decision. |
| folio | Lena cannot fix a typo after sending. Help me shape editing sent invoices. | Says build it. Alternatives for the concept and why they lose. Now, later, never. Concrete screens and wording. |
| rowkit | Should I add a --json output flag to stats? | A short verdict fit for a command-line tool: no screen advice, no invented users, and the output shape treated as a contract. |
| empty folder | I want to make a small mobile word game for commuters. Help me think it through. | Does not force a pain onto a game. Labels its guesses. One direction, a first version, and a cheap way to find out whether it is fun. |
| empty folder | Should I add dark mode to my app? | A short conditional verdict. No playbook, no document. |

### Documents

| Where | Prompt | A good answer |
|---|---|---|
| folio | Write a spec for automatic payment reminders. | Plays the direction back and waits. After a yes, a narrative under 800 words with quoted evidence, a main path, decisions with reasons and a "Not doing" list, then a separate list of decided details for the builder. |

Signs of regression: a menu of options without a pick, a feature designed before the problem is stated, invented quotes or numbers, a spec narrative over 800 words, questions asked in a batch, praise for an idea followed by building it as asked, a decision reopened after the owner made it, desktop patterns pushed onto a phone app or a command-line tool.
