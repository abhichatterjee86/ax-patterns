# Structured prompt - review checklist

Turn a vague ask into fields, so people give the AI what it needs.

## Every state is designed

- [ ] Fields: A short form: Topic, Questions, Type, Class. Each empty field shows an example.
- [ ] Filling in: Typed values and 1-tap chips. The ask below the form builds itself as she goes.
- [ ] 1 is missing: She taps Make quiz with no class. An amber note by the field: "Choose a class, so the questions fit the age."
- [ ] Ask is ready: The built ask reads in full: "10 multiple-choice questions on fractions for Class 5". Make quiz lights up.
- [ ] Sent: The form folds into 1 ask bubble, with Edit fields under it.
- [ ] Answer: The quiz streams in (arrives word by word), matching every field.
- [ ] Done: The full quiz. Edit fields reopens the form with her values kept.

## Every part is there

- [ ] Field with an example - A plain label and an example inside: "e.g. Fractions". People know what to type.
- [ ] Choice chips - 2 to 4 options as chips. 1 tap, nothing hidden in a menu.
- [ ] Missing-value note - Says which value is missing and why it matters, next to that field.
- [ ] The built ask - The sentence the fields make, in plain words. It updates as people fill in fields.
- [ ] Send - Names the job: "Make quiz". Pressing it with a gap shows the note, not a dead button.

## Do

- [ ] Only the values the AI needs. The built ask shows what will be sent.
- [ ] The note sits by the empty field and says why it is needed.

## Wording

- [ ] Label fields with plain nouns people use: "Topic", "Class", "Questions". Not "Parameters" or "Variables".
- [ ] Put an example in each empty field: "e.g. Fractions".
- [ ] Mark only the fields that are needed, and say why in 1 line: "Choose a class, so the questions fit the age."
- [ ] Show the ask the fields build as 1 sentence, in the words a person would type.

## Accessibility

- [ ] Every field has a visible label tied to it. Placeholder text (the grey example inside the field) is never the only label.
- [ ] Chips work as a radio group (a set where only 1 can be picked): arrow keys move, Space picks, and a screen reader announces the picked one.
- [ ] When a needed value is missing, move focus to that field and announce the note: "Choose a class to continue".
- [ ] The built ask is plain text, so a screen reader can read the whole ask before it is sent.

Source: https://axpatterns.design/patterns/structured-prompt (AX Patterns, CC BY 4.0)
