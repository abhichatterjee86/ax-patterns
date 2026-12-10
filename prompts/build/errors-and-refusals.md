Build the "Error, refusal and limits" AI interaction pattern into my product.

What it does: Say no clearly, say why, and offer a way on.
The moment: Trust - "Can I rely on it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Sent - The person sees: The ask. The AI: Starts work. When: 0 s.
2. Working - The person sees: Dots, or the first words of the answer. The AI: Works. Screen reader says: "Generating a response".
3. Partial answer - The person sees: For a dropped connection: the words written so far stay on screen. The AI: Writes, then fails.
4. The problem - The person sees: 1 line on what happened, 1 on why, what still works, and 1 main way on. The AI: Stopped. When: at once. Screen reader says: "The problem's title".
5. Way on - The person sees: The person picks the way on. It is a real action, not a link to help. The AI: Idle. When: on tap.
6. Answer - The person sees: A useful answer, in the same thread. The AI: Writes. Screen reader says: "Generating a response".
7. Done - The person sees: The thread goes on as normal. The AI: Idle. Screen reader says: "Response complete".

## The parts it needs

- What happened: 1 plain line, in the first person or about the thing - never a code.
- Why: 1 short reason: a dropped connection, a safety reason, a limit and when it resets.
- What still works: Kept words, or what the person can still do now.
- Main way on: 1 real action: try again, a different mode, a safer version of the ask.
- Second way on: A quieter option - copy what is here, report, or a reminder.

## Rules

- Do: Says what happened, when it changes, and gives 1 way on that works now.
- Avoid: A code and a vague retry. People try again, hit the same wall, and leave.
- Do: A short, plain no, and a safe way to get what the person really needs.
- Avoid: A long apology that blames policy and gives no way on.

## Wording

- Lead with what happened, in plain words: "The answer stopped part-way", "You've used today's deep research".
- Give the reason in 1 line. For limits, give the reset time, not only "later".
- Refuse once, briefly, without a lecture. Then offer what you can do.
- Never show an error code as the main message. Put it in a details row if support needs it.

## Accessibility

- Announce the title once in the polite status region (the part of the page a screen reader reads out when it is not busy) - not the whole message.
- Do not move focus to the error. Make the main way on the next thing in tab order (the order the Tab key moves through).
- Do not rely on colour: the alert icon and the words carry the meaning.
- Partial answers stay as text, so people using screen readers do not lose them.

## On each device

- Phone: The message sits in the thread where the answer would be - not a pop-up. Buttons are full-width or side by side at 44 px.
- Tablet: As on the phone.
- Desktop: The same message in the thread. A limit that affects the whole app can also show once in the composer (the box people type in), near Send.

## Do not use this pattern when

- The AI could answer, but is unsure - show how sure it is instead. (Use Confidence display instead.)
- The AI needs more detail to answer - ask a question, not an error. (Use Escalation and human handoff instead.)
- An agent (an AI that can take actions for you) is about to do something risky - ask first, before anything fails. (Use Approval gate instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/errors-and-refusals (AX Patterns, CC BY 4.0)
