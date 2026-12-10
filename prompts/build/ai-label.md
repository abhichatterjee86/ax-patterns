Build the "AI label and disclosure" AI interaction pattern into my product.

What it does: Mark what the AI made, so people always know what they are reading.
The moment: Trust - "Can I rely on it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Mixed page - The person sees: A colleague's notes with his name, then the AI summary with its label and a line in the margin. The AI: Done earlier. When: on open.
2. Reading - The person sees: The label sits at the top of the AI part, before the first line: "Summarised with AI". The AI: -
3. Explained - The person sees: Tapping the label opens a small popover (a card that floats over the page): what the AI did, what was not checked, and a link to the source. The AI: - When: on tap. Screen reader says: "About this summary".
4. Edited - The person sees: After a person edits the text, the label changes to "Edited by you · from AI", with Revert to AI. The AI: - When: on edit.
5. Knows - The person sees: The reader knows who wrote what and what to check. The AI: -

## The parts it needs

- Label: Names what the AI did - "Summarised with AI", not a bare "AI". Tapping it opens the popover.
- AI area: A line in the margin shows where the AI part starts and ends.
- What the AI did: 1 sentence: the task and the input - the 42 min recording.
- What to check: What was not checked, and what can be wrong. In amber.
- Way to the source: A link to the input, at the right moment, so checking takes seconds.

## Rules

- Do: Says what the AI did, and opens what to check.
- Avoid: A bare sparkle. Some people miss it. Others know it is AI but not what to check.
- Do: After a person edits it, the label says so, and the AI version is 1 tap away.
- Avoid: The label still says AI after a person fixed it. The label stops meaning anything.

## Wording

- Name the action: "Summarised with AI", "Drafted with AI", "Translated with AI". Not a bare "AI".
- In the popover, say what the AI used, what nobody checked, and what can be wrong, in 3 short lines.
- Use the same words for the same thing everywhere in the product.
- Never let AI text pass as a person's. If a person edited it, say "Edited by" and their name.

## Accessibility

- The label is a button with a full name, like "Summarised with AI, about this summary", not "sparkle".
- Mark the AI area as a region (a named block a screen reader can jump to) called "AI summary", so screen reader users hear where it starts and ends.
- The popover opens on Enter and Space, closes on Escape, and returns focus to the label.
- Do not use colour or a glow alone to mark AI text - always have the words.

## On each device

- Phone: The label sits on its own line above the AI text, so it does not crowd the words. The popover opens as a small card under it, or as a bottom sheet.
- Tablet: As on desktop.
- Desktop: The label sits at the top right of the AI area. The popover opens next to it and stays open until people click or tab away.

## Do not use this pattern when

- Everything on the screen is AI, like a chat answer - 1 label on the area is enough, not 1 per line.
- People need to know what the AI may get wrong in general, not which part it made. (Use Disclaimer instead.)
- People need the sources behind a claim, not only that the AI wrote it. (Use Citations and sources instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/ai-label (AX Patterns, CC BY 4.0)
