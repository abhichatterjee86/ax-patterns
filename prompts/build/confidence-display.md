Build the "Confidence display" AI interaction pattern into my product.

What it does: Show how sure the AI is, so people know when to check.
The moment: Read - "What did it make?"

My product:
[say what your product is, who uses it, and where this pattern goes]

My stack:
[for example: React + Tailwind + shadcn/ui - or say "design only, no code"]

## Build every state, in this order

1. Added - The person sees: The scan. The AI: Starts. When: 0 s.
2. Reading - The person sees: "Reading the scan" with moving dots. The AI: Reads the fields. When: 1-3 s. Screen reader says: "Reading the invoice".
3. Read, 1 to check - The person sees: "4 fields read · 1 to check". The weak field has an amber icon, a reason, and "Show on scan". The rest look plain. The AI: Idle. When: when done. Screen reader says: "4 fields read, 1 to check".
4. Check - The person sees: The part of the scan beside the field, so the person compares and fixes it. The AI: Idle. When: on tap.
5. Saved - The person sees: "Saved · 1 field checked by you". Without the flag, the wrong total is saved and found days later. The AI: Idle. When: on save. Screen reader says: "Saved".

## The parts it needs

- Count: "4 fields read · 1 to check" - how much needs a look, before any detail.
- Flag: An icon and amber text on the 1 weak field. The rest stay plain.
- Reason: Why it may be wrong, and what to do: the scan is blurry here.
- Show on scan: Opens the source next to the value, so checking takes seconds.

## Rules

- Do: Only the field to check stands out. The count says how much work is left.
- Avoid: A percent on every field. Is 81% low? People cannot tell, so most read it as fine.
- Do: Says why and what to do, with the source 1 tap away.
- Avoid: "Low confidence" warns but does not help. People do not know what to check.

## Wording

- Say what to do and why: "Check this - the scan is blurry here", not "Low confidence".
- Flag only what needs a look. If everything is flagged, nothing is.
- Give the count first: "4 fields read · 1 to check".
- Avoid percents for most people. If experts need them, say what the number means.

## Accessibility

- Never use colour alone. The flag has an icon and words.
- Put the flag in the field's name: "Total, R 4,370, check this, the scan is blurry".
- Announce the count once, politely: "4 fields read, 1 to check".
- "Show on scan" is a real button, and the scan crop has a text alternative with what the AI read.

## On each device

- Phone: Fields stack. The flag sits on the field with its reason under it. "Show on scan" opens the crop (the cut-out part of the scan) full width above the field.
- Tablet: The scan sits beside the fields, as on desktop.
- Desktop: The scan sits beside the fields. Focus on a flagged field highlights the matching place on the scan.

## Do not use this pattern when

- The display would not change what people do. If they check everything anyway, a score is noise.
- The question is where a claim came from, not how sure the AI is. (Use Citations and sources instead.)
- The AI cannot do the task at all. Say so plainly instead of showing a low score. (Use Error, refusal and limits instead.)

Before you build, tell me if 1 of the "do not use" cases fits my product. Then build it with my real content, not placeholder text, and list which states you covered.

Source: https://axpatterns.design/patterns/confidence-display (AX Patterns, CC BY 4.0)
