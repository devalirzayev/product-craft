# Design moves

Ways to add capability without adding weight. Read this when deciding what shape a solution takes.

For any need, reach for the lightest move that solves it. The moves come from tools people use for hours a day, so apply the rule behind each one and use the conventions of the product's own surface. The moves under "Keep the surface quiet" assume a screen. In a phone app, a command line or an API, look for the equivalent: a long press, a flag with a sensible default, a parameter most callers never set.

Contents: keep the model small · decide for the user · keep the surface quiet · make it fast and safe · connect rather than rebuild · add intelligence quietly · change it over time

## Keep the model small

**Name the nouns.** List the things the product is made of, ideally ten or fewer, and say in one line how each relates to the others. If that takes more than a short paragraph, the set is too big, and each new feature will make it worse.

**One owner, one home.** Each item has one responsible person and one container at each level. Shared ownership feels flexible and hides who acts.

**Extend before you add.** Before introducing a new kind of thing, try these in order:

1. a display option on a view that exists (a board is the same list shown another way)
2. a property on a thing that exists
3. a relation between things that exist
4. a variant of a thing that exists
5. a mechanism the product already has, applied one level up or down (templates for notes become templates for notebooks)
6. a new role for an actor that exists (a guest is a member with fewer rights, not a separate portal)

**A new concept needs a workaround signal.** Add one when people are already faking it with what exists, and when it has its own life cycle, owner and reader. Users who create a contact called "Leads" to hold prospects are telling you a prospect deserves its own place.

**Fixed skeleton, free names.** Where people only differ in vocabulary, let them rename and add values inside categories the system defines. If every status belongs to "not started", "in progress" or "done", then reports, automation and defaults keep working whatever a team calls its steps. This is renaming, and it gives nobody a builder.

**Cap the scale.** Give a scale three to five values and refuse more. Extra levels make every choice harder and say nothing new.

## Decide for the user

**Made for the job.** Solve the main needs with features made for them. A kit that users assemble into their own solution never reaches the same quality, and it hands your design work to whoever administers the account.

**Build the general mechanism once.** The exception is how existing things are seen and found. Twenty requests for special lists are one request for filters and saved views, and each request becomes an option inside that mechanism. The test: a mechanism that changes how things are shown or found is general in a good way. One that lets users define new kinds of things or new behavior is a kit.

**Ship the default with the feature.** Switching something on should produce a working setup at once, with no empty configuration screen. A good default carries a practice: find where the best practitioners already agree and make that one click for everyone else.

**Curate the order.** Show things in the order most people need. When other orders are allowed later, yours stays the default.

**Put each choice at one level.** Taste is a personal preference. Process belongs to the group that shares it. A capability is a switch for the whole account. Where a shared default meets personal taste, offer the default with a personal override.

**One toggle, beside a recommendation.** When an escape hatch is truly needed, make it a single switch and say which side you recommend.

**Let signals do the bookkeeping.** List everything a person updates after the real action: status, dates, links, cleanup, telling others. Have the product do each one from signals it already has, with a toggle and at most one parameter.

**Derive what can be derived, and ask only for judgment.** Compute progress, totals and predictions. Ask a person for what only a person knows, in the smallest form that carries it, such as a status and one sentence.

**Let it clean itself.** Assume data rots. Give lists a default expiry, collapse old history, and make cleanup automatic and reversible so that it is nobody's chore.

## Keep the surface quiet

**Place it where attention already is.** Ask which screen the person is on at the moment of need, and add a panel, a tab or a line there. A new destination in the navigation is the most expensive placement. If you add one, say what leaves to pay for it.

**Absent until relevant.** An entry point for something not everyone uses appears when there is something behind it or when someone switched it on. Until then it is simply not there.

**A few power tools, the same everywhere.** Put depth into a small fixed set of tools present on every screen, such as search or a command menu, filters and display options. Avoid a new button for each feature.

**Several ways to every action.** On a desktop tool: a visible control, a searchable command and a shortcut, each teaching the faster one. The menu shows the shortcut beside the action.

**Peek instead of travel.** A hover or a preview answers most questions without leaving the screen.

**One grammar.** Select, filter, group, mention, subscribe, remind, undo: define each once and let every kind of thing accept all of them the same way. Acting on many works like acting on one. A new feature should cost the user no new interaction to learn.

**Start them inside the product.** Spend the first minute on the one action that unlocks the rest. Make every other setup step skippable, and seed real, editable examples in place of a tour.

## Make it fast and safe

**Never make them wait.** Show the result immediately and save in the background. Treat every spinner as a defect that needs a reason. The exception is an outcome that is not yours to promise, such as a payment, a send or a booking: show honest progress there, and for work that is slow by nature, show what it is doing.

**Undo by default, confirm by blast radius.** Do the action at once and make it reversible. Keep confirmation for what cannot be undone, crosses an ownership boundary or touches many things, and show the real impact in the dialog.

**One inbox.** Everything that needs a person arrives in one place inside the product. Reach them elsewhere, by email or on their phone, only for what is urgent and still unread. Let people subscribe to a precise slice in place of tuning dozens of event switches.

## Connect rather than rebuild

**In, and back out.** Let work arrive automatically from the tools people already use, into one queue, and send status back to where the other person lives. Borrow schedules, identities and customer data from the systems that own them.

**Rebuild a neighbor rarely.** Do it only when its friction blocks your main path and you can clearly beat it.

## Add intelligence quietly

Bring AI in through what already exists, one step at a time:

1. a better way to give input to existing controls: a typed sentence becomes an ordinary, editable filter
2. suggestions on the screen where the decision is made
3. a participant that uses the same actions people use
4. routines that run on their own

At every step, mark what the system did apart from what a person set, and keep the reasoning one hover away. Let people choose, per kind of decision, how much runs unattended. Start where mistakes are cheap. A named person stays accountable for the result. A chat box bolted on top is usually the poorest way in, because it throws away everything the interface already knows about the task.

Use plain logic where it is enough. An AI feature is not finished when its interface ships: first get one good result by hand, then make the typical result good. Judge it by what people do with the output, whether they keep it, edit it or throw it away.

## Change it over time

**Name plainly, rename fast.** Use ordinary words. Rename as soon as two things sound alike or a feature turns out wider or narrower than its name.

**Remove and merge in the open.** When two things overlap, keep one and move the data automatically. When a change proves wrong, reverse it within days.

**Tell people what changed.** Publish what shipped regularly and in plain words: a few headlines and every small fix, including removals and reversals.

**Release in rings.** The makers first, then a few chosen people who opted in, then everyone. When changing something people rely on, keep the old way reachable for a short while.

**Reset now and then.** Features added one at a time cannot rebalance the whole. When the shared frame (navigation, layout, visual system) has drifted, rework it in one short sweep behind a switch. Screen-by-screen fixes make it worse.
