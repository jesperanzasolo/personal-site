# Design decisions: the comic-style site

The site now reads as a quiet comic page: newsprint paper, one inked splash panel around the intro, caption boxes for section labels, and speech balloons for the intro's notes. Everything below is a taste or judgment call, with the options weighed and why one won. Each is meant to be easy to overrule on its own.

Original work only. The look borrows the comic medium (panels, ink, halftone, balloons, captions, sound effects), never Marvel's logo, characters, trade dress or any specific artwork.

## 1. How far to push the comic look

**Chose: a quiet comic page.** One panel, two balloon kinds, caption boxes, halftone only where you interact.

| Option | What it would have looked like | Why not |
|---|---|---|
| Ink accents | Today's site with halftone textures and a red accent sprinkled on | Reads as a theme skin, not a comic. Nothing on the page behaves like a comic |
| **Quiet comic page** | Comic conventions applied to the parts that already exist: the intro is a splash panel, notes are balloons, labels are captions | Keeps the single column, the type, the rhythm and the white space. Every comic device has a job |
| Full comic page | Multi-panel grid, Ben-Day dots everywhere, primary-color fields, a comic font, POW bursts | Fights reading, and loses the minimalism you asked to keep |

## 2. Where the comic lives

**Chose: map each existing element to the comic convention that means the same thing.**

- **Intro → splash panel.** It is the opening shot of the page, which is what a splash panel is.
- **Notes → speech balloons.** A note is extra words about a phrase; a balloon is words attached to something by a tail.
- **Section labels → caption boxes.** Labels are narration ("Writing", "Projects"), and captions are where comics narrate.
- **Empty state → "Meanwhile" caption.** The comic's own word for "the story continues elsewhere."
- **404 → one sound effect.** A missing page going "Poof!" is the honest description, and the only place a sound effect earns its noise.
- Considered and dropped: panels around every section (too heavy, and the rows would stop reading as a list); a panel grid layout (breaks the one-column reading order); sound effects on clicks (cute once, irritating by the third link).

## 3. Speech vs thought balloons

**Chose: work notes are speech balloons; movies and soccer are thought balloons.**

- Options: all speech balloons; all caption boxes (no tails); speech plus thought.
- Why: in comics, speech is what you say out loud and thought is what is on your mind. Your work facts are things you would say in an interview; your favorite movies and team are what you think about. The difference is there for anyone who notices and harmless for anyone who doesn't.
- How: `kind="thought"` on the `term` shortcode. Default is speech.

## 4. Balloon tails

**Chose: the tail points at the exact phrase.**

- In the margin, the tail points left onto the phrase's line, and crosses the splash panel's frame on its way. Balloons breaking panel borders is a classic comic move, and here it falls out of the geometry for free.
- On phones, the note opens between the lines and the tail points up at the middle of the word that was tapped (`--tail-x`, set in `terms.js`).
- Dropped: the old dotted leader line. The tail does the same job and is the comic way to do it.

## 5. Color

**Chose: newsprint and ink, plus the three process colors comics are printed in, each with one job.**

| Color | Light | Dark | Job |
|---|---|---|---|
| Paper | `#FAF7F0` | `#0E0D0C` | Background. Warm newsprint instead of the old cool gray-white |
| Ink | `#141210` | `#F3EFE6` | Text and every inked line |
| Red | `#C8332A` | `#FF6B5C` | Interaction only: hover, focus, open notes, footnote refs. Replaces indigo |
| Yellow | `#FFEFA3` | `#3B3415` | Caption boxes and text selection |
| Blue | `#2B4BC9` | `#8FA6FF` | Code keywords |

- Considered: keeping the indigo accent (doesn't belong to print); a full CMYK palette with cyan and magenta (too loud); black and white only (loses the "printed comic" read).
- Contrast: red on paper is about 5:1, muted text about 4.6:1, ink on caption yellow about 16:1.
- Dark mode is "night printing": the paper goes dark and the ink turns to newsprint, rather than an inverted comic.

## 6. Ink weight and corners

**Chose: one pen (1.5px) for every line, square corners eased to 4px, and balloons as the only round thing.**

- Options: 1px (too timid to read as ink), 2px or heavier (starts to look like neo-brutalism, not comics), varied line weights (more authentic, more noise).
- Corners went from 12px to 4px because comic panels are cut square. The 4px ease keeps it from feeling harsh at small sizes.
- Balloons get a 22px radius so they are clearly a different object from panels.

## 7. Type

**Chose: keep Schibsted Grotesk; letter page titles and the sound effect in heavy italic (800 to 900). Sentence case everywhere.**

- Options: a comic lettering font (most comic fonts are all-caps, and a novelty face on body text hurts reading); keep everything as is (titles wouldn't feel lettered at all).
- The variable font already goes to 900 italic, so no new font files and no extra download.
- Comic lettering is traditionally all caps. Deliberately not done here: you prefer sentence case, and it reads better.
- Your name stays in the plain 600 weight. Heavy italic would turn it into a masthead, which is close to a logo, and you asked for no logo.

## 8. Halftone

**Chose: halftone dots only where a colorist would shade: the splash panel's far corner, and the hover plate on rows. Both fade out before they reach words.**

- Options: halftone page background (busy, hurts reading), halftone behind text (same), none (loses the most recognizable print texture).
- Dots are drawn in CSS (`radial-gradient`), so no images.

## 9. Interactions

Each one is small and has a reason. All respect `prefers-reduced-motion`.

- **Balloons grow out of their tails.** They scale from 0.96 at the tail's corner with the existing ease-out, so they appear to come from the phrase. Considered a bouncy spring pop (too toy-like) and a plain fade (loses the sense of origin).
- **Rows print a panel on hover.** An inked edge plus halftone gathering on the far side, arriving instantly and fading on the way out, like the old plate. Pressing sets it down 1px, like a stamp. Considered a hard offset shadow (neo-brutalist, not comic).
- **The splash panel inks itself once per visit.** One stroke from the top-left corner, then the shading prints. Once only, so it is a greeting, not a ritual. Considered: every load (tiresome), never (the page would feel static on first impression).
- **Links ink in on hover.** The underline turns red and gets a touch heavier, as if the pen pressed harder. Considered a hand-drawn wavy underline (charming, but noisy across a paragraph of links).
- **Panel cut between pages.** The next page wipes in from the left over the last, and your name holds still through it. Uses cross-document view transitions; other browsers just load the page. Considered a page-curl (skeuomorphic, and slow).
- **Selections highlight in caption yellow.** Selecting text looks like a letterer's highlighter.
- **404 sound effect pops in once.** Tilted off the grid, in a yellow burst, so it reads as lettered, not typed.

## 10. What stayed the same

- One column, the 4px rhythm, the type scale, the text edge, the note logic (margin, aside, between the lines), keyboard and Escape handling, and focus rings.
- No new dependencies, fonts, images or build steps.

## 11. How the decision log itself is kept

- **Chose: this file, in the repo.** It travels with the code it explains, shows up in the pull request diff, and future changes can update it in the same commit.
- Considered: a separate doc outside the repo (easier to read on a phone, but drifts from the code).
