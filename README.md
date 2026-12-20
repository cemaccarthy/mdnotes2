# mdnotes

**New in v5.7:** **505 icons, and an Icons tab.** There are now 505 icons to type as `[!name]` (up from 200), in 26 groups — including science (`[!flask]`, `[!flask-round]`, `[!beaker]`, `[!test-tube]`, `[!pipette]`, `[!microscope]`, `[!atom]`, `[!dna]`, `[!telescope]`, `[!orbit]`), medicine (`[!pill]` capsule, `[!tablet]`, `[!pill-bottle]`, `[!syringe]`, `[!bandage]`) and faces (`[!smile]`, `[!happy]`, `[!laugh]`, `[!meh]`, `[!neutral]`, `[!frown]`, `[!sad]`, `[!angry]`, `[!annoyed]`). A new **Icons** tab, next to Write and Read in the top bar, shows every icon in its group with its name. Type in its search box to find one, and tap an icon to put it in the open note where the cursor was.

**New in v5.6:** **Icons.** Write `[!name]` anywhere in your text — `[!warning] Check the date`, `[!idea]`, `[!calendar]`, `[!check]` — and Read view and exported PDFs show a small line icon in its place, in the same colour as the text around it (so it turns red inside a red highlight, takes the heading colour in a heading, and is drawn a little heavier in **bold**). In PDFs the icons are vector drawings, sharp at any zoom. There are 200 to choose from; the full list, with pictures, is under **ⓘ**, and in [Icons](#icons) below. Write `\[!name]` to keep the characters as typed. An unknown name stays as plain text.

**New in v5.5:** **Greek, Cyrillic, maths and other characters in PDFs.** Letters and symbols outside Western European Latin — Δ, π, Ж, ā, ő, ≤, ∑, √, ✓ and the like — used to go missing (or turn into stand-ins like `<=`) in exported PDFs. They now appear just as Read view shows them. They come from the chosen font's own Greek / Cyrillic / Latin Extended / Vietnamese files where it has them, otherwise from a matching Noto font (Noto Sans Math and Symbols for maths and symbols). The text stays selectable and searchable. Like the other PDF fonts, these download the first time a note needs them and then work offline.

**New in v5.4:** **More space after code blocks in PDFs.** Text that follows a code block no longer sits right up against it: the gap below a code block is now your paragraph spacing (Settings → PDF → Space between paragraphs) plus a little extra, and the live preview shows it.

**New in v5.3:** **Photo sizes in PDFs.** Settings → PDF now has its own **Photos & images** section: **Width** (a share of the text width), **Height limit** (a share of the page height, so tall phone photos don't take a whole page) and **Enlarge small images to that width**. The live preview shows a sample photo at the chosen size. Also fixed: a paragraph with both text and a photo no longer loses its text in the PDF.

**New in v5.2:** **Typst overlays no longer get cut off in PDFs.** Anything a Typst block draws outside its own page (for example text placed over a music score with `place()` or `dx`/`dy`) is now kept in PDFs, just as Read view shows it, and the block's box in Read view grows to fit it.

**New in v5.1:** **Syntax colours in Read view and PDFs.** Code blocks are now coloured in Read view and in exported PDFs, the same way Write mode colours them (keywords, strings, comments, numbers, functions — and Typst, nomnoml and D2 blocks too). Blocks with no language, or marked `text`, stay plain. For PDFs, choose the palette in Settings → PDF → Code → **Syntax colours**: *Print colours* (the default, made for white paper), *The app theme's colours* (best with a light theme), or *Off* for one colour.

**New in v5.0:** **Typst 0.15.** Typst blocks are now typeset by Typst 0.15.1 (typst.ts 0.8.0-rc4), with the matching Typst fonts. The new engine downloads once the first time a note uses Typst after updating.

**New in v4.9:** **Typst blocks.** Write a code block that starts with ` ```typst ` (or ` ```typ `) and Read view and PDFs show it typeset by [Typst](https://typst.app): maths, tables, styled text and **syntax trees**. For a tree, import the `syntree` package from Typst Universe:

````
```typst
#import "@preview/syntree:0.3.1": syntree
#syntree("[S [NP This] [VP [V is] [^NP a wug]]]")
```
````

Each block fits its own content and is drawn in the theme's text colour (in PDFs, the PDF's text colour). Typst code is coloured in Write mode, and mistakes are shown with their line number. The Typst engine (about 30 MB) and its fonts download the first time a note uses Typst and are then kept by the browser, so blocks work offline afterwards. Packages are fetched from packages.typst.org when a block imports one, so they need a connection. Sizes: **Typst blocks** in Settings → Editor → Reading and in Settings → PDF → Images & diagrams, plus each block's own **size** button.

**v4.8:** **a much fuller Settings → PDF.** A **live preview** sits at the top of the tab and stays in view while you scroll, showing your fonts, sizes, colours and layout as you change them. The colour themes are gone; instead every style has its own colour: text, headings, **bold**, *italic*, underline and strikethrough (each sets the text and its line), links, bullets, code, quotes, tables and the footer. Most start on **auto**, which follows the text colour, and the **auto** button puts one back. **Highlighter shades are picked one colour at a time** (yellow, red, orange, green, blue and purple), and highlights can fill the line, sit in the lower half like a marker, or be a thick underline. New options: 11 page sizes (US Letter, US Legal, Tabloid, Executive, Statement, A3–A6, B5, square) and landscape; margins in millimetres; custom paper colour; body size, line spacing, space between paragraphs, first-line indent and left/justified/centred/right text; heading size, weight, UPPERCASE, alignment and spacing, with lines under H1 and/or H2 in five styles; code size, outlined style, line numbers and the language label; quote style and italic quotes; nine bullet styles and list indent; table lines (all, rows, outside, none), header shading and striped rows; page-number wording and position. **Reset** returns everything to the standard look, and older theme choices carry over as colours. **61 more PDF fonts**: 32 sans serif (including Quicksand, Comfortaa, Poppins, Montserrat, Lexend, Manrope, Outfit, Raleway, Rubik, Figtree and Work Sans) and 29 serif (including Playfair Display, Fraunces, Literata, Newsreader, Libre Bodoni, Libre Caslon, Spectral and Vollkorn), sorted A–Z in each group. Hiragino Sans belongs to Apple and its files can't be put in a PDF, so **M PLUS 1p** and **Zen Kaku Gothic New**, two open fonts drawn in the same style, are offered in its place.

**v4.7:** **every editor font is now a PDF font.** Settings → PDF → Body, Heading and Code font now list all 24 open-source monospace fonts from the editor's font list: Anonymous Pro, Azeret Mono, Chivo Mono, Courier Prime, Cutive Mono, DM Mono, Fira Code, Fragment Mono, Geist Mono, IBM Plex Mono, Inconsolata, JetBrains Mono, Martian Mono, Noto Sans Mono, Overpass Mono, PT Mono, Red Hat Mono, Roboto Mono, Share Tech Mono, Source Code Pro, Space Mono, Spline Sans Mono, Ubuntu Mono, Victor Mono and VT323. Each menu also has **Same as editor**, which uses whatever font the editor is set to. A few editor fonts are built into Apple and Microsoft systems: SF Mono, Menlo, Monaco, Consolas, Lucida Console and the system default. Their files can't go into a PDF, so the closest open font stands in (for example Geist Mono for SF Mono, and Inconsolata for Consolas), and the app tells you when it does this.

**v4.6:** a **show all mistakes** switch: the **AB** button in the top bar, or **⌘⇧;**. When it's on, every misspelt word in the note keeps a wavy underline, and you can tap any of them (or press ⌘; near one) for suggestions. Your choice is saved in the repository. **Arrows now appear in PDFs too**: →, ← and ↔ are drawn as lines in the text's own colour and weight, so they look the same in every PDF viewer.

**v4.5:** **arrows**: type `->`, `<-` or `<->` and it shows as an arrow (→ ← ↔), drawn in place in Write mode and as a real arrow character in Read view. Put a backslash in front (`\->`, `\<-`) to keep the characters as typed; Read view then hides the backslash. Code is left alone. **Spell check is quieter now**: a misspelt word blinks only while you've just finished it (a space after it, nothing typed since). Once you type on and leave it, it isn't marked again. Tap the blinking word or press **⌘;** to fix it.

**v4.4:** **spell check** in English (UK), English (Canada), English (USA) and Italiano — pick one in Settings → Editor → Spelling. A misspelt word blinks, in the theme's own colour, once you type a space after it; it stops when you type on, and blinks again if you delete back to the space. Other misspelt words keep a wavy underline. Tap a marked word, or press **⌘;** (Ctrl+; on a PC keyboard), for a menu of suggestions, **Ignore in this note** and **Add to dictionary**; ↑ ↓ and Return work in it too. Everything is kept in your notes repository, not on the device: the language and each note's ignored words in `.mdnotes.json`, your added words in `.mdnotes/dictionary.txt` (one per line, editable on GitHub), and the dictionaries themselves in `.mdnotes/dictionaries/` — fetched once from the open-source Hunspell dictionaries the first time a language is used.

**v4.3:** **pairs nest** — inside `(|)`, `**|**`, `==|==` or `<|>` the next bracket, quote or marker closes itself too (`**_|_**`, `==**|**==`, `("|")`). **Two backticks each side** (``` ``code`` ```) show as inline code with one pair of backticks inside it. Text with **two styles** (bold and italic, struck and highlighted, …) now shows both in the editor, and in the preview bold can hold italic and link text can be styled.

**v4.2:** **ten new themes**: five dark — **Deep Sea** (teal on blue-black), **Ember** (warm orange on charcoal), **Pine** (green on forest night), **Plum** (orchid on wine) and **Slate** (coral on cool grey) — and five light — **Peach**, **Sage**, **Glacier**, **Citrus** and **Stone**. Pick them in Settings → Look.

A Markdown notes app for iPad, styled like a terminal. It's a single `index.html` file that you can add to your home screen.

Since **v2.8**, your notes live in **a GitHub repository you own**. Every folder in the repository is a folder in the app, and every `.md` file is a note. The app keeps a working copy so it opens quickly and works offline. Changes are committed back to GitHub automatically.

---

## Setting up

### 1. Create a repository for your notes
On github.com, create a new **private** repository, for example `my-notes`. It can be empty, or it can already contain Markdown files and folders.

> Use a separate private repository for your notes. The repository that hosts the app on GitHub Pages is public.

### 2. Create an access key
1. Go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens**, then select **Generate new token**.
2. Under **Repository access**, choose **Only select repositories** and pick your notes repository.
3. Under **Permissions → Repository permissions**, set **Contents** to **Read and write**. Nothing else is needed.
4. Generate the key and copy it. It starts with `github_pat_`.

### 3. Link it in the app
1. Open mdnotes and tap **link github repository**. This opens **Settings → GitHub**.
2. Paste the **access key**, then enter the **repository** as `owner/name`. Suggestions appear once the key is pasted.
3. Optional: **Branch** sets which branch to use. Leave it empty for the default branch.
4. Optional: **Folder in repository** sets which folder acts as the master folder. Leave it empty to use the whole repository.
5. Tap **Link repository**.

If the repository is empty, the app offers to add the **guide notes**. You can also add them later from Settings → GitHub.

### More than one repository
- Up to **three** repositories can be linked at once, for example *work*, *personal* and *school*.
- When you add one (the launch screen's **add another repository**, or Settings → GitHub), give it a **name**. It starts as the repository's name. Change it then, or later with **Rename** in Settings → GitHub. You can also reach Rename from **rename or remove repositories** on the launch screen.
- Leave the access key empty when adding another, and the saved key is used. One fine-grained key can cover several repositories.
- **Switching** (Settings → GitHub → **Open**) saves the repository you're leaving first. Each repository keeps its own offline copy and remembered places. The open repository's name is shown at the start of the folder path in the sidebar.
- **Remove** forgets a repository on this device. Its notes stay on GitHub.

### Starting the app
- **No repository yet:** a single **link github repository** button.
- **One repository:** **connect to *name***, and below it, in a quieter style, **add another repository**.
- **Two or three:** "Which repository?", with a **connect to *name*** button for each. **Add another repository** appears while there are fewer than three.
- **A fresh launch**, after the app has been fully closed, shows the launch screen above. Your repositories and key are remembered.
- **Switching back** to the app while it's still running goes straight to your notes.

---

## How notes map to the repository

| In the app | In the repository |
|---|---|
| A folder or subfolder | A folder. An empty one gets a hidden `.gitkeep` file, because Git can't store empty folders. |
| A note | A `.md` file. New notes ask for a file name first. |
| Rename a note (⋯ → *Rename file…*) | The file is renamed. |
| Move a note | The file moves to the other folder. |
| Delete a note or folder | The file is removed. It can still be recovered from the repository's history. |
| An image you add | A file in `assets/`, linked as `![alt](/assets/…)`, so it also shows on github.com. |
| Pins, manual order, created/edited dates | `.mdnotes.json` at the top of the master folder. |
| Spelling language, words ignored in each note | `.mdnotes.json` too (under `spelling`). |
| Words added to the dictionary | `.mdnotes/dictionary.txt`, one word per line. You can edit it on GitHub. |
| The spelling dictionaries | `.mdnotes/dictionaries/` (for example `en-GB.aff` and `en-GB.dic`). They're added the first time you use a language. |

Other files in the repository, such as PDFs or a `README.txt`, are left untouched and aren't shown. Folders whose names start with `.`, and the `assets/` folder, are hidden from the sidebar.

---

## Saving and syncing

- **Automatic (default):** changes are committed a few seconds after you stop typing, or when you leave the app. Several changes made close together become a single commit.
  - **Settings → GitHub → After a pause of** sets the delay, from 2 to 30 seconds.
- **Manual:** turn off **Save to GitHub automatically**. Changes then wait until you press **⌘S** or tap **Save to GitHub now**. The status bar shows how many are unsaved.
- **Pulling changes:** edits made elsewhere (github.com, a computer or another device) are picked up when the app opens, when you return to it, every two minutes while it's open, and whenever you save.
- **Offline:** keep writing. The status bar shows `offline · N waiting`, and the changes upload once you're back online.
- **Conflicts:** if the same note was changed in the app and elsewhere before syncing, both versions are kept. The repository's version keeps the original name, and yours is saved alongside it as `Name (conflict).md`.

The status bar at the bottom always shows the state: `saved to GitHub 14:32`, `waiting to save…`, `saving to GitHub…`, `N unsaved · ⌘S`, `offline · N waiting` or `GitHub error`. Hover over or tap the status to see the error message.

---

## Notes from earlier versions

Before v2.8, notes were stored inside the app on the device. These are no longer shown. If any are still on the device, **Settings → GitHub → Notes from earlier versions** offers three options:

- **Upload them to the repository:** each note is saved as a file, its folders are recreated, and its images go into `assets/`.
- **Download a backup (.json):** saves a copy of them as a file.
- **Delete them from this device:** removes them permanently.

After an upload or a delete, the old copies are removed from the device.

---

## Privacy and security
- The access key is stored only on your device, in the app's local storage. It can only reach the one repository you chose, and you can revoke it on GitHub at any time.
- The app talks directly to `api.github.com`. There's no server in between. The one exception is the first time you use a spelling language: its dictionary is downloaded from `raw.githubusercontent.com` (the open-source [wooorm/dictionaries](https://github.com/wooorm/dictionaries)), then stored in your repository. No note text is sent anywhere for spell checking.
- **Removing** a repository (Settings → GitHub → **Remove**) forgets it and removes its working copy from the device. Your notes stay safe in the repository.

## Limits
- GitHub allows about 5,000 requests an hour for a personal key. Normal writing uses a tiny fraction of that.
- Very large repositories (tens of thousands of files) may not load completely.
- Syncing needs an internet connection. Reading and writing don't.

---

## Writing

See the **Markdown field guide** note, which you can add from Settings → GitHub. Highlights:

- `**bold**`, `*italic*`, `~underline~`, `~~strikethrough~~`, `` `code` ``
- `->` → , `<-` ← and `<->` ↔ show as arrows (in Write mode they're drawn over the characters). `\->` and `\<-` stay as typed, and Read view hides the backslash. PDFs draw them as arrows too.
- `[!name]` shows an icon, in the colour of the text around it, in Read view and in PDFs — e.g. `[!warning]` for a warning triangle. The **Icons** tab next to Write and Read shows them all; see also [Icons](#icons).
- `x<sup>2</sup>` for superscript and `H<sub>2</sub>O` for subscript, as in HTML. They're coloured in Write mode, and raised or lowered in Read view and in PDFs.
- `==highlight==` in yellow, or `==<red>…==`, `<orange>`, `<green>`, `<blue>`, `<purple>`. The colours follow the current theme.
- Quotes (`> …`) export to PDF as a shaded block with a bar down the left, like in Read view, even across page breaks (Settings → PDF → Quotes offers a bar only, an outline or plain indenting).
- ` ```nomnoml ` and ` ```d2 ` blocks are drawn as diagrams in Read view and in PDFs, in the current theme's colours.
  - D2 ([d2lang.com](https://d2lang.com)) is loaded the first time a note uses it (about 8 MB from jsDelivr), so that first time needs an internet connection.
  - D2 mistakes show under the block, with the line number inside the block.
  - Each kind has its own size: **nomnoml diagrams** and **D2 diagrams** sliders in Settings → Editor → Reading (on screen) and in Settings → PDF → Images & diagrams (in exported PDFs), so all four can be set independently.
  - In Read view, each diagram has a **size** button in its header. It sets that one diagram's size, is remembered for the note (saved with the note's pins and order in `.mdnotes.json`, so it follows you to other devices), and doesn't affect PDFs. **Use the default** returns it to the Settings size.
- In Write mode, every line of a code block, from its opening ` ``` ` to its closing one, is tinted with the theme's code colour, and nomnoml and D2 code are highlighted.
- Brackets, quotes and Markdown markers close themselves, and ` ``` ` creates a code block for you.
- In a list, Return starts the next item, and **Tab** indents the whole item (its bullet, number or checkbox moves with it). **Shift-Tab** brings it back out. A numbered item restarts at 1 when it's indented under a new parent, and carries on the outer count when brought back out.
- **Bullet shapes:** write `-<shape>` instead of `-` to choose the bullet, e.g. `-<star> a bullet point`. Shapes: `disc`, `circle`, `square`, `diamond`, `star`, `sparkle`, `heart`, `triangle`, `arrow`, `chevron`, `check`, `cross`, `dash`, `plus`. They're drawn in the theme's accent colour, on screen and in PDFs. A plain `-` keeps the usual bullet, an unknown name falls back to it, and Return continues with the same shape. **Export as standard .md** turns them back into plain `-` bullets.
- Return on a list item you haven't written anything in removes its bullet and ends the list.
- **Spell check** (Settings → Editor → Spelling: English UK, Canada or USA, or Italiano). When you finish a misspelt word with a space, it blinks in the theme's colour. It stops as soon as you type something else, and blinks again if you delete back to the space. Once you've moved on it isn't marked again, unless you turn on **show all mistakes** (the **AB** button in the top bar, or `⌘⇧;`). That underlines every misspelt word and makes each one tappable; the setting is saved in the repository. Tap the blinking word, or press `⌘;`, for suggestions, **Ignore in this note** (stays ignored in that note, however often you retype it) and **Add to dictionary** (for every note). Use ↑ ↓ and Return, or tap. Code, links, URLs and words with digits aren't checked. *Automatic* follows the device's language until you pick one; after that the choice is stored in the repository.
- **ⓘ** (top bar) has a one-screen guide to all the syntax mdnotes understands.
- Checklists can mix with plain bullets. A checkbox shows as soon as you type `- [ ]`, even before its text, and a `[ ] task` line counts as a checkbox even without its own `- `. **Export as standard .md** adds the `- ` so other apps see it too.
- **Export as standard .md** (⋯ menu) removes the syntax only mdnotes understands, so the file reads cleanly in other apps.
- **PDF fonts** (Settings → PDF): Helvetica, Times and Courier are built in and work offline. The other 100 or so fonts are open-source sans, serif and monospace families, including every web font the editor offers. For Hiragino Sans, which can't be embedded, choose M PLUS 1p or Zen Kaku Gothic New. Each is downloaded from Fontsource on jsDelivr the first time a PDF uses it, embedded in the PDF, and then kept in the browser's cache. **Same as editor** uses the editor's font, or the closest open font if the editor font is a system one. Fonts without a bold or italic style (VT323, PT Mono, Share Tech Mono, Cutive Mono, Quicksand, Comfortaa and a few others) use their regular style for bold or italic text.
- **PDF look** (Settings → PDF): the preview at the top shows each change as you make it. Every option is saved with your other settings.

## Icons

Write `[!name]` (upper or lower case) for an icon. There are 505, and the **Icons** tab (next to Write and Read in the top bar) shows each one with its name, in groups, with a search box; tap an icon to put it in the open note. In Write mode a name mdnotes knows is coloured in the theme's accent colour, so a typo stands out. Icons inside `` `code` `` and code blocks stay as typed, and `\[!name]` keeps the characters too. **Export as standard .md** leaves `[!name]` as it is.

- **Status & alerts:** `warning` · `info` · `alert` · `danger` · `question` · `help` · `check` · `check-circle` · `check-double` · `cross` · `x-circle` · `ban` · `shield` · `shield-check` · `shield-alert` · `lock` · `unlock` · `key` · `bell` · `bell-off` · `bell-ring` · `flag` · `bug` · `idea` · `construction` · `siren` · `radiation` · `biohazard` · `skull` · `circle-dot` · `loader` · `badge-check`
- **Faces & feelings:** `smile` · `happy` · `laugh` · `grin` · `meh` · `neutral` · `blank` · `frown` · `sad` · `angry` · `annoyed` · `ghost` · `bot` · `drama` · `heart-crack` · `party`
- **Tasks & planning:** `todo` · `done` · `checklist` · `list` · `numbered` · `pin` · `bookmark` · `tag` · `target` · `goal` · `trophy` · `medal` · `award` · `star` · `star-half` · `sparkles` · `heart` · `thumbs-up` · `thumbs-down` · `fire` · `zap` · `rocket` · `crown` · `gem` · `milestone` · `kanban` · `inbox`
- **Time & calendar:** `calendar` · `calendar-check` · `event` · `calendar-plus` · `calendar-x` · `clock` · `alarm` · `timer` · `stopwatch` · `hourglass` · `history` · `watch` · `sunrise` · `sunset`
- **Files & documents:** `file` · `doc` · `file-plus` · `file-check` · `file-x` · `file-code` · `file-image` · `file-audio` · `file-video` · `file-sheet` · `file-zip` · `files` · `folder` · `folder-open` · `folder-plus` · `archive` · `clipboard` · `clipboard-check` · `note` · `notepad` · `copy` · `attach` · `link` · `unlink` · `external` · `download` · `upload` · `save` · `print` · `trash`
- **Editing & text:** `edit` · `pen` · `highlighter` · `eraser` · `scissors` · `search` · `zoom-in` · `zoom-out` · `filter` · `bold` · `italic` · `underline` · `strikethrough` · `heading` · `type` · `quote` · `pilcrow` · `align-left` · `align-center` · `indent` · `spell` · `languages`
- **Interface & layout:** `settings` · `sliders` · `wrench` · `hammer` · `layers` · `layout` · `grid` · `table` · `columns` · `rows` · `sidebar` · `menu` · `more` · `more-vertical` · `toggle` · `eye` · `eye-off` · `maximize` · `minimize` · `expand` · `shrink` · `pointer`
- **Communication:** `mail` · `mail-open` · `send` · `message` · `chat` · `speech` · `phone` · `phone-call` · `video` · `mic` · `mic-off` · `camera` · `image` · `images` · `megaphone` · `at` · `share` · `rss` · `wifi` · `wifi-off` · `bluetooth` · `signal` · `radio` · `globe` · `contact`
- **People & hands:** `user` · `users` · `user-plus` · `user-check` · `user-x` · `team` · `baby` · `person-standing` · `accessibility` · `hand` · `wave` · `handshake` · `hand-heart` · `fist` · `pointing` · `ear` · `footprints`
- **Health & medicine:** `pill` · `tablet` · `pill-bottle` · `syringe` · `stethoscope` · `heart-pulse` · `activity` · `thermometer` · `bandage` · `cross-medical` · `hospital` · `ambulance` · `bone` · `brain` · `virus` · `dumbbell` · `bed` · `glasses` · `scan-heart`
- **Science: lab & chemistry:** `flask` · `flask-round` · `beaker` · `test-tube` · `test-tubes` · `pipette` · `microscope` · `atom` · `dna` · `magnet` · `scale` · `weight` · `thermo-sun` · `thermo-snow` · `gauge`
- **Science: space & physics:** `telescope` · `orbit` · `satellite` · `satellite-dish` · `earth` · `moon-star` · `sparkle` · `radar` · `waves` · `vibrate`
- **Maths & shapes:** `plus` · `minus` · `plus-circle` · `minus-circle` · `equal` · `not-equal` · `divide` · `percent` · `infinity` · `hash` · `sigma` · `pi` · `omega` · `radical` · `function` · `variable` · `calculator` · `ruler` · `compass-drawing` · `triangle` · `circle` · `hexagon` · `pentagon` · `octagon` · `diamond` · `asterisk`
- **Education & study:** `book` · `book-open` · `books` · `notebook` · `graduation` · `school` · `backpack` · `pencil-ruler` · `presentation` · `brain-circuit` · `puzzle` · `lightbulb-off`
- **Tech & devices:** `laptop` · `monitor` · `mobile` · `ipad` · `keyboard` · `mouse` · `headphones` · `speaker` · `tv` · `battery` · `battery-low` · `battery-charging` · `plug` · `power` · `cpu` · `hard-drive` · `usb` · `cloud` · `cloud-upload` · `cloud-download` · `qr` · `scan`
- **Code & data:** `code` · `terminal` · `braces` · `brackets` · `database` · `server` · `git` · `git-commit` · `git-merge` · `git-pull` · `binary` · `regex` · `bug-off` · `workflow` · `network`
- **Money & shopping:** `cart` · `bag` · `basket` · `card` · `wallet` · `dollar` · `euro` · `pound` · `yen` · `bitcoin` · `coins` · `banknote` · `piggy-bank` · `receipt` · `gift` · `package` · `truck` · `store` · `barcode`
- **Charts & business:** `chart` · `pie-chart` · `line-chart` · `area-chart` · `trend-up` · `trend-down` · `briefcase` · `building` · `factory` · `landmark` · `gavel` · `handshake-deal` · `id-card`
- **Places & travel:** `home` · `map` · `map-pin` · `compass` · `navigation` · `signpost` · `car` · `bus` · `train` · `tram` · `plane` · `plane-takeoff` · `bike` · `ship` · `sailboat` · `fuel` · `parking` · `traffic-cone` · `luggage` · `tent` · `anchor` · `castle` · `church` · `hotel`
- **Weather:** `sun` · `moon` · `cloud-sun` · `rain` · `drizzle` · `snow` · `storm` · `fog` · `wind` · `tornado` · `rainbow` · `umbrella` · `droplet` · `sun-snow`
- **Nature & animals:** `leaf` · `tree` · `tree-deciduous` · `palm` · `flower` · `flower-2` · `sprout` · `clover` · `mountain` · `mountain-snow` · `volcano` · `shell` · `feather` · `paw` · `cat` · `dog` · `bird` · `fish` · `rabbit` · `turtle` · `snail` · `squirrel` · `rat` · `worm` · `egg` · `recycle`
- **Food & drink:** `coffee` · `cup-soda` · `tea-leaf` · `utensils` · `pizza` · `apple` · `cherry` · `citrus` · `grape` · `banana` · `carrot` · `salad` · `sandwich` · `soup` · `croissant` · `cake` · `cookie` · `ice-cream` · `candy` · `popcorn` · `wheat` · `milk` · `wine` · `beer`
- **Home & everyday:** `lamp` · `sofa` · `armchair` · `bath` · `shower-head` · `refrigerator` · `washing-machine` · `shirt` · `key-old` · `door` · `fence` · `broom`
- **Media & music:** `play` · `pause` · `stop` · `skip` · `rewind` · `shuffle` · `repeat` · `music` · `guitar` · `piano` · `drum` · `volume` · `mute` · `film` · `clapperboard` · `podcast` · `palette` · `brush` · `pen-tool`
- **Sports & games:** `gamepad` · `dice` · `football` · `swords` · `target-sport` · `ticket` · `spade` · `club`
- **Arrows & directions:** `up` · `down` · `left` · `right` · `up-right` · `down-right` · `up-left` · `down-left` · `chevron-up` · `chevron-down` · `chevron-left` · `chevron-right` · `undo` · `redo` · `refresh` · `rotate` · `move` · `swap` · `sort` · `corner` · `merge` · `split`

The icon drawings are from [Lucide](https://lucide.dev) (ISC licence, © Lucide Icons and Contributors).

## Flashcards
A note written as a set of flashcards can be studied right inside mdnotes, Anki style.

```markdown
# Spanish verbs

## Present tense
Q: hablar (yo)
A: hablo

Q: comer (tú)
A: comes
![a picture of food](/assets/food.jpg)
```

- The note must **start with a heading**; its text names the set.
- Each card is a line starting with `Q:` followed, on the next line, by a line starting with `A:`. Bullets, quotes and formatting around them (`**Q:**`, `- Q:`) are fine, and the cards keep their formatting.
- **Blank lines**, **further headings** and `---` are skipped, so `## Section` headings can organise the note. A **picture** goes with the `Q:` or `A:` directly above it.
- When the open note is in this form, a **cards button** appears in the top bar. Tap it, answer **Yes** to *Would you like to study this set?*, and the screen becomes the study screen.
- **Study:** the question shows first; tap the card, **Show answer** or press Space. Then answer **Again / Hard / Good / Easy** (keys 1–4; Space = Good). Each button shows when the card will come back. ⌘Z or ↶ undoes the last answer.
- Scheduling works like Anki's: new cards go through 1 min and 10 min learning steps, then come back after days that grow with each good answer (ease starts at 250 %). Missed cards relearn. Up to 20 new cards a day, with **Learn more new** when you want extra, and **Practice all cards** for a run-through that doesn't change the schedule.
- **Stats:** cards to study today, answers today, retention, streak, card states (new / learning / young / mature), answers per day, the cards due over the coming days, intervals, answer-button use and the hardest cards, for the last week, month, 3 months or year. Hover or tap a bar for its numbers.
- **Notes** at the top left returns to your notes; the gear holds the Appearance settings.
- Progress is stored on this device, for each note. Reordering cards or editing an answer keeps a card's progress; changing its question starts that card afresh.

## The app at a glance
- **ⓘ** in the top bar opens a short guide to everything specific to mdnotes: its own syntax, typing helpers and shortcuts.
- The bar above the editor has two buttons: **Photo** (insert an image from the device) and **Link** (insert `[text](url)`, wrapping the selected text if there is any). Other formatting is typed directly, or done with the shortcuts below.

## Moving between notes
- Each note keeps its own **Write / Read** view. Switching one note to Read doesn't change any other note.
- For **20 minutes** after you leave a note, it remembers exactly where you were: the scroll position and, in Write, the cursor. This survives the app being closed. After 20 minutes the note opens from the top again, still in its own view.
- Tap the **open note** in the sidebar again to close it and return to the "no note open" page.

## Sounds
Interface sounds (Settings → Editor → Sound) are modelled on real ones rather than electronic beeps:

| Action | Sound |
|---|---|
| Buttons | A fingertip tap on a wooden desk (every button, menu row, tab and switch makes a sound) |
| Switches and toggles | A small switch pressed and released |
| Ticks and confirmations | A light ceramic tick |
| Opening a note | A page turning |
| Creating something | Two soft marimba notes |
| Deleting | Paper crumpled and dropped in a bin |
| Errors | Two muted knocks on wood |
| Typewriter keys (optional) | The click and thump of a mechanical key |

They play in a small, soft room so they sound natural and never harsh.

**Playing alongside other audio** (Settings → Editor → Sound, on by default, new in v4.0): on iPhone and iPad, mdnotes' sounds mix with a picture-in-picture video or music from another app instead of stopping it. While it's on, the ring/silent switch mutes mdnotes; turn it off to have mdnotes take over the audio and ignore the switch.

## Shortcuts
`⌘K` search · `⌘E` write ⇄ read · `⌘⇧F` full screen · `⌘S` save to GitHub · `⌘B` bold · `⌘I` italic · `⌘U` underline · `⌘⇧X` strikethrough · `⌘⇧P` PDF · `⌘;` spelling suggestions (`Ctrl+;` on a PC keyboard) · `⌘⇧;` show all spelling mistakes

## If it won't open
mdnotes shows a **Loading mdnotes…** screen from the very first moment instead of a blank page. If it takes longer than 5 seconds, a **Reload** link appears; if the app still hasn't started after 8 seconds, a screen explains what went wrong with **Reload** and **Start fresh** buttons.

If it still won't open, clear only these apps' saved data rather than everything: Settings → Apps → Safari → Advanced → Website Data, search for **github.io** and delete it. Your files are in GitHub, so only the offline copies and any changes not yet synced are lost.
