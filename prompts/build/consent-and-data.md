Build the "Consent and data controls" AI interaction pattern into my product.

What it does: Ask before data is used for training or shared, and make the choice easy to find again.
The moment: Trust - "Can I rely on it?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: A plain question before the first chat. Nothing is chosen for her. The AI: Waits. When: first use. Screen reader says: "Choice needed: data use".
2. What is used - The person sees: What is used and what never is, in 2 short lines. The AI: Waits. When: on tap.
3. Chosen - The person sees: A line confirms the choice in plain words. The AI: Idle. When: on tap.
4. Shown again - The person sees: Where it matters - on a file - the choice shows again: "Not used for training". The AI: Works. When: on upload.
5. Found again - The person sees: 1 switch in Settings › Data, with what it applies to. The AI: - When: any time.

## The parts it needs

- Plain question: Says what will happen: "Use your chats to train our AI?" Not "Help us improve".
- What is used: What is used and what never is, in 2 lines. The full policy sits behind a link.
- 2 equal buttons: Same size and style. Nothing chosen before the person chooses.
- Where to change it: Names the 1 place to change it later, before people decide.

## Rules

- Do: Says what is used, and gives 2 equal choices.
- Avoid: "Help us improve" hides what happens, and "maybe later" is small and grey. People say yes without knowing to what.
- Do: The choice shows again where it matters, and lives in 1 obvious place.
- Avoid: People chose once. Then the product buried the choice 4 levels deep, and people forget what they chose.

## Wording

- Name the use: "train our AI", "share with our partners". Not "improve our services".
- List what is used and what never is, in 2 lines: "Used: your messages and files. Never used: temporary chats."
- Label the buttons with the choice: "Allow" and "Don't allow". Not "Sounds good" and "Maybe later".
- Say where to change it, and what changing it does: "Applies to new chats."

## Accessibility

- Both buttons are real buttons with the same size, contrast and focus style. Neither has focus (the keyboard's current spot) by default.
- If the question blocks the product, it is a dialog with a clear heading and no close button that means yes.
- Switches in Settings have a visible text state ("On", "Off") and a label that names the use.
- The short version of what is used is real text, not an image, and is read before the buttons.

## On each device

- Phone: The question is a full-width card or sheet. The 2 buttons sit side by side at the same size. Settings › Data is 2 taps from the menu.
- Tablet: As on desktop.
- Desktop: The question is a card in the empty chat, not a pop-up over the page. Settings › Data is linked from the account menu.

## Do not use this pattern when

- The question is about what the AI remembers about 1 person, not training. (Use Memory controls instead.)
- People want 1 chat to leave no trace at all. (Use Temporary chat instead.)
- The AI is about to act on someone's behalf - ask about that action, not about data. (Use Approval gate instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/consent-and-data (AX Patterns, CC BY 4.0)
