Build the "Temporary chat" AI interaction pattern into my product.

What it does: Let people talk without it being saved, and show that it is not.
The moment: Trust - "Can I rely on it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. New chat - The person sees: An empty chat with a ghost icon in the top bar. The AI: Idle. When: 0 s.
2. Temporary on - The person sees: "Temporary chat" in the header, the rules in 1 line, and a composer (the box people type in) that says "not saved". The AI: Idle. When: before the first message. Screen reader says: "Temporary chat. Not saved to history or memory".
3. Asks - The person sees: The ask, as in any chat. The AI: Starts.
4. Answer - The person sees: The answer. The chat still looks temporary. Nothing new appears in history. The AI: Writes. Screen reader says: "Generating a response".
5. Leave - The person sees: Closing asks once: Close, or Save to history. Saving makes it a normal chat. The AI: Idle. When: on close. Screen reader says: "Chat saved to history, if saved".
6. History - The person sees: The history list, with nothing from the temporary chat - unless people saved it. The AI: - When: later.

## The parts it needs

- Temporary header: Says it is temporary for the whole chat, not only at the start.
- The rules: 1 line: what is not kept, and the honest exception - a safety copy for up to 30 days.
- Composer: "Temporary chat - not saved" where people type, so they never forget.
- Close: Ends the chat. Asks once whether to save it, so nothing is lost by accident.

## Rules

- Do: The chat looks different from top to bottom, for as long as it lasts.
- Avoid: A small notice at the start that scrolls away. 20 messages later, people forget they are in "private mode".
- Do: Says exactly what is not kept, and the 1 exception.
- Avoid: Promises more than is true. If a safety copy exists, people will feel lied to.

## Wording

- Call it what it does: "Temporary chat". Avoid "Incognito" alone - not everyone knows the word.
- Say the rules in 1 line: "Not saved to your history or memory, and not used for training."
- Say the exception honestly, with the number of days.
- When people save it, say what changes: "Saved to your history as a normal chat."

## Accessibility

- Announce "Temporary chat. Not saved to history or memory" when it turns on.
- The ghost button has a name and a pressed state: "Temporary chat, on".
- Do not use colour alone to show the mode - keep the words "Temporary chat" in the header and the composer.
- The close question is a dialog with 2 clear buttons. Escape keeps the chat open.

## On each device

- Phone: The ghost icon sits in the top bar of a new chat. The header and composer change for the whole chat, because the history list is out of sight.
- Tablet: As on desktop. On a shared tablet, the empty history list is the proof.
- Desktop: The history list beside the chat stays as it was while people talk. The header and composer still change, in case the list is closed.

## Do not use this pattern when

- People want to keep the chat but fix what the AI remembers. (Use Memory controls instead.)
- The worry is the AI training on (learning from) all chats, not 1 chat - give a setting for that. (Use Consent and data controls instead.)
- The work needs to last - a project, a long document. A temporary chat would lose it.

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/temporary-chat (AX Patterns, CC BY 4.0)
