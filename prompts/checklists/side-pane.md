# Side pane and artifacts - review checklist

Put long output beside the chat on desktop, and in a full sheet on a phone.

## Every state is designed

- [ ] Ask: The ask, in the chat.
- [ ] Card in chat: A card with the title, the kind and the version stands in for the output.
- [ ] Tap the card: When the pane does not open by itself, the card opens it.
- [ ] Pane opens: Desktop: the pane slides in beside the chat. Phone: a full sheet, with a way back to the chat.
- [ ] Follow-up: The chat stays usable. The person asks for a change.
- [ ] Edited in place: The changed part is marked, the version goes up, and Show changes appears.
- [ ] Back to chat: Closing the pane returns to the same place in the chat. The card shows version 2.

## Every part is there

- [ ] Card in chat - Stands in for the output in the thread - title, kind, version - and reopens it.
- [ ] Pane header - The title and version, so people know which output and which version they are in.
- [ ] The output - Edited in place. Changes are marked, not rewritten from scratch.
- [ ] The composer - Stays available, so follow-ups change the output while it is open.
- [ ] Close - Returns to the same place in the chat.

## Do

- [ ] On a phone the pane is a full sheet, with the chat 1 tap away and the composer still there.
- [ ] The change is made in place and marked, and the version goes up.

## Wording

- [ ] Give every output a short, real title - "Launch email", "price.ts" - not "Untitled" or "Artifact".
- [ ] Show the version as "v2" in the header, and say what changed in 1 line: "1 change · Show changes".
- [ ] In the chat, say where the output is: "It is open beside the chat."

## Accessibility

- [ ] The pane is a labelled region (a named part of the page a screen reader can jump to), with aria-labelledby pointing at its title. On a phone, the sheet is a dialog with a visible close.
- [ ] Opening the pane moves focus to its title; closing returns focus to the card that opened it.
- [ ] Announce saves once: "Version 2 saved".
- [ ] Marked changes use a background and text, not colour alone.

Source: https://axpatterns.design/patterns/side-pane (AX Patterns, CC BY 4.0)
