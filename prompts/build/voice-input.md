Build the "Voice input" AI interaction pattern into my product.

What it does: Let people speak the ask, and show them what was heard before it is sent.
The moment: Ask - "How do I tell it what I want?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Ready - The person sees: A mic in the box, with a hint: "Tap the mic and speak". The AI: Idle.
2. Listening - The person sees: A pulsing dot, a timer, a level meter and the words as they are heard. Stop and Cancel are always visible. The AI: Turns speech into text. When: while speaking. Screen reader says: "Listening".
3. Check the words - The person sees: The words sit in the box, not sent. Unsure words are marked. The AI: Idle. When: on stop. Screen reader says: "Stopped listening. Check the text, then send".
4. Fix 1 word - The person sees: Tapping a marked word offers other words it might be. 1 tap fixes it. The AI: Idle. When: on tap.
5. Sent at once - The person sees: The avoid version: the message goes as soon as listening stops, mistakes and all. The AI: Reads the misheard ask. When: on stop. Screen reader says: "Message sent".
6. Answering - The person sees: The sent message is marked "Spoken". The answer streams in (arrives word by word). The AI: Writes. Screen reader says: "Generating a response".
7. Done - The person sees: An answer for what he meant. The AI: Idle. When: when done. Screen reader says: "Response complete".

## The parts it needs

- Stop: The mic turns into a stop button, with a label: "Tap to stop" or "Release to stop".
- Listening status: A pulsing dot and a timer. People always know the mic is on.
- Live words: The words appear as they are heard, so mistakes show early.
- Cancel: Throws the recording away. Nothing is sent or kept.
- Level meter: Moves with the voice, so people know they are being heard - or not.

## Rules

- Do: The words wait in the box, and the unsure 1 is marked.
- Avoid: Sent at once. A misheard number becomes a wrong answer before anyone can see it.
- Do: Shows it is listening, for how long, the words so far, and how to stop or cancel.
- Avoid: Only a dot. People can't tell if they are heard, or how to stop without sending.

## Wording

- Label the state, not the tech: "Listening", not "Speech recognition active".
- Name how to stop: "Tap to stop", "Release to stop".
- Say what to do next when listening ends: "Check the words, then send."
- Mark spoken messages in the thread: "Spoken".

## Accessibility

- Announce "Listening" and "Stopped listening" in the polite status region (the part of the page a screen reader announces on its own). Never read the live words out while the person speaks.
- The mic button's name changes with its state: "Start dictation", "Stop dictation".
- Keep a visible label on every button that matches its name, so people who use voice control can say it.
- Never auto-send on silence. People who speak slowly, stammer or pause to think need time.

## On each device

- Phone: The mic sits next to Send, by the thumb. Hold to talk suits noisy places. Tap to start and stop suits longer asks.
- Tablet: As on the phone. In split view, the listening bar stays inside the app's own box.
- Desktop: The mic sits in the box with a keyboard shortcut. Typing while listening stops listening and keeps the words.

## Do not use this pattern when

- People want a spoken conversation, with the AI talking back - that is voice mode. (Use Voice output and live transcript instead.)
- People need to show something as well as say it. (Use Multimodal input instead.)
- The ask is a short choice from a list - taps are faster than speech. (Use Quick actions instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/voice-input (AX Patterns, CC BY 4.0)
