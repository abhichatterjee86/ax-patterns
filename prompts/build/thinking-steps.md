Build the "Thinking and processing steps" AI interaction pattern into my product.

What it does: Make 1 to 60 seconds of silence feel like progress, with steps people can open.
The moment: Wait - "Is it still working?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Sent - The person sees: The ask, and nothing else yet. The AI: Starts work. When: 0 s.
2. First step - The person sees: A Thinking header, a timer and the first step in plain words. The AI: Reads the input. When: within 1 s. Screen reader says: "Thinking".
3. Next steps - The person sees: Done steps get a tick; the current one pulses; the next one is faint. The AI: Works step by step. When: every 1-3 s.
4. Last step - The person sees: The last step runs. The timer keeps counting. The AI: Checks its work.
5. Answer starts - The person sees: The steps fold into 1 line - or stay open if set. The answer streams (arrives word by word) below. The AI: Writes the answer. When: on the first word.
6. Done - The person sees: 1 line, "Thought for 8 s · 5 steps", that opens the steps again. The AI: Idle. Screen reader says: "Response complete".

## The parts it needs

- Timer: Proves time is passing and sets an expectation for next time.
- Current step: Names what is happening now, in plain words, and pulses gently.
- Done step: A tick, so progress is visible at a glance.
- Next step: Faint, so people see what is still to come.
- Open a step: Shows what the step found - files, dates, sources.

## Rules

- Do: Each step names the real thing it is doing, so people can spot a wrong turn early.
- Avoid: Generic verbs. They look busy but tell people nothing they can check.
- Do: The steps fold to 1 line when the answer starts. They are still 1 tap away.
- Avoid: The full list stays open on a phone, and pushes the answer off the screen.

## Wording

- Start each step with a verb and name the thing: "Reading the 3 files you attached", not "Processing".
- Use the person's own nouns - their file names, their dates, the sites it is searching.
- When done, say how long it took: "Thought for 8 s". People learn what to expect.
- Never claim the steps are the AI's full reasoning. If they are a summary, say so.

## Accessibility

- Announce only the start ("Thinking") and the end ("Response complete") - not every step.
- The folded line is a real button with aria-expanded (the code that tells a screen reader if it is open or closed), so people can open the steps again.
- Under reduced motion (a device setting that turns off animation), the pulse on the current step stops. The tick and the words carry the meaning.
- Screen readers do not read the timer every second. It is on screen only.

## On each device

- Phone: Show only the current step, on 1 line, with the timer. The full list opens in a sheet (a panel that slides up from the bottom). When the answer starts, fold to 1 line so the answer gets the screen.
- Tablet: The full list fits above the answer. Fold it when the answer starts.
- Desktop: The list sits above the answer. For a long run by an agent (an AI that can take actions for you), it sits in a side panel. Each done step can open to show what it found.

## Do not use this pattern when

- Answers start in under a second - streaming alone is enough. (Use Streaming response instead.)
- There is only 1 stage. Say what it is instead of inventing steps. (Use Specific loading messages instead.)
- The work runs for minutes while people do something else. (Use Long-running tasks and notifications instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/thinking-steps (AX Patterns, CC BY 4.0)
