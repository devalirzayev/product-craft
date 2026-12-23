# Evolve

Decide what an existing product should become next: what to fix, add, change and remove.

The result is a short direction and the next few projects. Expect to recommend taking things away.

## 1. Learn the product as it is

Read before judging. From the code, docs, screens or a running copy, reconstruct:

- **What it is for**, in one sentence, and for whom. If the sentence cannot be written from what you see, that is the first finding.
- **The things it is made of**: its objects and how they relate. Note duplicates and near-duplicates.
- **The main path**: what a person does, start to finish, to get the thing they came for. Count the steps, decisions and waits. A product with two kinds of user has two main paths.
- **The surface**: navigation items, settings, options. Count them.
- **The words**: where two names mean one thing, or one name means two.

If you can run it, walk the main path yourself. If you can only read code, trace the path through the routes and handlers. Say which you did.

## 2. Gather the evidence

- **What people say.** Feedback, support threads, reviews, interviews. Keep the quotes and who said them. Give most weight to the people the product is for.
- **What people do.** Usage numbers, if they exist. Use them to check beliefs, not to rank features: a rarely used feature may be vital to the best customers, and a popular one may be a workaround.
- **What people built around it.** Workarounds, exports, things kept in another tool. These show real needs more reliably than requests.
- **What the owner notices** using it every day.
- **What shipped recently.** Is the product getting better at its job, or only bigger?

If there are no users or no feedback yet, say so plainly. Then the first project is getting the product in front of a few of the right people, and another feature can wait.

## 3. Diagnose

Look in this order. It is an order of attention, and a bug is still fixed when it is found.

1. **The main path.** Every step, wait and decision on it is paid by every user every time. Friction here outweighs any missing feature.
2. **Blockers.** What stops the right people from starting or staying? Check that each one truly blocks and does not merely annoy.
3. **Problems behind requests.** Sort them as described below.
4. **Dead weight.** Features, settings, objects and navigation that would not be added today: used by few, duplicating something else, standing in for an unfinished decision, or making users build what the product should simply do. Give each a verdict with the place check from SKILL.md: remove, merge or hide.
5. **Coherence.** The same job done two ways, names that drift, things in unpredictable places. When this is everywhere, patching one screen at a time makes it worse; plan one sweep across the whole product.
6. **Quality debt.** Slow spots, rough states, bugs. Bugs stay off the roadmap: each one is fixed now or explicitly declined.

## Sorting requests

Group requests by the problem behind them. Ten different asks are often one problem, and one ask often hides three.

For each group:

- **Who is asking?** The people the product is for count most. A loud request from someone it is not for can pull the product off course. A request tied to a large customer gets the same questions, and "not yet" keeps that door open.
- **What were they trying to do?** Read their words for the situation and set the suggested solution aside. When you can ask, ask about the last time they needed it and what happened. People describe how they wish they worked; the last real case shows how they do.
- **How many, and how badly?** Something that stops people from using the product outranks something that would be nice. A long list of wishes usually has three that matter. One report can be enough when it exposes an assumption nobody tested.
- **Is there a dense core?** A broad request often has one concentrated use behind much of it. Build for that use properly; the general mechanism that was asked for rarely deserves building.

Then run the place check from SKILL.md and give each group one verdict.

Keep what remains as a short list of accepted problems, each with what you currently believe about it. Requests need not be stored forever, because the important ones return.

## 4. Direction

Choose one to three themes. A theme states what will be true for someone: "sending takes one screen" is a theme, and "improve the editor" is a category.

Prefer themes that serve the people the product already has. Following the same person to the next step of their work is safer growth than reaching for a different person.

Everything outside the themes waits. Things buyers require before they can say yes, such as an export or a compliance report, get the minimum, done once.

## 5. Sequence

Name the next three to five projects.

- **Size.** Each small enough to finish and put into real use before the next one starts. Split anything larger into stages that are each worth releasing.
- **Order.** First what unblocks people now, then what makes later work easier. Give the reason for the order.
- **Mix.** Fixes and removals alongside additions.
- **Reach.** Changes to what everyone touches daily, such as navigation and the main path, cost every user some relearning. Make them rarely and on purpose.

## What to hand over

A short review, in this order:

1. What the product is for, in one sentence
2. What you looked at and how, and what you could not check
3. The findings that matter, each with its evidence
4. Direction: one to three themes
5. Next projects, in order, each with a one-line reason
6. Remove, merge or hide
7. Verdicts on the requests, one line each
8. What would change this plan

If they want a next step, it is refining or speccing the first project.
