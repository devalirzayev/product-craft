# Spec

Write, review or break down a document that a person can decide from and a builder, human or agent, can build from.

A spec gives everyone the same picture: the situation, the intent, and the decisions that matter. If the project has its own format, or the person asks for one, use it. The thinking matters more than the headings.

Contents: before writing · the document · writing it · testing the spec · reviewing a spec · turning it into tasks

Size it to the decision. A small fix needs no spec. Most features need one page of narrative, about 400 words; a large project needs two. Past 800 words, either the project is too big or detail has leaked into the narrative. Decided details go in their own list at the end, which the budget does not count.

## Before writing

1. **Check the problem.** Run the problem check and the place check from SKILL.md, unless this conversation already did. A careful spec for the wrong thing is worse than no spec.
2. **Gather what is known.** Feedback in people's own words, earlier notes and attempts, the code this touches. Name the open questions.
3. **Settle what you can.** Decide the questions that have a defensible answer and record the reason. Leave for the person only the decisions that are theirs, each with the answer you would pick.
4. **Play it back and stop.** Send the playback that "Confirm before writing a spec" in SKILL.md describes, and end your reply there. The document is written in a later reply, after a yes.

## The document

```markdown
# Name of the project, in plain words

Owner: one person · Status: Draft

## Why

The problem, who has it, and how we know. People's own words where they exist.
Why now, and what happens if we do nothing.

## What

The shape of the solution in one short paragraph.

**Main path**

1. Where the person starts
2. What they do
3. What they get

**Decisions**

- Decision, and the reason for it

**Not doing**

- Thing left out, and why. If it is only postponed, what would bring it back.

## How

Only the choices that are expensive to reverse or that shape the experience.
What this builds on.

## Stages

- **Ourselves**: the smallest version we can use
- **A few people**: what chosen users need before they see it
- **Everyone**: what must be true before release

## How we will know

What we expect to see or hear if this worked, and what would mean it did not.

## Open questions

- Question, and who decides or how we will find out

## Details for the builder

Decided states, defaults, exact wording and edge behavior, and how to check each.
A list. Only what has been decided.
```

## Writing it

- **Why carries the weight.** Someone who reads only that section should understand what is wrong today, for whom, and how we know. Where no evidence exists, say what the belief rests on.
- **Describe the experience.** Walk the main path as the person will live it, or as the calling program will for something with no screen. Name the defaults.
- **Record decisions with their reasons.** Keep the ones someone would otherwise get wrong or argue about, usually five or fewer. The "Not doing" list prevents more wasted work than the feature list.
- **Use the product's own words.** Write as you would explain it to a teammate.
- **Keep How short.** It covers what is expensive to reverse or shapes the experience.
- **Use the stages this project really has.** Each is a definition of done, usable on its own. A product with no users yet has two.
- **Make "How we will know" plain.** For a change to a funnel with real traffic, name the experiment instead: what is compared, on whom, for how long, and what result changes the decision.
- **Give the builder what is decided.** A building agent fills every gap with a default, so decided states, wording and edge behavior belong in the list at the end. What is undecided belongs in Open questions.
- **Leave out any section with nothing to say.**

## Testing the spec

Run these before handing it over, and fix the spec when one fails.

- **Length.** Count the words above "Details for the builder", or estimate if you cannot count. Over 800 fails: cut scope, or move detail down into the builder's list. Tell the person the count.
- **Cold read.** If you can hand the Why section to a reader with no context, ask them to state the problem back. Otherwise reread it as someone who missed the conversation. It fails when the problem cannot be restated from that section alone.
- **Announcement.** Write the two sentences you would publish when it ships. It fails when they name nobody who is better off, or need an "and" to join unrelated things.
- **Cut.** Remove each part of *What* in turn. If the problem is still solved without it, that part moves to a later stage.
- **Walk.** Follow the main path through three realistic situations, one of them awkward. Note every place the person must stop and think.

## Reviewing a spec

Run the same tests on a spec someone else wrote and report what fails, direction before detail.

## Turning it into tasks

When the person is ready to build, break the first stage into tasks. Later stages will change, so leave them whole.

- Each task names one outcome and how to tell that it is done.
- Each is small enough to finish and check in one sitting.
- Each carries what the builder does not already know: why it matters, the constraint that is easy to miss, and where the spec is. A coding agent needs this most.
- A task that comes from feedback carries the person's own words.
- A time-boxed exploration is a task too.

Keep the spec current. When a decision changes, change the document.
