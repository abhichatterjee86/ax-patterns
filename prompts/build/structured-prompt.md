Build the "Structured prompt" AI interaction pattern into my product.

What it does: Turn a vague ask into fields, so people give the AI what it needs.
The moment: Ask - "How do I tell it what I want?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Fields - The person sees: A short form: Topic, Questions, Type, Class. Each empty field shows an example. The AI: Idle. When: 0 s.
2. Filling in - The person sees: Typed values and 1-tap chips. The ask below the form builds itself as she goes. The AI: Idle.
3. 1 is missing - The person sees: She taps Make quiz with no class. An amber note by the field: "Choose a class, so the questions fit the age." The AI: Idle - nothing is sent yet. When: on tap. Screen reader says: "Choose a class to continue".
4. Ask is ready - The person sees: The built ask reads in full: "10 multiple-choice questions on fractions for Class 5". Make quiz lights up. The AI: Idle. When: when all needed fields are in.
5. Sent - The person sees: The form folds into 1 ask bubble, with Edit fields under it. The AI: Starts work. When: on tap. Screen reader says: "Message sent".
6. Answer - The person sees: The quiz streams in (arrives word by word), matching every field. The AI: Writes. Screen reader says: "Generating a response".
7. Done - The person sees: The full quiz. Edit fields reopens the form with her values kept. The AI: Idle. When: when done. Screen reader says: "Response complete".

## The parts it needs

- Field with an example: A plain label and an example inside: "e.g. Fractions". People know what to type.
- Choice chips: 2 to 4 options as chips. 1 tap, nothing hidden in a menu.
- Missing-value note: Says which value is missing and why it matters, next to that field.
- The built ask: The sentence the fields make, in plain words. It updates as people fill in fields.
- Send: Names the job: "Make quiz". Pressing it with a gap shows the note, not a dead button.

## Rules

- Do: Only the values the AI needs. The built ask shows what will be sent.
- Avoid: Every setting becomes a required field. People give up, or type anything to get past.
- Do: The note sits by the empty field and says why it is needed.
- Avoid: The button is greyed out with no reason. People don't know what is missing.

## Wording

- Label fields with plain nouns people use: "Topic", "Class", "Questions". Not "Parameters" or "Variables".
- Put an example in each empty field: "e.g. Fractions".
- Mark only the fields that are needed, and say why in 1 line: "Choose a class, so the questions fit the age."
- Show the ask the fields build as 1 sentence, in the words a person would type.

## Accessibility

- Every field has a visible label tied to it. Placeholder text (the grey example inside the field) is never the only label.
- Chips work as a radio group (a set where only 1 can be picked): arrow keys move, Space picks, and a screen reader announces the picked one.
- When a needed value is missing, move focus to that field and announce the note: "Choose a class to continue".
- The built ask is plain text, so a screen reader can read the whole ask before it is sent.

## On each device

- Phone: Fields stack in 1 column with the label above each. Short choices are chips, not drop-downs. The send button sits under the last field, by the thumb.
- Tablet: Like the phone in portrait. In landscape, like desktop.
- Desktop: Labels sit to the left of the fields, so the form is short. The built ask can sit beside the form and update as people type.

## Do not use this pattern when

- The ask is open and creative, and fields would box people in. (Use Prompt composer instead.)
- People need ideas for what to ask, not a place for exact values. (Use Suggested prompts instead.)
- People want to change 1 thing after the first answer, like length or tone. (Use Adjust length and tone instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/structured-prompt (AX Patterns, CC BY 4.0)
