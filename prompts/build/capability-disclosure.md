Build the "Capability disclosure" AI interaction pattern into my product.

What it does: Say what the AI can and cannot do before the first ask.
The moment: Discover - "What can it do?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. First screen - The person sees: A greeting and a short card: 1 line on what it is, what it can do, what it can't. The AI: Idle. When: before the first ask.
2. Reads the card - The person sees: Each limit says where to go instead. 1 example ask sits under the card. The AI: Idle. When: about 10 s.
3. Asks - The person sees: An ask that fits what the card said. The placeholder names the scope. The AI: Idle.
4. Goes elsewhere - The person sees: For a thing the AI can't do, the link in the card takes him to the right place. The AI: Idle. When: on tap.
5. Answering - The person sees: The answer streams in (it arrives word by word). The AI: Writes. Screen reader says: "Generating a response".
6. Done - The person sees: On a phone the card folds to 1 line, "What I can and can't do", still 1 tap away. The AI: Idle. When: after the first ask. Screen reader says: "Response complete".

## The parts it needs

- 1-line intro: What it is and what it works from, in under 10 seconds of reading.
- Can: 3 things it does well, written as tasks people have.
- Can't: The limits people would hit first, each with where to go instead.
- What it reads: The data it uses: "I only read the ACC101 notes, not the web."
- Try this: 1 example ask that is sure to work well.

## Rules

- Do: Says what it does, what it can't, and where to go instead.
- Avoid: "Ask me anything" promises too much. People find the limits by failing.
- Do: Tasks people already have. Easy to match to what they came for.
- Avoid: A list of technology. People can't tell what to ask from it.

## Wording

- Start with 1 line: what it is and what it works from. "I help you study ACC101, using your course notes."
- List 3 cans and 2 can'ts at most. Write them as tasks, not features.
- Give every can't a next step: "use the Student Portal", "ask your tutor".
- Don't promise magic. Avoid "anything", "genius" and "always".

## Accessibility

- Give the card a heading ("What I can and can't do") so screen reader users can jump to it.
- Use real lists for can and can't. Don't rely on the tick and cross icons alone - the words say it.
- Links to other places say where they go: "Student Portal", not "here".
- The folded line is a button that tells screen readers whether the card is open (with aria-expanded). So the card can be opened again from the keyboard.

## On each device

- Phone: The card is short - 1 intro line, 3 cans, 2 can'ts. After the first ask it folds to 1 line above the chat.
- Tablet: As on desktop.
- Desktop: The card sits in the empty chat, above the box. It stays at the top of the thread. Help links to the full list.

## Do not use this pattern when

- People already know the tool well - a short line and example asks are enough. (Use Suggested prompts instead.)
- The limit only matters for 1 action - say it at that action. (Use Error, refusal and limits instead.)
- You need to learn about the person before you can say what is useful to them. (Use Smart onboarding instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/capability-disclosure (AX Patterns, CC BY 4.0)
