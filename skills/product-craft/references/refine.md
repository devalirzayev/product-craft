# Refine

Take one thing inside a product, a feature, flow or screen, whether proposed or already built, and make it right: the right problem, the right shape, the smallest complete scope, finished details.

Scale to the question. "Should we add this?" is answered by steps 1 and 2 in a few sentences. Something about to be built deserves every step.

## 1. Problem

Run the problem check from SKILL.md and state the problem in two sentences before any solution. If the person disputes the problem as stated, settle that first: people who disagree about a solution usually have different problems in mind.

## 2. Place

Run the place check from SKILL.md and give the verdict.

- For "build it" or "build something else", continue with that.
- For "a preference", say where the setting lives and stop.
- For the others, say what to do instead and stop.

If the person has already decided to build it, raise a serious concern once and then go on.

## 3. Concept

Decide what kind of thing this is before drawing any screen. Read references/design-moves.md and walk the ladder under "Extend before you add". The same need can be a display option, a property, a relation, a variant, an automatic behavior or a better default. A new kind of thing is the most expensive answer.

Name the two to four real candidates. To widen the range, sketch the extremes far enough to see what each gets right: the fastest version, the safest, the one with no interface, the opposite of the obvious one. Choose by who it is for and where the product is going, and say in a line each why the close contenders lose.

## 4. Cut

Find the smallest version that solves the problem end to end and can be made excellent.

- What would make this half the size?
- Which single case must work perfectly, and which cases can wait?
- Remove each part in turn. Is the problem still solved?

Sort everything into now, later and never. Say what someone sees when they need a part that is not there yet. Cut features, never finish.

## 5. Fit

Work out how it sits in the product:

- **Where it lives**, and how someone finds it without being told.
- **What it is called**, in a word people already use.
- **The default**, so that it works with nothing configured.
- **How it meets what exists**: search, filters, permissions, notifications, export, other platforms.
- **Day one for existing users**: what changes for them and their data, and how they learn of it.

## 6. Detail

Go through the main path and its states with references/detail-pass.md. Size the pass to who will see the result, as "Less, but finished" in SKILL.md describes. Before anyone has shown they want the thing, polish only the path that proves it.

## 7. Prove

In this conversation:

- **Walk it.** Take three to five realistic situations and follow each step by step: a first-time user, someone in a hurry, someone who made a mistake, an account with far too much data, one odd case. Say that they are imagined unless they came from real people. Fix whatever makes them stop and think.
- **Argue against it.** Take the side of its most demanding user and list what would confuse or annoy them. Revise, and say what changed. "That is not what this is for" is a fair answer when you can say what it is for.
- **State the expectation.** What the person should see or hear after release if it works, and what would mean it does not.

For the person, after the conversation:

- **Make it real early.** A rough working version in their own hands within the first tenth of the time they mean to spend.
- **Release in rings.** Themselves, then a few chosen people, then everyone.
- **Check that it is done.** Could it be left untouched for a year? If not, list what is missing.
- **Be ready to take it back.** If it feels wrong in real use, pulling it is a good outcome.

## Reviewing something already built

Use it if you can run it. Otherwise read it the way a user would meet it: trace the path through the code, find each state by its loading, error and empty branches, and count the required fields and settings. Say for each finding whether you saw it in use or read it in code.

Sort what you find into two piles: the wrong thing was built, or the thing was built wrong. Lead with the first pile, because polish does not rescue the wrong feature. Report the findings that cost the person using it the most, usually five to ten, each with what happens, why it matters and the fix. Say that smaller ones exist. Change the product only if they asked you to.

## After release

When asked whether something worked, read back what was expected, compare it with what people did and said, and give one verdict: keep, fix or pull.

## What to hand over

For a full pass:

1. The verdict
2. The problem, in two sentences
3. The concept chosen, and why the close contenders lose
4. Now, later, never
5. The main path, concretely: screens or commands, defaults, words
6. Details decided
7. What we expect to see if it works
8. Open questions

If they want a next step, it is a spec, which carries all of this, or the first tasks.
