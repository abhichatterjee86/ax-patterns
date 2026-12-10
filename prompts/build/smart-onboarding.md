Build the "Smart onboarding" AI interaction pattern into my product.

What it does: Learn what a person needs in 1 or 2 questions, then set the AI up for them.
The moment: Discover - "What can it do?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Welcome - The person sees: How long it takes - "2 questions · about 20 seconds" - with Start and Skip. The AI: Idle. When: first open.
2. Question 1 - The person sees: 1 question, why it is asked, and answers to tap. No typing. The AI: Idle. Screen reader says: "Question 1 of 2".
3. Question 2 - The person sees: The second question, with the answers so far in a chip. The AI: Idle. Screen reader says: "Question 2 of 2".
4. Setting up - The person sees: "Setting up for Year 9 science" - the answers, in its words. The AI: Applies the answers. When: about 1 s. Screen reader says: "Setting up".
5. Shows what it set - The person sees: A card: Science · Year 9 · lesson plans first, with Change. Starter ideas that fit. The AI: Idle. When: when ready. Screen reader says: "Set up for Year 9 science".
6. First ask - The person sees: She taps a starter made for her answers. The AI: Idle.
7. First answer - The person sees: An answer at the right level, the first time. The AI: Writes. Screen reader says: "Generating a response".

## The parts it needs

- Progress: "2 of 2" - people see the end from the start.
- Question and why: 1 question, and 1 line on what the answer changes.
- Tap answers: Chips, not text fields. 1 tap each. An Other chip for the rest.
- Skip: Always there. Skipping gives sensible defaults (settings the tool picks for you), not a broken tool.
- So far: The answers given, in 1 chip, so people can check them as they go.

## Rules

- Do: 2 questions, tap answers, the end in sight.
- Avoid: 8 fields, most of them not needed for a good first answer. People skip the lot, including the 1 that mattered.
- Do: Shows what it set from the answers, with a way to change it.
- Avoid: "All set!" hides what changed. When answers feel off, people can't tell why or fix it.

## Wording

- Say the cost first: "2 questions · about 20 seconds".
- Under each question, say what the answer changes: "So examples match your subject and class."
- Write answers as short chips in people's words. Add an Other chip.
- Play the answers back plainly: "Set up for you: Science · Year 9 · lesson plans first".

## Accessibility

- Each question is a group with a label. The chips are radio buttons, or toggle buttons that tell screen readers whether they are on (with aria-pressed).
- Announce progress when a question appears: "Question 2 of 2".
- Skip is a real button with the same name on every screen, reachable before the answers in tab order.
- Never time out a question. People who use switch access (1 or 2 buttons instead of a keyboard) or a screen reader may take longer.

## On each device

- Phone: 1 question per screen, answers as large chips, Skip always in the same corner. The keyboard never opens.
- Tablet: As on the phone, with room for both answer rows on 1 screen.
- Desktop: The questions can sit in the empty chat as 1 card, instead of full screens. Then people can see the tool behind them.

## Do not use this pattern when

- The AI can learn the fact from the first ask - ask then, in the moment, not up front.
- People only need to know what the tool does, not set it up. (Use Capability disclosure instead.)
- The facts are personal and change often - let people manage what the AI remembers. (Use Memory controls instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/smart-onboarding (AX Patterns, CC BY 4.0)
