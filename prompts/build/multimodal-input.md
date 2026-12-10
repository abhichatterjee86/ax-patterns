Build the "Multimodal input" AI interaction pattern into my product.

What it does: Let 1 ask mix text, images, camera and screen, and show how each part is read.
The moment: Ask - "How do I tell it what I want?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Add - The person sees: The + offers Photo, Live camera and Share screen, each with its own icon. The AI: Idle. When: on tap.
2. Added - The person sees: A photo becomes a chip. Live camera or screen shows an "on" bar with Stop, the whole time. The AI: Idle, or watching while live. Screen reader says: ""Photo attached", or "Camera sharing on"".
3. Asks - The person sees: Words that point at the picture: "Why is this light orange?" The AI: Idle.
4. Looking - The person sees: "Looking at your photo" - says which input it is reading. The AI: Reads the image. When: 1-3 s. Screen reader says: "Looking at your photo".
5. Says what it saw - The person sees: 1 line on what it read from the image, and that part marked on the image. Then the answer. The AI: Writes. Screen reader says: "Generating a response".
6. Done - The person sees: People can check the answer against the marked part. The AI: Idle. When: when done. Screen reader says: "Response complete".
7. Off - The person sees: "Camera off · was on for 0:24" stays in the chat. The AI: No longer sees anything. When: on Stop, or when the app is left. Screen reader says: "Camera sharing off".

## The parts it needs

- The image in the ask: The photo stays in the sent message, so the answer has its source.
- Marked part: The part of the image the answer is about, outlined.
- What I read: 1 line in plain words: "From your photo: 4 lights. WAN is orange."
- The answer: Comes after what it read, so people can check the reading first.

## Rules

- Do: Says what it read before answering. A wrong reading is easy to spot.
- Avoid: An answer with no reading. People can't tell if it looked at the right thing.
- Do: A live input shows it is on, how to stop it, and when it ended.
- Avoid: No sign the camera is on. People stop trusting the app with their camera at all.

## Wording

- Start the reply with what was read, naming the input: "From your photo: …".
- Name live inputs plainly while on: "Camera on", "Sharing your screen".
- Record when they end: "Camera off · was on for 0:24".
- If the image is unclear, say what is missing and ask for a better 1: "I can't read the label - can you move closer?"

## Accessibility

- Give a sent photo the alt text (the words a screen reader says for an image) the AI read from it, so people who use a screen reader get the same reading.
- Announce "Camera sharing on" and "Camera sharing off" in the polite status region (the part of the page a screen reader announces on its own).
- Stop is a real button, reachable at any time, at least 44 px.
- Never make an image the only way to ask - typing and voice always work too.

## On each device

- Phone: The camera is the main use: photo or live. The on bar sits at the top. The OS indicator (the phone's own camera-on dot) shows too. Screen sharing stops when the screen locks.
- Tablet: As on the phone, plus screen sharing of the app beside it in split view.
- Desktop: Paste or drop a screenshot, or share 1 window - never the whole screen by default. The on bar names what is shared.

## Do not use this pattern when

- People only need to attach documents to read - files are enough. (Use Attachments and context chips instead.)
- Speech alone does the job - a spoken ask with no picture. (Use Voice input instead.)
- The AI must act on the screen, not only look - that needs an agent (an AI that can take actions for you) people can watch. (Use Watch mode and takeover instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/multimodal-input (AX Patterns, CC BY 4.0)
