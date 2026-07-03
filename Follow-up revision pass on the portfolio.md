Follow-up revision pass on the portfolio site. Here's everything to fix and add:

1. SCROLL ANIMATIONS — ADD APPLE-STYLE TEXT SCALE/EXIT TRANSITIONS
On key section headlines, add scroll-driven transitions where text scales up and transitions off-screen as you scroll past it (like Apple product pages) — not just fade-in reveals. Combine with the existing staggered bento entrance animations for other elements.

2. HERO PHOTO — APPLE TV SCREENSAVER STYLE, NOT A FRAMED CARD
Currently the photo sits inside a visible card/frame with hard edges and corner radius — this looks boxed and needs to go. Redesign this tile so the photo feels like an Apple TV screensaver: full-bleed within its space (no visible border, no obvious "card" containment — use your judgment on how to achieve this within the bento grid, e.g., bleeding to the tile's true edges, removing the border/shadow that currently frames it, or extending it past the grid gap).

Add a slow, continuous cinematic zoom/pan (Ken Burns effect) — subtle, looping, never fully stopping — like Apple TV's ambient screensaver mode. This is separate from and in addition to scroll-driven parallax (the image should still respond to scroll position, but also have its own slow idle motion independent of scroll).

Keep the purple bleed/glow effect as specified before — sample the dominant purple/blue tones from the photo and let them softly glow past the image's edges into the surrounding UI (soft blur/glow, not a hard rectangular shadow) — this should reinforce the "no frame" feeling, like the image's light is spilling into the interface rather than being contained by a box.

This is still ONE static photo — no cycling/multiple images, no crossfade carousel. The "carousel" feeling should come entirely from the Ken Burns motion + ambient glow, not from swapping images.


3. GIGFLOW LOGO FIX
I've updated the logo to an icon-only mark (file: gigflow-logo.svg). Place "GigFlow" as text directly to the right of the icon, vertically centered, forming a proper horizontal lockup — not stacked, not the icon alone.

4. HDFC LOGO FIX
The HDFC icon PNG has transparency and is blending into the dark background, making it hard to see. Add a subtle circular or rounded-square backing plate behind the logo (soft white/light-gray fill, or a soft glassy/frosted plate with subtle border) so it's clearly visible on dark background. Add a tasteful hover/idle micro-animation on this logo — e.g., soft glow pulse or subtle scale on scroll-into-view — nothing gimmicky.

5. METRIC NUMBERS — REMOVE STANDALONE CARD, FOLD INTO CONTEXT
Remove the current top-of-page metrics card entirely (60–70% token cost, 90% SAR generation time, 100+ teams) — it looks cramped and disconnected. Instead, integrate each metric directly into its relevant card:
- 60–70% lower token cost → into the HDFC Bank experience card, near the hybrid retrieval bullet
- 90% faster SAR generation → into the SAR AI Narrative Generator project card
- 100+ teams outperformed (hackathon runner-up, twice) → into the Namma Ration project card
Style each number as a small but confident inline stat (large numeral, small label underneath) within its card — not as a separate cramped section.

6. BACKGROUND UI TEXTURE
Add subtle Apple/Nothing-style background UI elements across the page — soft ambient gradients, faint grid lines, or subtle noise/dot-grid texture in tile backgrounds — to break up flat dark space and add depth without clutter.

7. MUSIC SECTION — EXPAND WITH REAL CONTENT + PIANO ANIMATION
Add Instagram links with auto-fetched thumbnails (via Instagram oEmbed) for these three posts:
- https://www.instagram.com/p/DZsFDxszk5Q/
- https://www.instagram.com/p/DCO5rILTesW/
- https://www.instagram.com/p/DKZgujVMBv2/
Display as a small horizontal set of thumbnail cards linking out to each post.

Add a FEATURED piano key animation near/within this section — a graphic of piano keys where a few keys visibly "play" (subtle press-down + glow) on scroll-into-view or hover, like a looping short musical phrase. Make it a genuine visual centerpiece of this section, not just a background detail — but keep it tasteful, not cartoonish.

8. CONTACT SECTION — FIX WASTED SPACE + ADD RESUME LINK
Redesign the contact tile — the current email/"open to build something" card feels empty. Make it a proper spacious tile with intentional layout (large typographic treatment of "Let's talk" or similar, email as a real interactive element, LinkedIn/GitHub icons with labels). Add a resume link with a document/download icon, labeled "Resume", linking to:
https://drive.google.com/file/d/1pEslLih8DNCKED7MHrhLlNz5DdLCnvkY/view?usp=sharing

9. SIDEBAR — REAL EXPAND/COLLAPSE, NOT PLACEHOLDER
Replace the placeholder "A" icon expand toggle with a proper expand/collapse control (chevron or similar). When expanded, all sidebar icons should smoothly animate to reveal their text labels next to them (icon + label layout), with icons and spacing re-flowing properly — not just labels appearing awkwardly. When collapsed, icons stay centered and clean. Smooth, spring-based transition on toggle.

10. LEADERSHIP SECTION — ADD MUN + FIX IEEE/INVENTE ICONS
Add two new entries:
- Under Secretary General, Design — SSN-SNUC Model United Nations (no dates/ongoing status mentioned)
Use the attached SSN-SNUC MUN logo (file: ssn_snuc_mun_logo.png) as the icon for this entry.

Update existing entries to use attached logos:
- IEEE Computer Society entry → use attached logo (file: ieee_computer_society_logo_white.png) — this version has the text already corrected to white for dark backgrounds, icon colors preserved, use as-is with no further color adjustment needed.
- INVENTE entry → use attached logo (file: invente_icon.png) — this is white-on-transparent, will render correctly on dark background as-is.

11. SELECTED WORK SECTION — ELEVATE OVERALL
Make the project tiles in this section feel more premium — refine spacing, hierarchy, and visual interest per project (subtle background treatment per tile using each project's dominant color, tasteful hover states revealing more detail, better balance between text and visual elements). This is the most important section of the site — it should feel like the strongest, most polished part.

ASSETS ATTACHED
- gigflow-logo.svg (icon-only mark)
- hdfc_icon.png (from earlier — needs backing plate treatment per point 4)
- ieee_computer_society_logo_white.png (pre-corrected, use directly)
- invente_icon.png (white-on-transparent, use directly)
- ssn_snuc_mun_logo.png (cream/white on transparent, use directly)

Keep everything else from the previous version intact unless specifically addressed above. Re-confirm the local setup instructions (folder structure, install commands, run commands) at the end, updated for any new dependencies.



