Build the "Scheduled and background agents" AI interaction pattern into my product.

What it does: Let an agent run on a schedule or in the background, and report back briefly.
The moment: Delegate - "Can it act for me?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Schedule set - The person sees: 1 card: the name, when it runs, what it does, the next run, Pause and Edit. The AI: Waits for the time. When: once.
2. Running - The person sees: If the person looks: "Running now · board 2 of 3". Usually nobody is looking. The AI: Works in the background. When: at 8:00.
3. Reports back - The person sees: 1 notification with what changed, not what it did. The AI: Idle until the next run. When: when the run ends. Screen reader says: "Daily job check finished".
4. Needs you - The person sees: The run stopped at a step only the person can do. It says which step, and what is already done. The AI: Paused. Keeps the work so far. When: as soon as it is stuck. Screen reader says: "Daily job check needs you".
5. Opens it - The person sees: The short report in the chat, with the 1 item that matters marked and an action on it. The AI: Idle. When: on tap.
6. Next run - The person sees: The card shows when it runs next, with Pause and Edit. The AI: Waits.

## The parts it needs

- Which run: The agent's name, when it ran, and how much it covered.
- What changed: 1 line with the news and the numbers.
- The 1 that matters: Marked in the list, with the reason: fits your rate.
- Schedule controls: Next run, Pause and Edit, always 1 tap away.

## Rules

- Do: The first line is the news. It works on a lock screen.
- Avoid: The first line is the log. The good job is cut off after 2 lines.
- Do: Says which step needs the person, and that the rest is kept.
- Avoid: "Task failed" - she can't tell why, or whether to start again.

## Wording

- Name the agent by its job: "Daily job check", not "Task 3".
- Put the news first, with numbers: "3 new jobs · 1 fits your rate".
- When it is stuck, say the step and what is done: "Board 3 asks you to sign in. 2 of 3 boards are done."
- Show the next run as a day and time: "Next run: Wed 8:00".

## Accessibility

- The notification's first line makes sense alone - it is what screen readers and watches read first.
- Announce a finished run only if the app is open: "Daily job check finished".
- Pause and Edit are real buttons with the agent's name in them.
- Give times as words and numbers, not only a clock icon: "Every weekday at 8:00".

## On each device

- Phone: The report arrives as a notification, often on the lock screen, so the first line must carry the news. Tapping it opens the report in the chat.
- Tablet: As on desktop.
- Desktop: A notice appears in the corner of the app, and the report sits in the chat. A list of schedules lets people pause or edit each one.

## Do not use this pattern when

- The person needs the answer now. Run it while they wait. (Use Long-running tasks and notifications instead.)
- Each run sends, pays or deletes, and nobody is there to stop it. Ask first. (Use Approval gate instead.)
- Nothing changes from day to day. A daily note would only be noise.

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/scheduled-agents (AX Patterns, CC BY 4.0)
