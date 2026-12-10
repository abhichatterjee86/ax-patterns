Build the "Suggested prompts" AI interaction pattern into my product.

What it does: Offer 3 or 4 example asks, so people know what to type and what the AI can do.
The moment: Discover - "What can it do?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Empty state - The person sees: A greeting, 1 line on what the AI can do, 3 or 4 examples, and the box. The AI: Idle. When: on open.
2. Focus - The person sees: The example under the finger or the mouse lifts. The AI: Idle. When: on hover or focus.
3. Picked - The person sees: The chosen example is marked. The AI: Idle. When: on tap.
4. Filled the box - The person sees: The example lands in the box. Its changeable parts are ready to edit. The AI: Idle. When: at once. Screen reader says: "Prompt added to the message box".
5. Edited - The person sees: The person changes the parts that are theirs, then sends. The AI: Idle. When: as typed.
6. Sent - The person sees: A ready-to-go example sends straight away, like any message. The AI: Starts answering. When: on tap. Screen reader says: "Message sent".
7. Answering - The person sees: The examples are gone. The conversation has started. The AI: Answers. When: after send. Screen reader says: "Generating a response".

## The parts it needs

- Greeting and scope: 1 line on what the AI can do, so the examples make sense.
- A suggestion: A specific, real ask - a place, a goal, a format - not a category.
- What a tap does: A pencil means it fills the box to edit. An arrow means it sends at once.
- The box: Right below, so the examples read as "things you could type here".
- More ideas: A shuffle for people the first 4 did not fit.

## Rules

- Do: Specific asks show both what the AI can do and how to ask.
- Avoid: Categories. They say nothing a person could not have guessed, and teach no shape.
- Do: An example with a place and a date fills the box, so the person makes it theirs.
- Avoid: The same example sends at once, so she gets a plan for the wrong month.

## Wording

- Write each example as a whole ask a real person would type, in their words. Not a feature name.
- Keep pills to about 6 words. Put detail on a second line of a card, not in the pill.
- Mark the parts people should change - "[Kyoto]", "[April]" - when the example fills the box.
- No exclamation marks, no "please". Sentence case.

## Accessibility

- Each suggestion is a real button whose name is the whole ask, not just the short label.
- Say in the name what a tap does: "Fill the message box with: Plan a 3-day trip…".
- After filling the box, move focus into it. Then a keyboard or screen reader user can edit at once.
- Suggestions are reachable by Tab in reading order, before the box.

## On each device

- Phone: 3 or 4 pills (small rounded buttons) just above the box, where the thumb already is. They scroll sideways if they do not fit - never 2 rows of tiny chips.
- Tablet: Cards with 1 line of detail fit 2 to a row, above the box.
- Desktop: Cards in a row of 3 or 4 above the box, or beside a greeting. Each card can carry a short line on what you will get.

## Do not use this pattern when

- The person is already mid-task - suggest the next step instead. (Use Follow-up suggestions instead.)
- The examples would be generic, like "Ask me anything" - say what the AI can do instead. (Use Capability disclosure instead.)
- People need whole finished starting points, not 1-line asks. (Use Templates and example gallery instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/suggested-prompts (AX Patterns, CC BY 4.0)
