# Generative UI and structured output - review checklist

Answer with the right widget - a table, a chart, a card - not only prose.

## Every state is designed

- [ ] Asked: The ask.
- [ ] Skeleton: A grey outline in the shape of the widget (the table or cards the AI builds), so the layout does not jump later.
- [ ] Widget ready: 1 line that answers, then the table or cards, with at most 2 actions.
- [ ] Change it in place: A switch inside the widget (Monthly / Yearly) changes the numbers. No new message.
- [ ] Act: The person taps "Choose Flex". The card shows what was done.

## Every part is there

- [ ] Lead line - 1 sentence that answers the question. The widget holds the detail.
- [ ] The widget - A table, cards or a chart, shaped by the content. No inner scroll.
- [ ] Direct control - A switch, sort or filter that changes what is already on screen, without a new ask.
- [ ] Action - At most 2, at the bottom. The main one names the verb and the thing.
- [ ] The chat - Stays below. Follow-ups and changes to the request still go here.

## Do

- [ ] 1 line answers. The table puts each fact in 1 column, so the eye compares down.
- [ ] 4 facts and 2 actions. The main action names what happens.

## Wording

- [ ] Start with 1 sentence that answers. Do not repeat the numbers that are in the widget.
- [ ] Label columns with what people compare: "Per month", not "Cost".
- [ ] Name the action with a verb and the thing: "Choose Flex", not "Submit".
- [ ] Keep inline cards to 4 or 5 facts. Put the rest in full screen.

## Accessibility

- [ ] Use a real table with header cells, so a screen reader reads each value with its column name.
- [ ] Hide the skeleton from screen readers. Announce "Generating a response" when it appears and "Response complete" when the widget is filled.
- [ ] Every control in the widget is a real button or switch, reachable by keyboard, at least 44 px on touch.
- [ ] In a swipeable row, give each card a name like "Flex, 2 of 3", and make the row readable in order without swiping.

Source: https://axpatterns.design/patterns/generative-ui (AX Patterns, CC BY 4.0)
