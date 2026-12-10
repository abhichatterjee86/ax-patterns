Build the "Specific loading messages" AI interaction pattern into my product.

What it does: Say what the AI is doing right now, not just that it is busy.
The moment: Wait - "Is it still working?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Sent - The person sees: Her question and the file name in the ask bubble. Send has turned into Stop. The AI: Starts work. When: 0 s.
2. Reading - The person sees: "Reading lease.pdf · page 20 of 40", with the count going up. The AI: Reads the file. When: after about 1 s. Screen reader says: "Reading lease.pdf".
3. Finding - The person sees: The line changes: "Finding the parts about pets". The AI: Searches the file. Screen reader says: "Finding the parts about pets".
4. Checking - The person sees: "Checking clause 14.2 and 3 others". The AI: Checks the matches. Screen reader says: "Checking 4 clauses".
5. Answer - The person sees: The line goes away. The answer streams (arrives word by word) in its place. The AI: Writes. When: about 8 s. Screen reader says: "Generating a response".
6. Done - The person sees: The answer, naming the clause it came from. The AI: Idle. When: when done. Screen reader says: "Response complete".

## The parts it needs

- Moving indicator: Small dots that show the AI is still working. They stop when motion is reduced.
- Verb and object: "Reading lease.pdf". What it is doing, to what - in her words, with her file name.
- Count: "page 20 of 40". A real count when there is one. Never a made-up percent.
- Stop: Send turns into Stop for the whole wait.

## Rules

- Do: Names the work and her file. She can see it is on the right track.
- Avoid: "Processing…" for 8 seconds. It could be reading, stuck, or doing the wrong thing.
- Do: Under 1 second, skip the message. The answer itself shows it is working.
- Avoid: A message that shows for a blink reads as a glitch, not a status.

## Wording

- Use a verb and the real thing: "Reading lease.pdf", "Searching 3 sites". Not "Processing…" or "Thinking…".
- Add a count when there is a real one: "page 20 of 40".
- No end punctuation and no "please wait": "Finding the parts about pets".
- Don't promise what you don't know. Avoid "Almost done" unless it is.

## Accessibility

- Put the line in a polite status region (a part of the page a screen reader announces on its own, when there is a pause). Announce when the stage changes, not every page count.
- Don't move focus to the message. People keep their place.
- With reduced motion (a device setting that turns off animation), the dots stand still. The words still change.
- Stop stays a real button named "Stop" for the whole wait.

## On each device

- Phone: 1 line under the ask. Long file names are cut in the middle (lease-2026…final.pdf), so the end stays readable.
- Tablet: As on the phone.
- Desktop: As on the phone, with room for the count on the same line.

## Do not use this pattern when

- The answer starts in under 1 second. A message would only flicker. (Use Streaming response instead.)
- The work has several stages people may want to check afterwards. (Use Thinking and processing steps instead.)
- The work takes minutes. People should be free to leave. (Use Long-running tasks and notifications instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/loading-messages (AX Patterns, CC BY 4.0)
