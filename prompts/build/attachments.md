Build the "Attachments and context chips" AI interaction pattern into my product.

What it does: Let people add files, images and context to the ask, and see what is attached.
The moment: Ask - "How do I tell it what I want?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Add - The person sees: A "+" in the box opens Files, Photos, Camera. Drag and drop and paste also work. The AI: Idle. When: on tap.
2. Picked - The person sees: A chip per file appears at once, before the upload is done. The AI: Idle.
3. Uploading - The person sees: Each chip has its own progress bar. Send waits until all are done. The AI: Reads the files. When: 1-5 s. Screen reader says: "Uploading 2 files".
4. Attached - The person sees: Each chip shows name, type and size, with an X to remove. A file that failed says why and offers Replace. The AI: Idle. When: when uploaded. Screen reader says: ""2 files attached", or which file failed".
5. Fixed - The person sees: The replacement uploads in the same place in the list. The AI: Reads the new file. When: on tap. Screen reader says: "Uploading the new file".
6. Asks - The person sees: The ask, with the chips above it. The AI: Idle.
7. Answering - The person sees: The sent message lists the files by name. The answer names which file each fact came from. The AI: Writes. Screen reader says: "Generating a response".
8. Done - The person sees: Files stay attached to that message, so people can check later what was used. The AI: Idle. When: when done. Screen reader says: "Response complete".

## The parts it needs

- Add: 1 + button for files, photos and camera. Drag, drop and paste do the same.
- File chip: The file's name and type icon, 1 chip per file.
- Size and status: Pages or size when ready. Progress while uploading. The reason when it failed.
- Remove: An X on each chip, so 1 file can go without starting again.
- Send: Waits until every chip is ready, so nothing is sent half uploaded.

## Rules

- Do: Each file has a chip. The failed one says why and how to fix it.
- Avoid: A count only. The failed file disappears, and the answer is about half of what was sent.
- Do: The answer names which file each fact came from.
- Avoid: The answer does not say which files it read. People can't tell if 1 was missed.

## Wording

- Say why a file failed and what to do, in 1 line: "Over 20 MB · not added · Replace".
- Show the file's real name, cut in the middle if it is long, never only "Document 1".
- Give useful size facts: "2 pages", "214 rows", not only "180 KB".
- Tell people the limits where they add files: how many, how big, which types.

## Accessibility

- Announce each change in the polite status region (the part of the page a screen reader announces on its own): "Kwik-invoice-0412.pdf attached", "Bains-Foods-Oct.pdf is too big".
- Each remove button is named with the file: "Remove Kwik-invoice-0412.pdf".
- Drag and drop always has a button that does the same thing.
- Don't show a failed upload by colour alone - use an icon and words.

## On each device

- Phone: The + opens a sheet: Files, Photos, Camera. Chips stack 1 per row above the box so long names fit.
- Tablet: As on desktop, with drag and drop from other apps in split view.
- Desktop: Drag and drop anywhere on the chat, or paste. Chips sit in a row above the box and wrap.

## Do not use this pattern when

- The context is the page people are already on - attach it for them as 1 chip. (Use Entry point and AI button instead.)
- People want to show the AI something live, like a camera view or their screen. (Use Multimodal input instead.)
- The files are part of a long-running project - keep them in the project, not each message. (Use Agent workspace and management instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/attachments (AX Patterns, CC BY 4.0)
