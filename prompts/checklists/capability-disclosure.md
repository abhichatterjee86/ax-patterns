# Capability disclosure - review checklist

Say what the AI can and cannot do before the first ask.

## Every state is designed

- [ ] First screen: A greeting and a short card: 1 line on what it is, what it can do, what it can't.
- [ ] Reads the card: Each limit says where to go instead. 1 example ask sits under the card.
- [ ] Asks: An ask that fits what the card said. The placeholder names the scope.
- [ ] Goes elsewhere: For a thing the AI can't do, the link in the card takes him to the right place.
- [ ] Answering: The answer streams in (it arrives word by word).
- [ ] Done: On a phone the card folds to 1 line, "What I can and can't do", still 1 tap away.

## Every part is there

- [ ] 1-line intro - What it is and what it works from, in under 10 seconds of reading.
- [ ] Can - 3 things it does well, written as tasks people have.
- [ ] Can't - The limits people would hit first, each with where to go instead.
- [ ] What it reads - The data it uses: "I only read the ACC101 notes, not the web."
- [ ] Try this - 1 example ask that is sure to work well.

## Do

- [ ] Says what it does, what it can't, and where to go instead.
- [ ] Tasks people already have. Easy to match to what they came for.

## Wording

- [ ] Start with 1 line: what it is and what it works from. "I help you study ACC101, using your course notes."
- [ ] List 3 cans and 2 can'ts at most. Write them as tasks, not features.
- [ ] Give every can't a next step: "use the Student Portal", "ask your tutor".
- [ ] Don't promise magic. Avoid "anything", "genius" and "always".

## Accessibility

- [ ] Give the card a heading ("What I can and can't do") so screen reader users can jump to it.
- [ ] Use real lists for can and can't. Don't rely on the tick and cross icons alone - the words say it.
- [ ] Links to other places say where they go: "Student Portal", not "here".
- [ ] The folded line is a button that tells screen readers whether the card is open (with aria-expanded). So the card can be opened again from the keyboard.

Source: https://axpatterns.design/patterns/capability-disclosure (AX Patterns, CC BY 4.0)
