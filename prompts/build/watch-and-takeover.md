Build the "Watch mode and takeover" AI interaction pattern into my product.

What it does: Let people watch an agent work and step in at any moment.
The moment: Delegate - "Can it act for me?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: The ask. The AI: Starts. When: 0 s.
2. Live view - The person sees: The page the agent is using, and 1 line of what it is doing now. The AI: Works and narrates. When: while it works. Screen reader says: "Working. Live view open".
3. Narrating - The person sees: Each choice in words, as it happens: "Choosing the car: WR11 KTE". The AI: Works. When: each step.
4. Taken over - The person sees: "You're in control · the agent is paused". The agent's cursor is gone. The AI: Paused. Does not touch the page. When: on tap, at any moment. Screen reader says: "You have control. The agent is paused".
5. You fix it - The person sees: The person changes what they need to. The log shows what they did. The AI: Paused.
6. Handed back - The person sees: "Carrying on with YB24 LMN" - the agent says it saw the change. The AI: Resumes from the person's state, not from the start. When: on tap. Screen reader says: "Agent resumed".
7. Done - The person sees: A past-tense result, stopped before payment. The AI: Idle. When: when done. Screen reader says: "Done".

## The parts it needs

- Live view: The real page the agent is using, updated as it works.
- Narration: 1 line of what the agent is doing now, with the real value.
- Take over: Pauses the agent and gives the person the controls. Always there.
- Stop: Ends the task. Different from take over - nothing resumes.
- Where it is: The field the agent is working in, marked so the eye finds it.

## Rules

- Do: Take over pauses the agent and keeps the work so far.
- Avoid: Stop is the only way in. To fix 1 field, the person loses everything and starts again.
- Do: After hand back, the agent names the change and carries on from there.
- Avoid: The agent starts again from the top and may pick the old car again.

## Wording

- Narrate in the present tense with the real value: "Choosing the car: WR11 KTE".
- Say who is in control in plain words: "You're in control · the agent is paused".
- After hand back, name what changed: "Carrying on with YB24 LMN".
- Keep "Take over" and "Stop" as 2 different words, because they do 2 different things.

## Accessibility

- Put narration in a polite live region (the part of the page a screen reader reads out on its own, without interrupting). Announce only changes of step, not every keystroke.
- Announce control changes: "You have control. The agent is paused" and "Agent resumed".
- Take over and Stop are real buttons, reachable by keyboard at all times, not only on hover.
- Show who is in control with words and an icon, not only a coloured border.

## On each device

- Phone: The narration sits in the thread and the live view is a card under it. Take over opens the page full screen. Long tasks often run elsewhere and send a notification when they need the person.
- Tablet: As on desktop.
- Desktop: The chat and narration on the left, the live page on the right. Take over and Stop sit under the live view, always visible.

## Do not use this pattern when

- The work takes an hour or runs at night. Nobody will watch it - report back instead. (Use Scheduled and background agents instead.)
- Only 1 step needs a person, and it is known in advance. Stop and ask at that step. (Use Approval gate instead.)
- There is no page to watch, only text. Show the steps instead. (Use Thinking and processing steps instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/watch-and-takeover (AX Patterns, CC BY 4.0)
