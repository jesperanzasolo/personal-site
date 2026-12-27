# Design decisions: the comic-style site

The homepage is now a comic page: nine drawn panels that tell the intro as a story, with every word lettered over the art in captions and balloons. The other pages sit over a drawn city, with posts on a plain sheet of paper for reading. Everything below is a taste or judgment call, with the options weighed and why one won. Each is meant to be easy to overrule on its own.

## Round 4: a comic, not a website dressed as one

Your note on round 3: reimagine the site as a comic entirely, immersed. Round 3 was still a web page (a column of boxes) with a picture behind it. Round 4 throws the column away on the homepage and lays it out as a comic page.

**The page, panel by panel** (left to right, top to bottom):

| Panel | What's drawn | Words |
|---|---|---|
| 1. Splash | The city from street level, towers leaning in toward a halftone sun | Lettered across the sky: "Meanwhile, in production…" |
| 2. Desk at night | You from behind, at a desk, rim-lit by a monitor showing a memory graph; the city in the window, coffee steaming | The first intro paragraph, and a yellow character caption naming you (the page's h1) |
| 3. The screen, close | The memory graph filling the panel, labels, a cursor | No caption, a silent beat. "tik tik tik" lettered in the corner |
| 4. Cinema | An audience from behind, a projector beam, a top hat and fanned cards on screen (a nod to The Prestige without drawing anything from it) | The second paragraph |
| 5. Goal | A ball in flight toward a net, crowd in halftone | None until you play it |
| 6. Flashback | A fan of ranked recommendation cards, the top one starred, a rank arrow | The third paragraph. Comics mark flashbacks with a different border, so this panel's is rounded and doubled |
| 7. Newsstand | A rack of comic covers, one blank | Writing, with "Next issue: the first post" until you publish |
| 8. Workbench | Stacked crates (Rust's packages are crates), a stopwatch, a gear | Projects and open source |
| 9. Rooftop | Night, a water tower, an antenna sending a signal, a moon | Elsewhere links, and "To be continued…" |

**Interactions.** Each one comes from the drawing, not from UI:

- **Panels ink themselves as you scroll to them.** Lines draw on, then the color prints in behind them, then the captions settle. Once per panel.
- **Panels play.** With a mouse, hover; on a phone, tap. The memory graph lights up node by node, the projector flickers, the stopwatch runs and the gear turns, the antenna's signal pulses, the coffee steams. The goal panel is a real button (keyboard too): the ball flies into the net, the net bulges, and "Goal!" bursts in.
- **Balloons** for the dotted phrases now always open between the lines, inside the caption, since panels have no margin beside them.

**Options considered:**

- **Chosen: one comic page in a panel grid**, read in the order you'd read the old page. Every sentence of your intro is kept as written, just split across panels.
- **A vertical scroll comic** (one tall strip, panel after panel, like a phone comic): very immersive on a phone, but on a laptop it wastes the width and turns a one-screen intro into a long scroll.
- **A cover plus pages you turn**: the most "comic book", but it hides content behind clicks, and nobody wants to page through a personal site.
- **Drawing a recognizable you**: left out. You're shown from behind, in silhouette, which is how comics introduce a character anyway and avoids a likeness that's slightly wrong.

**Judgment calls inside it:**

- **Your name is the character caption, not a giant title.** You asked for no logo; a huge lettered name across the splash would be one. The splash gets the narration line instead.
- **Real text everywhere.** All words are HTML over the drawings, so they're selectable, searchable and read by screen readers; the drawings are marked decorative.
- **Silhouettes and the movie screen keep their values in dark mode**, so the figure stays a dark shape against a lit window, and the screen stays bright in a dark room.
- **The rest of the site** (Writing list, posts, 404) sits over the round 3 city, with each post on one straight sheet of paper so long reading stays calm.
- **Reduced motion:** every panel shows fully inked, and nothing animates or flies.

The drawings come from `bin/draw-comic` (about 45 KB of inline SVG for all nine panels). Rounds 2 and 3 are earlier commits on this branch.

## Round 3: the whole page is the scene

Your note on round 2: make the whole page a drawn comic scene. What changed:

- **The drawing moved from a panel at the top to behind the whole homepage.** The city stays put and fills the window from the bottom up: towers lean in from both sides, a far skyline sits low between them, and the sun (a moon at night) hangs at the top. The middle stays open sky, because that is where the words go. Made by `bin/draw-scene` into `templates/partials/scene.html`, about 12 KB.
- **The words sit in caption boxes over it.** Name and role in a small title caption, each intro paragraph in its own narration box, and Writing, Projects and Elsewhere each in a box. Paper fill, hand-inked edges, each set a hair off true so they read as placed by hand. The text inside stays straight and on the column's edge.
- **"Meanwhile, in production…"** is now a yellow caption pinned over the corner of the first narration box.
- **Balloons open over the art**, in the margin beside the boxes, so a note now visibly speaks from inside the scene.
- **Where the scene appears:** the homepage, the Writing list and the 404. Posts stay plain newsprint, because long reading in caption boxes over a drawing is tiring.
- **The name glides** from the homepage's title caption into the masthead when you open a post, instead of jumping.

Options considered:

- **Chosen: one fixed scene, words in captions.** Every screen of the homepage is a comic panel, and the drawing never competes with a sentence because every sentence sits on paper.
- **A tall scene that scrolls with the page** (sky at the top, street at the bottom): a nice descent, but the art behind any given paragraph would change as you scroll, and the drawing would have to be several screens tall.
- **A grid of drawn panels, one per section**: the most like a printed page, but it needs a different drawing for every section, and the reading order gets harder on phones.
- **Words directly on the art with no boxes**: the cleanest look, but unreadable wherever a tower crosses a line of text.

Dropped from round 2: the mouse parallax. Moving a full-window drawing with a wobble filter is heavy for the browser, and with the whole page as the scene it would move behind every line you read. The sun still rises once per visit.

The round 2 version (drawn panel at the top, quiet page below) is the previous commit on this branch if you want to go back.

## Round 2: less boxy, more comic art

Your note on round 1: the direction and the dots were right, but it felt like boxy comic UI rather than comic art. What changed:

| Round 1 | Round 2 | Why |
|---|---|---|
| An inked box around the intro (the "splash panel") | A drawn establishing shot above the intro: a city from street level, towers leaning in toward a halftone sun (round 3 moved it behind the whole page) | A box only says "panel". A drawing says "comic". It's the one picture on the page, the way a splash page opens a comic |
| Ruled 1.5px lines | Hand-inked lines: an SVG wobble filter on the drawing, the balloons and the caption box | Nothing in comic art is ruled; a slight waver is what makes a line read as drawn |
| Balloons: rounded rectangles with a square tail | Balloons are drawn: an irregular rounded oval traced around the words, with one curved tail that ends on the phrase (or two puffs for a thought) | The rectangle was the boxiest thing on the page |
| Section labels in bordered yellow boxes | Labels lettered in heavy italic over a ragged swipe of yellow brush | Same caption color, no box |
| Row hover: an inked border plus halftone | Halftone only | The border made every row a box |
| Pulled quotes in a bordered balloon | Lettered: heavy italic, no box | Same reason |
| "Meanwhile" caption box on the empty Writing list | "Next issue:" lettered over the brush | "Meanwhile" moved to the establishing shot's caption, where it reads best |

Options considered for the art itself, in order of how far they go:

- **Texture only** (wobble and brush on the round 1 layout): cheapest, but still a layout with comic texture, not a picture.
- **Chosen: one drawn establishing shot** plus hand-inked UI. One picture carries the "art" read, and the rest of the page stays quiet so reading isn't harmed.
- **Illustrated page** (drawn figures, several panels, art behind text): the most "comic", but it fights reading, and a drawn character of you would be hard to get right in code and easy to get wrong.

The drawing is original: a generic city, not any real skyline, no characters. It's code, not an image (now `bin/draw-scene`), so the colors follow light and dark mode and you can change the buildings or the sun by editing the script.

Original work only. The look borrows the comic medium (panels, ink, halftone, balloons, captions, sound effects), never Marvel's logo, characters, trade dress or any specific artwork.

## 1. How far to push the comic look

**Chose: a quiet comic page.** One drawn panel, two balloon kinds, lettered captions, halftone only in the drawing and where you interact. (Round 1 used an inked box as the panel; see Round 2.)

| Option | What it would have looked like | Why not |
|---|---|---|
| Ink accents | Today's site with halftone textures and a red accent sprinkled on | Reads as a theme skin, not a comic. Nothing on the page behaves like a comic |
| **Quiet comic page** | Comic conventions applied to the parts that already exist: the intro is a splash panel, notes are balloons, labels are captions | Keeps the single column, the type, the rhythm and the white space. Every comic device has a job |
| Full comic page | Multi-panel grid, Ben-Day dots everywhere, primary-color fields, a comic font, POW bursts | Fights reading, and loses the minimalism you asked to keep |

## 2. Where the comic lives

**Chose: map each existing element to the comic convention that means the same thing.**

- **The page → the scene.** Comics open with a wide shot of where we are, captioned. Here it's a city at street level behind the whole homepage, with "Meanwhile, in production…" setting up the intro's first line about the work.
- **Paragraphs and sections → caption boxes.** Round 3: every block of words sits on paper over the drawing, the way narration does on a comic page.
- **Notes → speech balloons.** A note is extra words about a phrase; a balloon is words attached to something by a tail.
- **Section labels → lettered captions.** Labels are narration ("Writing", "Projects"), and captions are where comics narrate. Round 2 drops the box and keeps the yellow, as a brush swipe.
- **Empty state → "Next issue:".** The comic's own promise of what comes next.
- **404 → one sound effect.** A missing page going "Poof!" is the honest description, and the only place a sound effect earns its noise.
- Considered and dropped: panels around every section (too heavy, and the rows would stop reading as a list); a panel grid layout (breaks the one-column reading order); sound effects on clicks (cute once, irritating by the third link).

## 3. Speech vs thought balloons

**Chose: work notes are speech balloons; movies and soccer are thought balloons.**

- Options: all speech balloons; all caption boxes (no tails); speech plus thought.
- Why: in comics, speech is what you say out loud and thought is what is on your mind. Your work facts are things you would say in an interview; your favorite movies and team are what you think about. The difference is there for anyone who notices and harmless for anyone who doesn't.
- How: `kind="thought"` on the `term` shortcode. Default is speech.

## 4. Balloon shape and tails

**Chose: drawn balloons whose curved tail ends at the exact phrase.**

- The outline is a superellipse (a rounded oval, a little squarer than an ellipse so a block of words fits) with a small irregularity, traced by `terms.js` around the words and inked with the wobble filter. Considered: a CSS rounded rectangle (round 1, too boxy), a true ellipse (wastes room at the corners and forces short lines), an SVG image (can't fit text of any length).
- Speech tails are one continuous outline running out to the tip and back, bent slightly so they curl. Thought balloons trail two puffs instead.
- In the margin, the tail curls left onto the phrase's line. On phones, the note opens between the lines and the tail points up at the middle of the word that was tapped.
- Arriving, the balloon grows out of its tail's tip.
- Dropped: the old dotted leader line. The tail does the same job and is the comic way to do it.

## 5. Color

**Chose: newsprint and ink, plus the three process colors comics are printed in, each with one job.**

| Color | Light | Dark | Job |
|---|---|---|---|
| Paper | `#FAF7F0` | `#0E0D0C` | Background. Warm newsprint instead of the old cool gray-white |
| Ink | `#141210` | `#F3EFE6` | Text and every inked line |
| Red | `#C8332A` | `#FF6B5C` | Interaction only: hover, focus, open notes, footnote refs. Replaces indigo |
| Yellow | `#FFEFA3` | `#3B3415` | Captions and text selection; a brighter `#FFEA94` / `#FFE08A` for the sun (a moon at night) and lit windows |
| Blue | `#2B4BC9` | `#8FA6FF` | Code keywords |

- Considered: keeping the indigo accent (doesn't belong to print); a full CMYK palette with cyan and magenta (too loud); black and white only (loses the "printed comic" read).
- Contrast: red on paper is about 5:1, muted text about 4.6:1, ink on caption yellow about 16:1.
- Dark mode is "night printing": the paper goes dark and the ink turns to newsprint, rather than an inverted comic.

## 6. Ink

**Chose: one pen (about 1.5px), with a hand wobble on every drawn line.**

- Weight options: 1px (too timid to read as ink), 2px or heavier (starts to look like neo-brutalism, not comics), varied weights (more authentic, more noise). In the drawing, outlines are heavier than window lines, the way an inker separates form from detail.
- The wobble is one SVG displacement filter (`#ink` in `base.html`, `#shot-ink` in the drawing). Considered: hand-drawn path data for every shape (truer, but every change would need redrawing), no wobble (round 1, read as ruled UI). It's kept small so text-adjacent lines stay crisp.
- Remaining surfaces (code blocks, images) keep square corners eased to 4px, because comic panels are cut square.

## 7. Type

**Chose: keep Schibsted Grotesk; letter page titles and the sound effect in heavy italic (800 to 900). Sentence case everywhere.**

- Options: a comic lettering font (most comic fonts are all-caps, and a novelty face on body text hurts reading); keep everything as is (titles wouldn't feel lettered at all).
- The variable font already goes to 900 italic, so no new font files and no extra download.
- Comic lettering is traditionally all caps. Deliberately not done here: you prefer sentence case, and it reads better.
- Your name stays in the plain 600 weight. Heavy italic would turn it into a masthead, which is close to a logo, and you asked for no logo.

## 8. Halftone

**Chose: halftone in the drawing (the sun's glow and the towers' shadow sides) and on the row hover plate, where it fades out before it reaches words.**

- Options: halftone page background (busy, hurts reading), halftone behind text (same), none (loses the most recognizable print texture).
- Dots are drawn in CSS (`radial-gradient`), so no images.

## 9. Interactions

Each one is small and has a reason. All respect `prefers-reduced-motion`.

- **Balloons grow out of their tails.** They scale from 0.96 at the tail's corner with the existing ease-out, so they appear to come from the phrase. Considered a bouncy spring pop (too toy-like) and a plain fade (loses the sense of origin).
- **The city had depth (round 2 only).** With a mouse over the drawing, near towers shifted more than far ones. Dropped in round 3, when the drawing became the whole page (see Round 3).
- **The sun rises once per visit.** On the first homepage view of a visit, the sun clears the rooftops and the speed lines print in after it. Once only, so it's a greeting, not a ritual. Round 1 inked the box's outline instead.
- **Rows print halftone on hover.** Dots gather on the far side of the row, arriving instantly and fading on the way out, like the old plate. Pressing sets the row down 1px, like a stamp. Round 1 also drew a border; dropped as boxy.
- **Links ink in on hover.** The underline turns red and gets a touch heavier, as if the pen pressed harder. Considered a hand-drawn wavy underline (charming, but noisy across a paragraph of links).
- **Panel cut between pages.** The next page wipes in from the left over the last, and your name holds still through it. Uses cross-document view transitions; other browsers just load the page. Considered a page-curl (skeuomorphic, and slow).
- **Selections highlight in caption yellow.** Selecting text looks like a letterer's highlighter.
- **404 sound effect pops in once.** Tilted off the grid, in a yellow burst, so it reads as lettered, not typed.

## 10. What stayed the same

- One column, the 4px rhythm, the type scale, the text edge, the note logic (margin, aside, between the lines), keyboard and Escape handling, and focus rings.
- No new dependencies, fonts, image files or build steps. The drawing is inline SVG (about 12 KB) made once by a script you run by hand.

## 11. How the decision log itself is kept

- **Chose: this file, in the repo.** It travels with the code it explains, shows up in the pull request diff, and future changes can update it in the same commit.
- Considered: a separate doc outside the repo (easier to read on a phone, but drifts from the code).
