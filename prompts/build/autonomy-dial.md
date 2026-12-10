Build the "Autonomy dial" AI interaction pattern into my product.

What it does: Let people set how much the agent may do alone, from ask-every-time to just-do-it.
The moment: Delegate - "Can it act for me?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Dial set - The person sees: The current level and its rule in words: "Refunds over ₦20,000 wait for you." The AI: Idle. When: set once, change any time.
2. Working - The person sees: Each job, tagged "Done alone" or "Waiting for you". The AI: Acts below the line, stops above it. Screen reader says: "Working".
3. Waiting - The person sees: Only the jobs above the line, with the action named on the button. The AI: Paused on those jobs only. When: when a job crosses the line. Screen reader says: "Needs your approval".
4. Approve - The person sees: The person approves or says not now. The AI: Paused. When: on tap.
5. Report - The person sees: A count of what was done alone and with you: "3 done · 2 alone, 1 with you". The AI: Idle. When: when done. Screen reader says: "Done".

## The parts it needs

- Dial: 2 to 4 levels, from ask every time to just do it. The current 1 is filled.
- Rule in words: What the level means for this agent, with the real line: ₦20,000.
- Done alone: A tag on each job the agent did without asking.
- Waiting: Only the jobs above the line stop here.
- Approve: Names the action and the amount.

## Rules

- Do: Each level says what it does. The rule names the real line.
- Avoid: "Medium" says nothing about which refunds will go out alone.
- Do: Each job says whether the agent did it alone or with you.
- Avoid: People can't tell what the dial let through, so they can't tell if it is set right.

## Wording

- Name levels by what happens: "Ask every time", "Ask for big ones", "Just do it". Not "Low", "Medium", "High".
- Put the real line in the rule: "Refunds over ₦20,000", "Emails to people outside the team".
- Tag results "Done alone" or "Approved by you", so people can check the setting.
- Say the level can change: 1 short line and a link to the dial.

## Accessibility

- Build the dial as a radio group (a set of options where only 1 can be picked) with a visible label, not as a slider with no steps.
- Each option's name says what it does, so it reads well on its own.
- "Done alone" and "Waiting for you" are words, not only colour dots.
- Announce "Needs your approval" when a job stops, and the count when there are several.

## On each device

- Phone: The dial is a 3-step control at the top of the agent's screen. The rule for the current level sits under it in 1 line.
- Tablet: As on desktop.
- Desktop: The dial sits in a column beside the work, so people see the setting and its effect together. More detail - 1 dial per kind of job - can open in settings.

## Do not use this pattern when

- The action must always ask, whatever the dial says - paying someone new, deleting for good. (Use Approval gate instead.)
- Every job is safe and undoable. Let it act, and show what it did. (Use Activity log and undo instead.)
- It is a 1-off task. Agree this run's steps instead of a lasting setting. (Use Intent preview and plan instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/autonomy-dial (AX Patterns, CC BY 4.0)
