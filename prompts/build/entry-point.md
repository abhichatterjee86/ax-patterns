Build the "Entry point and AI button" AI interaction pattern into my product.

What it does: Give the AI 1 clear door in the product, so people know where it lives.
The moment: Discover - "What can it do?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. On the page - The person sees: The work, with 1 "Ask AI" button in the same place on every page. The AI: Idle. When: always there.
2. Finds the door - The person sees: The button has a sparkle and a name. Hover or focus shows the shortcut. The AI: Idle.
3. Opens - The person sees: The assistant opens beside the page with a chip: "Looking at: Rota - March". The AI: Ready, with the page as context. When: on tap or shortcut. Screen reader says: "Assistant opened".
4. Asks - The person sees: A short ask, because the page is already shared. The AI: Idle.
5. Answering - The person sees: The answer streams into the panel (it arrives word by word). The page stays visible. The AI: Writes. Screen reader says: "Generating a response".
6. Answered - The person sees: The answer, next to the work it is about. The same button closes the panel. The AI: Idle. When: when done. Screen reader says: "Response complete".

## The parts it needs

- The door: A sparkle plus a name, "Ask AI", in the same place on every page. Pressed while open.
- Panel header: The assistant's name, the shortcut, and a close button.
- Context chip: Says what the AI is looking at. People can remove it.
- The box: A placeholder that matches the context: "Ask about this rota".

## Rules

- Do: 1 sparkle, with a name, in 1 place. People learn it once.
- Avoid: A sparkle on every control. People cannot tell which 1 opens the assistant, so they try them all.
- Do: The door opens with the page as context, and says so.
- Avoid: A blank chat. People must describe or paste the page they are already on.

## Wording

- Give the button a name with a verb: "Ask AI" or the assistant's name. Not a sparkle alone.
- Use the same name on every page, in the panel header, and in help.
- Say what the AI is looking at in plain words: "Looking at: Rota - March".

## Accessibility

- The button's accessible name (what a screen reader calls it) matches its visible label. So voice control users can say "Click Ask AI".
- The button tells screen readers whether the panel is open (with aria-expanded). It is at least 44 px on touch screens.
- Opening moves focus into the panel's box. Closing returns focus to the button.
- The keyboard shortcut is listed in the button's tooltip and in help. It does not clash with the product's own shortcuts.

## On each device

- Phone: The button sits in the top bar with its name, 44 px tall. It opens the assistant as a sheet from the bottom, with the page still visible above.
- Tablet: As on desktop when the screen is wide; as on the phone in portrait split view.
- Desktop: The button sits top right on every page, with a keyboard shortcut. The assistant opens as a side panel, so the work stays in view.

## Do not use this pattern when

- The AI does 1 small job on 1 thing, like rewriting the selected text - put the action right there. (Use Inline action on selection instead.)
- The whole product is the chat, so there is no other page to open it from. (Use Prompt composer instead.)
- People need to know what the AI can do before they use the door. (Use Capability disclosure instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/entry-point (AX Patterns, CC BY 4.0)
