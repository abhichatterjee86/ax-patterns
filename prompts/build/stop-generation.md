Build the "Stop generation" AI interaction pattern into my product.

What it does: Let people stop the AI and keep what is already there.
The moment: Refine - "Can I change it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Sent - The person sees: Send turns into Stop at once - before the first word arrives. The AI: Starts work. When: 0 s.
2. Streaming - The person sees: The answer streams in (arrives word by word). Stop stays in the same place. The AI: Writes. Screen reader says: "Generating a response".
3. Stop pressed - The person sees: Stop shows it was pressed. The AI: Stops writing. When: under 100 ms.
4. Stopped - The person sees: Every word written so far stays, with a short note and Continue or Try again. The AI: Idle. When: at once. Screen reader says: "Response stopped".
5. Continued - The person sees: The answer picks up from the last word - not from the start. The AI: Writes again. When: on tap. Screen reader says: "Generating a response".
6. Done - The person sees: The full answer, and Send is back. The AI: Idle. Screen reader says: "Response complete".

## The parts it needs

- Stop button: Where Send was, with a word and a square. Works from the very first moment.
- The partial answer: Stays on screen exactly as written. Nothing is thrown away.
- The caret: The blinking mark at the end of the text. It shows the AI is still writing, and it goes the moment Stop is pressed.
- The composer: Stays usable, so people can type the next ask straight away.

## Rules

- Do: Stopping keeps every word, so the useful part is still there.
- Avoid: Stopping wipes the answer. People learn never to press Stop.
- Do: Stop takes Send's place, so the finger is already on it.
- Avoid: A small link at the top of the answer, far from the thumb, while a dead Send stays in the corner.

## Wording

- Label it "Stop", with a square icon. Not "Cancel", which sounds like the answer will be thrown away.
- After stopping, say what happened in 1 line: "You stopped this answer. What is written is kept."
- Offer 2 ways on: "Continue" picks up where it ended; "Try again" starts fresh.

## Accessibility

- Stop is a real button with the name "Stop generating", and it takes the focus Send had.
- Escape stops on a keyboard, from anywhere in the conversation.
- Announce "Response stopped" once in the polite status region (the part of the page a screen reader reads out on its own). Do not read the partial text out again.
- Stop is at least 44 by 44 px on touch screens.

## On each device

- Phone: Stop replaces Send in the same spot, at least 44 px, so the thumb is already there. Never hide it behind a menu.
- Tablet: As on the phone. With a keyboard, Escape stops too.
- Desktop: Stop replaces Send. Escape stops too. The composer (the box where you type) stays editable, so people can type the next ask while it finishes.

## Do not use this pattern when

- The AI is doing things, not only writing. Stopping must also say what it already did. (Use Watch mode and takeover instead.)
- People want to change the direction, not end it. (Use Update mid-run instead.)
- Answers are always instant - there is nothing to stop. (Use Streaming response instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/stop-generation (AX Patterns, CC BY 4.0)
