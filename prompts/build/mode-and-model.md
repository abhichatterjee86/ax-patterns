Build the "Mode and model selection" AI interaction pattern into my product.

What it does: Let people pick how the AI should work, in plain words, not model names.
The moment: Ask - "How do I tell it what I want?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Ask typed - The person sees: His ask in the composer, with a "Fast" chip beside the + button. The AI: Idle. When: 0 s.
2. Picker open - The person sees: Fast, Thinking and Research, each with 1 line on what it does and how long it takes. Research shows 3 left today. The AI: Idle. When: on tap.
3. Picked - The person sees: The check moves to Research, and the chip now reads "Research". The AI: Idle. When: on tap. Screen reader says: "Research selected".
4. Working - The person sees: "Researching · reading site 6 of 14 · about 5 min". A quick mode only shows it is writing. The AI: Works in the chosen mode. When: seconds to minutes. Screen reader says: "Researching".
5. Answer - The person sees: The answer streams in (arrives word by word). The AI: Writes.
6. Labelled - The person sees: "Answered with Research · 14 sources" under the answer. The AI: Idle. When: when done. Screen reader says: "Response complete".

## The parts it needs

- Mode chip: Shows the current mode in the composer, and opens the picker.
- Mode name: A plain word for how it works: "Research". Not a model name (the name of the AI engine underneath).
- What it does and how long: 1 line in everyday words, with the time: "Reads many websites and cites them · about 5 min".
- Limit: "3 left today", in amber, before the pick - not after the run fails.
- Current mode: A check on the mode in use, so it is clear what sending will do.

## Rules

- Do: Each mode says what it does and how long it takes, in everyday words.
- Avoid: Model names only. People can't tell which one fits, so they guess or never switch.
- Do: The slow mode says what it is doing and how long is left.
- Avoid: A 5-minute mode with no time shown. People think it is stuck and leave.

## Wording

- Name modes by how they work: "Fast", "Thinking", "Research". If model names appear, put them in a details line.
- Give each mode 1 line in everyday words, with the time: "Reads many websites and cites them · about 5 min".
- Show limits before the pick: "3 left today".
- Label the answer with the mode that made it: "Answered with Research".

## Accessibility

- The chip's name includes the current mode: "Mode: Research".
- The picker is a group of radio options (a set where only 1 can be picked). Each option's description is part of its name, so a screen reader reads them together.
- Announce the change: "Research selected".
- Escape closes the picker and puts focus back on the chip.

## On each device

- Phone: The mode chip sits in the composer. The picker opens as a sheet from the bottom, 1 row per mode. Rare options go under More.
- Tablet: As on desktop: the picker opens as a menu above the chip.
- Desktop: The picker opens as a menu above the chip, with room for the description and the time on 1 row.

## Do not use this pattern when

- The product can pick well on its own. Offer Auto as the default, and keep the picker for people who want to change it.
- The difference is only how long or formal the answer is. (Use Adjust length and tone instead.)
- The ask needs exact values, not a way of working. (Use Structured prompt instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/mode-and-model (AX Patterns, CC BY 4.0)
