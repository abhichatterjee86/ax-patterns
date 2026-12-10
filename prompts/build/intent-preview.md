Build the "Intent preview and plan" AI interaction pattern into my product.

What it does: Show the plan before the agent starts, so people can fix it early.
The moment: Delegate - "Can it act for me?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: The ask. The AI: Works out the steps. When: 0 s.
2. Plan shown - The person sees: The goal, numbered steps in plain words, and what the agent will use. Nothing has started. The AI: Waits. When: before any action. Screen reader says: "Plan ready for review".
3. Fix a step - The person sees: The person edits 1 step in place. It is marked "Edited by you". The AI: Waits. When: on tap.
4. Start - The person sees: The person taps "Start · 4 steps" or "I'll do it myself". The AI: Waits. When: on tap.
5. Running - The person sees: The same list now shows progress: done, now, next. "Working · step 2 of 4". The AI: Follows the plan. Screen reader says: "Working".
6. Done - The person sees: Every step ticked, and 1 past-tense line of what happened. The AI: Idle. When: when done. Screen reader says: "Done".

## The parts it needs

- Goal: The task said back in 1 line, with the date and place filled in.
- Steps: Numbered, in plain words and real numbers - not tool names or code.
- What it uses: The accounts, files and people the agent will touch.
- Edit a step: Fix 1 step in place, without asking for a whole new plan.
- Start: Names the size of the job. Beside it, a way to do it yourself.

## Rules

- Do: Plain words and real numbers. The mistake - 32, not 36 - is easy to spot.
- Avoid: The same plan as tool calls. The mistake is in there, but nobody will see it.
- Do: The approved plan becomes the progress list, so people see where the work is.
- Avoid: Once approved, the plan vanishes. Nobody can tell if the agent is still following it.

## Wording

- Write each step as a verb and real numbers: "Book a coach for 36", not "Handle transport".
- Say the goal back with the details filled in - date, place, how many.
- Name what the agent will use: "school card", "parent emails".
- Label the start button with the size of the job: "Start · 4 steps", not "OK".

## Accessibility

- Announce "Plan ready for review" in the polite status region (the part of the page a screen reader reads out on its own, without interrupting). Do not move focus.
- Mark the plan up as an ordered list, so screen readers say "3 of 4".
- Each edit button names its step: "Edit step 3, Book 32 pupil tickets".
- During the run, show done, now and next with icons and words, not colour alone.

## On each device

- Phone: The plan is a card in the thread. Each step is 1 line, with its detail under it. Edit opens the step in place, not a new screen.
- Tablet: As on desktop.
- Desktop: The plan card is wider, so each step and its detail sit on 1 row. Long plans can fold into groups, with the first group open.

## Do not use this pattern when

- The task is 1 quick step - a plan for it is only an extra tap.
- Only 1 step is risky. Ask at that step instead of showing the whole plan. (Use Approval gate instead.)
- People want to watch and steer while it works, not agree a plan first. (Use Watch mode and takeover instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/intent-preview (AX Patterns, CC BY 4.0)
