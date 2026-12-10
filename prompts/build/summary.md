Build the "Summary" AI interaction pattern into my product.

What it does: Give the short version first, with a way into the long one.
The moment: Read - "What did it make?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Summarising - The person sees: The thread opens with a grey placeholder where the summary will be. The AI: Reads the thread. When: 0-2 s. Screen reader says: "Summarising 40 messages".
2. Summary - The person sees: An "AI" label, 3 points with a link to their message, the open question in amber, and "From 40 messages · just now". The AI: Idle. When: when ready. Screen reader says: "Summary ready".
3. Check the source - The person sees: Tapping a point opens its message, highlighted, with a way back. The AI: Idle. When: on tap.
4. Back - The person sees: The summary, as it was. The AI: Idle. When: on tap.
5. Updated - The person sees: A new reply arrives. The changed point is highlighted and the card says "Updated · 1 new reply". The AI: Reads the new reply. When: when a reply arrives. Screen reader says: "Summary updated".

## The parts it needs

- AI label: Says in words that the AI wrote this.
- Key points: 3 to 5 facts: what changed, who does what. The most important first.
- Link to source: Each point opens the message it came from, so people can check.
- Still open: What is not decided yet, in amber. Summaries often hide this.
- Scope and time: "From 40 messages · just now", and a way to read all of it.

## Rules

- Do: Each point links to its message. Checking 1 fact takes 1 tap.
- Avoid: The same facts with no links. To check 1, people search all 40 messages.
- Do: Facts, and what is not decided yet. People know what to act on.
- Avoid: "Discussed" and "talked about" hide the result. Nobody can tell that sign-off is still open.

## Wording

- Put what changed or was decided first, then who does what, then what is still open.
- Write the facts, not the talk: "Pour moved to Thursday 7 am", not "The team discussed the date".
- Say what was summarised and when: "From 40 messages · just now".
- Label it in words: "Summary · AI".

## Accessibility

- Give the summary a heading ("Summary, made by AI") and put it before the thread in reading order.
- Name each source link by its target: "Message 31, from Priya".
- Announce "Summary updated" when it changes. Use the polite status region (the part of the page a screen reader reads out when it is next free). Do not move focus.
- Collapse is a real button that says if the summary is open or closed, and the choice is remembered.

## On each device

- Phone: A card at the top of the thread with 3 to 5 points. It can be collapsed, and stays collapsed for that thread.
- Tablet: As on the phone. In split view the card stays above the list of messages.
- Desktop: A Summarize button or a card above the first message. Each point can open its source without losing the summary.

## Do not use this pattern when

- The source is short. A summary of 3 lines adds reading instead of saving it.
- Every word matters - a contract, a dose, a legal notice. Show the key passages as they are written.
- People asked a question and want the answer with its sources. (Use Citations and sources instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/summary (AX Patterns, CC BY 4.0)
