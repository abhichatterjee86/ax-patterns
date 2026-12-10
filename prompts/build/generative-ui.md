Build the "Generative UI and structured output" AI interaction pattern into my product.

What it does: Answer with the right widget - a table, a chart, a card - not only prose.
The moment: Read - "What did it make?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Asked - The person sees: The ask. The AI: Starts work. When: 0 s.
2. Skeleton - The person sees: A grey outline in the shape of the widget (the table or cards the AI builds), so the layout does not jump later. The AI: Builds the data. When: 0.5-2 s. Screen reader says: "Generating a response".
3. Widget ready - The person sees: 1 line that answers, then the table or cards, with at most 2 actions. The AI: Idle. When: when done. Screen reader says: "Response complete".
4. Change it in place - The person sees: A switch inside the widget (Monthly / Yearly) changes the numbers. No new message. The AI: Idle - the widget does it. When: on tap.
5. Act - The person sees: The person taps "Choose Flex". The card shows what was done. The AI: Records the choice. When: on tap. Screen reader says: "Flex chosen".

## The parts it needs

- Lead line: 1 sentence that answers the question. The widget holds the detail.
- The widget: A table, cards or a chart, shaped by the content. No inner scroll.
- Direct control: A switch, sort or filter that changes what is already on screen, without a new ask.
- Action: At most 2, at the bottom. The main one names the verb and the thing.
- The chat: Stays below. Follow-ups and changes to the request still go here.

## Rules

- Do: 1 line answers. The table puts each fact in 1 column, so the eye compares down.
- Avoid: The same facts as a paragraph. People hold 9 numbers in their head, or read it twice.
- Do: 4 facts and 2 actions. The main action names what happens.
- Avoid: A mini app inside the chat: 6 buttons, a menu and a retry that copies the chat's own. Menus also get clipped in the thread.

## Wording

- Start with 1 sentence that answers. Do not repeat the numbers that are in the widget.
- Label columns with what people compare: "Per month", not "Cost".
- Name the action with a verb and the thing: "Choose Flex", not "Submit".
- Keep inline cards to 4 or 5 facts. Put the rest in full screen.

## Accessibility

- Use a real table with header cells, so a screen reader reads each value with its column name.
- Hide the skeleton from screen readers. Announce "Generating a response" when it appears and "Response complete" when the widget is filled.
- Every control in the widget is a real button or switch, reachable by keyboard, at least 44 px on touch.
- In a swipeable row, give each card a name like "Flex, 2 of 3", and make the row readable in order without swiping.

## On each device

- Phone: A 4-column table does not fit. Show the same data as a row of cards to swipe, with the next card peeking in. Keep actions at the bottom, by the thumb, and at least 44 px tall.
- Tablet: The table fits inline (inside the chat thread). Open full screen only for big tables, maps or editing.
- Desktop: The widget sits inline in the thread. A big or long-lived widget can open side by side. The inline card then shrinks to a small chip, so the chat keeps its place.

## Do not use this pattern when

- The answer is 1 fact or 1 sentence. A sentence is faster to read than a card.
- The output is long writing or code that people will edit. (Use Side pane and artifacts instead.)
- People want to change the wording, not the data - that is a request for the chat. (Use Adjust length and tone instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/generative-ui (AX Patterns, CC BY 4.0)
