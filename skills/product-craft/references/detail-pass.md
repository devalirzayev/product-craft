# Detail pass

The details that separate finished from working. Use this when polishing a design, reviewing something built, or checking the main path of a spec. Settle direction first: polish does not rescue the wrong feature.

Spend polish where it is used. Multiply every friction by how often it happens: one second lost on something done a hundred times a day matters more than a rough screen seen once a year. The exception is the path everyone walks once, such as signing up, paying or importing. Nobody on the team uses it daily, so check it on purpose.

Match the surface. The questions below assume a screen. Skip the ones that do not apply and add the surface's own:

- **Phone:** thumb reach and target size, gestures, permission prompts, interruptions, no signal.
- **Command line or API:** bad input, partial failure, retries, exit codes and error bodies, output a script can rely on, behavior that stays stable across versions.

## How to look

If you can run it:

- Use it with real data: nothing, one item, many, far too many.
- Do the main path fast, as someone in a hurry would, then slowly, as someone new would.
- Try it with the keyboard only, then in a narrow window or on a phone.

If you can only read it:

- Trace the main path through the code and count its steps, required inputs and waits.
- Find each state by its branch: loading, empty, error, no permission.
- Read every string a person will see.

Either way, note what seems off before deciding whether it matters, and say whether you saw it or read it. If you can hand the work to a reviewer with no context, do that, because builders stop seeing their own work.

## What to look at

### Speed

- Does every action answer at once? Nothing on the main path should take longer than a few hundred milliseconds.
- Can the result be shown immediately and saved in the background?
- When something is truly slow, or its outcome is not yours to promise, does the person see that it is working and on what?
- Does anything jump, flash or shift as content arrives?

### Attention

- Is the thing the person is working on the most prominent thing on the screen?
- Does everything else recede: navigation, chrome, secondary actions?
- Is there one obvious next action?
- Count the borders, icons, colors and badges. Which could go with nothing lost?
- Does density match use? A screen checked daily should be dense and easy to scan. One visited twice a year should explain itself.

### Where things are

- Is each thing where someone would look for it first?
- Is the same action in the same place on every screen?
- Does each thing have exactly one home?

### Words

- Does each thing have one name, used everywhere?
- Would the person use that word themselves?
- Does each button say what will happen, and does the confirmation use the same word?
- Does each error say what went wrong and what to do next?

### States

Check the main path in each state that can occur: empty, loading, partly loaded, failed, offline, first visit, one item, too many items, no permission, just succeeded.

- For something the person came here to do, is the empty state an invitation to do the first thing? For an extra that not everyone uses, is it simply absent?
- Does a failure leave the person's work intact?
- Does success say what happened and offer the next step?

### Defaults

- Does it work with nothing configured?
- Is everything that could be filled in from context already filled in?
- Is the default what most people should choose?
- For every required field: would the person filling it in know the answer without going to look? If not, they will enter anything to get past it, and the data becomes worthless.
- Could a setting disappear if the default were right? Keep settings for taste and habit.

### Forgiveness

- Can routine actions be undone instead of confirmed?
- Is confirmation kept for what cannot be undone or touches many things, and does it show the real impact?
- Can a mistake be corrected afterwards without starting over?
- Is unfinished work kept?

### Hands

- Does everything done often have a fast path, shown where the slow path is so people learn it as they go?
- Does focus land where the person will type next?
- Is imprecise movement forgiven, so a menu does not close because the hand strayed a few pixels?
- Does acting on many things work the same way as acting on one?

### Interruptions

- Does each notification need this person, now? Everything else should wait to be looked for.

### Access

- Is contrast readable and focus visible?
- Are the system's settings for motion, contrast and text size respected?
- Can the main path be completed with a screen reader?
