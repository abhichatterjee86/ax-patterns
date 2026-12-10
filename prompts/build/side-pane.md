Build the "Side pane and artifacts" AI interaction pattern into my product.

What it does: Put long output beside the chat on desktop, and in a full sheet on a phone.
The moment: Read - "What did it make?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Ask - The person sees: The ask, in the chat. The AI: Starts work. When: 0 s.
2. Card in chat - The person sees: A card with the title, the kind and the version stands in for the output. The AI: Writes. Screen reader says: "Generating a response".
3. Tap the card - The person sees: When the pane does not open by itself, the card opens it. The AI: Writes. When: on tap.
4. Pane opens - The person sees: Desktop: the pane slides in beside the chat. Phone: a full sheet, with a way back to the chat. The AI: Fills the pane. When: about 200 ms. Screen reader says: "Draft opened".
5. Follow-up - The person sees: The chat stays usable. The person asks for a change. The AI: Idle.
6. Edited in place - The person sees: The changed part is marked, the version goes up, and Show changes appears. The AI: Edits the output, not the chat. Screen reader says: "Version 2 saved".
7. Back to chat - The person sees: Closing the pane returns to the same place in the chat. The card shows version 2. The AI: Idle. When: on close.

## The parts it needs

- Card in chat: Stands in for the output in the thread - title, kind, version - and reopens it.
- Pane header: The title and version, so people know which output and which version they are in.
- The output: Edited in place. Changes are marked, not rewritten from scratch.
- The composer: Stays available, so follow-ups change the output while it is open.
- Close: Returns to the same place in the chat.

## Rules

- Do: On a phone the pane is a full sheet, with the chat 1 tap away and the composer still there.
- Avoid: A desktop split squeezed onto a phone. Both halves are too narrow to read.
- Do: The change is made in place and marked, and the version goes up.
- Avoid: Every change prints the whole output again. People cannot tell what changed.

## Wording

- Give every output a short, real title - "Launch email", "price.ts" - not "Untitled" or "Artifact".
- Show the version as "v2" in the header, and say what changed in 1 line: "1 change · Show changes".
- In the chat, say where the output is: "It is open beside the chat."

## Accessibility

- The pane is a labelled region (a named part of the page a screen reader can jump to), with aria-labelledby pointing at its title. On a phone, the sheet is a dialog with a visible close.
- Opening the pane moves focus to its title; closing returns focus to the card that opened it.
- Announce saves once: "Version 2 saved".
- Marked changes use a background and text, not colour alone.

## On each device

- Phone: A full-screen sheet. The composer (the box where you type) stays at the bottom, with a clear way back to the chat. Never a squeezed split view.
- Tablet: Beside the chat in landscape. In portrait, a sheet from the bottom that can be dragged to full height.
- Desktop: Beside the chat, about half the width or more. The chat narrows but stays readable. A close button sits in the pane header.

## Do not use this pattern when

- The answer is short and read once - keep it in the chat. (Use Streaming response instead.)
- The output is a small interactive card - a chart, a booking - that fits in the thread. (Use Generative UI and structured output instead.)
- People need to watch an agent (an AI that takes actions for you) work, not read its output. (Use Agent workspace and management instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/side-pane (AX Patterns, CC BY 4.0)
