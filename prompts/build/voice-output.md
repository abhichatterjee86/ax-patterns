Build the "Voice output and live transcript" AI interaction pattern into my product.

What it does: Read the answer aloud and show the words as they are spoken.
The moment: Read - "What did it make?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Voice on - The person sees: The text box becomes a voice bar: "Listening", mute and End. The AI: Listens. When: 0 s. Screen reader says: "Voice chat on. Listening".
2. Person speaks - The person sees: Her words appear in her bubble as she says them. The AI: Listens. When: while she talks.
3. AI speaks - The person sees: Each word appears as it is spoken. The current word is highlighted. The bar says "Speaking". The AI: Speaks. When: about 2-3 words a second. Screen reader says: "Speaking".
4. Cut in - The person sees: She speaks. The AI stops at once. Its line ends with "stopped, you spoke". The AI: Stops and listens. When: within a moment. Screen reader says: "Listening".
5. Short answer - The person sees: A short answer to the new question, shown and spoken. The AI: Speaks. Screen reader says: "Speaking".
6. Done talking - The person sees: The full answer as text. The bar goes back to "Listening". The AI: Listens. When: after the last word. Screen reader says: "Listening".
7. Ended - The person sees: "Voice chat ended". The words stay in the thread. The text box is back. The AI: Idle. When: on End. Screen reader says: "Voice chat ended".

## The parts it needs

- Her words: What the AI heard, shown as she speaks, so a mishearing is caught early.
- Live words: The answer as text, word by word, in time with the voice. The current word is marked.
- Voice bar: Says "Listening" or "Speaking" in words, with a moving wave.
- End: Ends the voice chat. Always visible, always in the same place.

## Rules

- Do: The words are on screen as they are spoken. A glance gets back what was missed.
- Avoid: An orb with no words. A number said once is gone, and people ask again.
- Do: Speaking stops it at once, and the new answer is short.
- Avoid: It talks to the end of the answer while she tries to ask. She has to touch the screen.

## Wording

- Write for the ear: short sentences, the action first, 1 number per sentence. "Knead for 10 minutes."
- Say numbers as people say them: "10 minutes", not "10 min".
- Keep spoken answers short, then offer more: "Want the next step?"
- Show status in words - "Listening", "Speaking" - not only a moving shape.

## Accessibility

- Show every spoken word as text, in time with the voice. People who are deaf or hard of hearing need it.
- Speech starts only when the person starts it, and can be paused or stopped at once.
- Announce only state changes: "Listening", "Speaking", "Voice chat ended". Never read the transcript (the written words) out through the status region (the part of the page a screen reader announces on its own). It would talk over the voice.
- End and mute are real buttons, at least 44 px, reachable by keyboard and by switch (a 1-button control some people use instead of touch). The words stay after the voice chat ends.

## On each device

- Phone: The main place for voice. The text box becomes a voice bar with status, mute and End, near the thumb. Words appear in the thread above.
- Tablet: As on the phone. A tablet is often propped up, so the text must be readable at arm's length.
- Desktop: The same voice in the chat. End or Stop stays in 1 place and works from the keyboard too.

## Do not use this pattern when

- The answer is a table, code or a long list. It does not work spoken. (Use Generative UI and structured output instead.)
- The place is quiet or shared - an office, a ward at night. Start in text and offer read aloud.
- People want to speak their ask but read the answer. (Use Voice input instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/voice-output (AX Patterns, CC BY 4.0)
