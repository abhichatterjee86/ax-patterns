Build the "Prompt composer" AI interaction pattern into my product.

What it does: A box that grows with the ask and keeps its tools within reach.
The moment: Ask - "How do I tell it what I want?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Empty - The person sees: A short hint, the tools on the left, the mic and a greyed Send on the right. The AI: Idle. When: 0 s.
2. Focused - The person sees: The box lifts slightly. On a phone the keyboard opens. The AI: Idle. When: on tap.
3. Typing - The person sees: Words appear. Send turns on with the first character. The AI: Idle. When: as typed.
4. Grows - The person sees: The box grows to about 6 lines, then scrolls inside itself. The AI: Idle. When: after line 1.
5. File added - The person sees: The file appears as a chip with its name, size and an x to remove it. The AI: Reads the file in the background. When: on drop or pick. Screen reader says: "tickets.csv attached".
6. Ready - The person sees: Send is fully on. Enter sends on desktop. On a phone, only the button does. The AI: Idle.
7. Sent - The person sees: The box clears into the conversation and Send becomes Stop. The AI: Starts working. When: on send. Screen reader says: "Message sent".

## The parts it needs

- Tools button: Files, images and modes in 1 place, so the box stays clean.
- The input: Grows with the ask up to about 6 lines, then scrolls inside itself.
- Context chip: Shows what is attached - name and size - and lets people remove it.
- Mode chip: Says how the AI will work in plain words, not a model name.
- Voice: Speaking is 1 tap away, for when typing is slow.
- Send: Off until there is something to send. Becomes Stop while the AI works.

## Rules

- Do: The box grows, so people can read and fix what they wrote before sending.
- Avoid: A fixed 1-line box. Long asks scroll sideways and mistakes go out unseen.
- Do: Send is clearly off until there is something to send.
- Avoid: Send always looks ready, so an accidental tap sends nothing and wastes a turn.

## Wording

- Make the hint an invitation, not an instruction: "Ask anything" or "What should we work on?" - never "Enter your prompt".
- Name modes by what they do - "Fast", "Thinking", "Research" - not by model names people have to learn.
- Show the file name and size on the chip, so people can see they attached the right thing.
- Keep the hint short enough that it never wraps on a phone.

## Accessibility

- The input is a real textarea with a visible label, or an aria-label (a name only screen readers hear), like "Message".
- Send and the tools button are real buttons with names. The disabled Send uses aria-disabled (a tag that tells a screen reader it is off), so it can still be found.
- Announce attached files and errors in a polite status region (the part of the page a screen reader announces on its own): "tickets.csv attached".
- Never send on Enter on a phone - people use Return for new lines and lose half-written asks.
- Keep focus in the input after sending, so a follow-up can be typed at once.

## On each device

- Phone: Tools and modes go behind the + button as a sheet. Send is at least 44 px and sits by the thumb. Return makes a new line - only the button sends.
- Tablet: Like the phone in portrait. With a hardware keyboard, Enter sends and Shift+Enter makes a new line, as on desktop.
- Desktop: Mode and model can sit as chips in the box. Enter sends, Shift+Enter makes a new line, and files can be dropped anywhere on the page.

## Do not use this pattern when

- The AI needs 3 or 4 exact values, like dates and a budget - give it fields. (Use Structured prompt instead.)
- The ask is always 1 of a few jobs, like summarise or translate - give it buttons. (Use Quick actions instead.)
- People act on something already on screen - put the action where the selection is. (Use Inline action on selection instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/prompt-composer (AX Patterns, CC BY 4.0)
