Build the "Citations and sources" AI interaction pattern into my product.

What it does: Link every claim in an AI answer to the source it came from.
The moment: Trust - "Can I rely on it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Question sent - The person sees: Her question, and the composer (the box she typed in) clears. The AI: Reads the question and decides it needs sources. When: 0 s.
2. Searching - The person sees: "Searching 6 sources" with the site icons appearing 1 by 1. The AI: Finds and reads pages. When: 0 to 1.5 s. Screen reader says: "Searching".
3. Answering - The person sees: The answer streams in (it arrives word by word). A number appears at the end of each sentence as it lands. The AI: Writes the answer and links each claim to the passage behind it. When: 1.5 to 4.5 s. Screen reader says: "Generating a response".
4. Sources shown - The person sees: On a phone, a "3 sources" row under the answer. On desktop, the list beside it. The AI: Done writing; the full list is now fixed. When: 4.5 s.
5. Previewing a source - The person sees: The title, the site, the date, and the exact passage, highlighted. The AI: Nothing - this is the person checking. When: on tap. Screen reader says: "Source 1 of 3, Nielsen Norman Group".
6. Done - The person sees: The answer with its markers, and the sources 1 tap away. The AI: Waits for the next question. When: 7 s. Screen reader says: "Response complete, 3 sources".

## The parts it needs

- Inline marker: Ties 1 claim to 1 source, at the end of the sentence it supports.
- The claim: The sentence the marker belongs to - highlighted when its source is open.
- Source list: Every source in 1 place, numbered the same as the markers.
- Source preview: Title, site and date, so the person can judge the source before opening it.
- Quoted passage: The exact lines the claim came from - the fastest way to check.
- No-source flag: Marks a sentence the AI could not ground, instead of hiding the gap.

## Rules

- Do: 1 marker per claim, right where the claim is.
- Avoid: A single list at the end. Nobody can tell which of the 5 sources backs which sentence.
- Do: Flag the sentence the AI could not ground.
- Avoid: A marker on every sentence, even when the source does not support it.

## Wording

- Number markers 1, 2, 3 in reading order. Never "[source]" or a bare link icon.
- Label the list "Sources", not "References" or "Citations" - it is the word people search for.
- Show the site name and the date next to every title. An undated source is half a source.
- When nothing was found, say "No sources found - check this before you use it", not nothing.

## Accessibility

- Each marker is a real button with a name like "Source 1: Nielsen Norman Group", not just "1".
- Markers are at least 24 by 24 px, so they pass the WCAG 2.2 target-size rule on a phone.
- Opening a source moves focus into the sheet; closing it returns focus to the marker.
- The answer is not a live region (the part of the page a screen reader announces on its own). Announce only that the answer is complete and how many sources it has.
- Do not show the source only on hover - keyboard and touch users never see a hover.

## On each device

- Phone: Markers are tap targets of at least 24 px. The source opens in a bottom sheet, not a hover card, and the answer stays where it was.
- Tablet: In landscape there is room for a narrow source column. In portrait, use the phone's sheet. Perplexity's Apr 2026 iPad redesign added richer citation displays.
- Desktop: Sources sit in a column beside the answer, open by default. Hovering a marker highlights its source. Clicking keeps it open.

## Do not use this pattern when

- The output is creative or personal, like a poem or a birthday message - there is nothing to cite.
- The AI did not use any source. Do not invent links to look grounded - say so plainly. (Use Error, refusal and limits instead.)
- The person wants to know why the AI decided something, not where a fact came from. (Use Explanation instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/citations (AX Patterns, CC BY 4.0)
