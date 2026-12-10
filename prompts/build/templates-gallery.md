Build the "Templates and example gallery" AI interaction pattern into my product.

What it does: Show finished examples people can start from, instead of a blank box.
The moment: Discover - "What can it do?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Gallery - The person sees: Finished results, each with the short ask that made it. The AI: Idle. When: on open.
2. By task - The person sees: Chips filter by task: Flyers, Menus, Posts. The AI: Idle. When: on tap.
3. Picks 1 - The person sees: The card lifts. Use this is the 1 action. The AI: Idle.
4. Ask opens - The person sees: The example's ask goes into the box, with its details as blanks to fill. The AI: Idle. When: on tap. Screen reader says: "Example ask added to the box".
5. Fills the blanks - The person sees: Each blank turns into her words. Make it lights up when all are filled. The AI: Idle.
6. Making - The person sees: "Making your flyer", with a note of which example it came from. The AI: Works. Screen reader says: "Making your flyer".
7. Her flyer - The person sees: The same layout as the example, with only her details. The AI: Idle. When: when done. Screen reader says: "Flyer ready".

## The parts it needs

- Finished result: What people will get. They pick by look, not by words.
- The ask behind it: The short ask that made it, with its details as blanks. It teaches how to ask.
- Use this: Opens the ask with blanks to fill. It does not copy the example's details.
- Task filters: Chips by task, in people's words: Flyers, Menus, Posts.

## Rules

- Do: Use this opens blanks. Nothing from the example can slip through.
- Avoid: Use this copies the example. People fix what they see, and a detail they miss goes out.
- Do: Each card shows the ask that made it. People learn how to ask by browsing.
- Avoid: Only likes and badges. People copy results but never learn what made them.

## Wording

- Name examples by what they are for: "Fresh Bread Saturday", not "Template 12".
- Write the ask on each card in plain words, with the parts to change as blanks.
- Name the blanks by what goes in them: "shop", "deal", "day".
- Say where a result came from: "From the example Fresh Bread Saturday".

## Accessibility

- Each card is 1 list item with a heading (its title) and 1 button named "Use this: Fresh Bread Saturday".
- Thumbnails have alt text (the words a screen reader reads for an image) that describes the result, not "template image".
- Blanks in the ask are real form fields with labels, so Tab moves from 1 to the next.
- Filter chips are toggle buttons that tell screen readers whether they are on (with aria-pressed). The result count is announced without interrupting.

## On each device

- Phone: 2 small cards per row. Filter chips scroll sideways. Use this opens the ask full width, above the keyboard.
- Tablet: 2 or 3 cards per row. The ask opens at the bottom, with the example still visible.
- Desktop: 3 or 4 cards per row with search. Hover shows the full ask. Use this opens it beside the gallery.

## Do not use this pattern when

- Most asks are short questions - a few example asks are enough. (Use Suggested prompts instead.)
- Every ask needs the same few fields - give people a form. (Use Structured prompt instead.)
- People need to see the limits first, not examples. (Use Capability disclosure instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/templates-gallery (AX Patterns, CC BY 4.0)
