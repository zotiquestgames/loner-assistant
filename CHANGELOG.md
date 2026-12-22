# Changelog

All notable changes to Loner Assistant are documented here.

## Unreleased

### Added

- **Privacy and your data**: a note in Tools > Data Management, in the
  footer, in the user manual and in the README. It states that all data
  stays in the browser, with no cookies, accounts, analytics or trackers.
- **Delete All Data** button in Tools > Data Management. It erases the
  IndexedDB database, localStorage and the offline cache after a
  confirmation. Before, this was only available from the browser console.
- **Install and offline use** in Tools > Data Management: an Install App
  button where the browser offers one, Add to Home Screen steps on iPhone
  and iPad, and the state of the local data storage.
- **Persistent storage**: the app asks the browser to keep its data
  (`navigator.storage.persist()`) once a campaign exists and when the app
  is installed, with a Keep My Data button as a fallback. Without it the
  browser may clear IndexedDB when space runs low, and Safari after 7 days
  without a visit.
- **Manifest**: `id`, `lang`, `categories` and four screenshots (two wide,
  two narrow), so Chrome shows the richer install dialog.

- **Dungeoneer supplement, revised edition** (planned release 2027-01-04):
  14 adventure tables, Flavor Tags and Sample Spell Tags, and the revised
  Skills, Frailties and Gear, from the revised text of Loner: Dungeoneer in
  `loner`. Stress Tags and Fatigue Tags are gone: the revised rules use the
  Status Track with one Flavor Tags table.

- **Lost Worlds supplement** (Loner: Lost Worlds!, released 2026-12-14):
  25 adventure tables, Nicknames, the character generator (Concepts,
  Skills, Frailties, Gear, female and male names, surnames) and a Get
  Inspired flavor, from `loner/docs/geared_towards_loner/lost_worlds.md`.

### Changed

- **`md_to_table.py`** drops the number of a numbered table title
  ("1. Why You Went" becomes "Why You Went"): the number belongs to the
  book's index, and an id that starts with a digit breaks the data file.
- **Updates**: a new version no longer takes over the open page on its
  own. A notice with an Update button activates it and reloads the page,
  so old and new files are never mixed.
- **iOS**: `viewport-fit=cover` with safe-area insets, so the translucent
  status bar no longer covers the navbar of the installed app;
  `mobile-web-app-capable` added next to the deprecated Apple meta tag.

### Fixed

- **Sample campaign** for first-time users now follows the Loner 4e Core
  Rules example: Zahra Nakajima (Witty Street Cat), the Leton datapad job
  for Tobias Wethern, and the NPCs Tobias Wethern, Melina Reade, Rael, the
  Leton Corporation and the Naturalist Order. It replaces the generic
  "Sample Campaign" with Zahra Kane. Existing data is not changed.
- README: the backup note no longer calls Export "coming soon".

## v2.5.1 - 2026-11-26

### Changed

- **Tools view reorganized** (#15). Quick Rolls (Adventure Maker, Build
  the Setup, Get Inspired and its flavor) come first, then the five most
  recent rolls. Roll Tables shows one closed group per supplement, with
  its table count, and a search field that finds a table by name or
  description across every supplement. Data Management is a closed panel
  at the bottom. On a phone the page is about 1,800 px high instead of
  about 39,500 px.

### Fixed

- **View headers on mobile** (#12): the title and the action buttons wrap
  instead of making the page wider than the screen.
- **Help modal on mobile** (#13): it no longer goes off screen (the cause
  was the page made wider by #12), and it is limited to the screen width.
  The help texts no longer use em dashes.
- **Closed mobile menu** (#14): no strip shows under the navbar.

## v2.5.0 — 2026-11-26

### Added

- **Origins in the character generator** (Norse Saga, Celtic Fantasy).
  Pick one of the six Origins or roll 1d6; Skills, Frailty and Gear come
  from that Origin's d6 tables, and rerolls stay inside it. The Origin is
  written in the Concept: "Skald (Saga Poet)" in Norse Saga, where the
  Origin takes the place of the Concept, and "Court Fili (Fili)" in Celtic
  Fantasy, whose Concepts row is the Origin. Norse Saga family names
  follow the gender of the name (-son, -dottir). `md_to_table.py` reads
  `### ORIGIN n: NAME (Subtitle)` sections into an `origins` block.
- **Mech Requiem Get Inspired flavor**, now readable from the book (loner
  PR 50 gave its Verbs, Adjectives and Nouns table titles).
- **Six more Geared Towards Loner supplements**: Celtic Fantasy,
  Dungeoneer, Mech Requiem, Prime Time Hero, Rocketpunk and Spacer, with
  their random tables and, where the book has them, Get Inspired flavors.
  Dungeoneer, Mech Requiem, Prime Time Hero, Rocketpunk and Spacer are in
  the character generator (18 supplements in all).
- **Character generator for every Geared Towards Loner supplement.**
  Concepts, Skills, Frailties, Gear and the name tables of 12 more
  supplements (Arabian Nights, Cog & Compass, Cozy Fantasy, Cthulhu,
  Galaxy Drifter, Legends of Camelot, Paranormal Files, Pulp Adventures,
  Pulp Heroes, Savage Blades of Xylandra, Steel and Sorcery, Urban
  Fantasy), regenerated from their SRD texts; before, only Kwaidan had
  them. The Threads of Saga gets its name tables; its six Origins need
  their own generator. Tables added along the way: Nicknames, vehicle and
  companion traits, and the D66 tables the earlier import missed.
- **Automated tests** (`npm test`, Node's built-in test runner, no
  dependencies) for the Oracle, conflict, Dead End and Scene Transition
  rules (including regression cases for the bugs fixed in v2.3), chase and
  intensity rules, temporal play rules, the structure of every roll table,
  and the service worker precache.
- **Service worker cache version is now computed** from the precached
  files (`npm run cache-version`) instead of bumped by hand; the tests
  fail if it is stale or a module is missing from the precache.

- **Optional modules per campaign.** A "Modules" button in the Current
  Campaign panel switches Leverage, Challenge Tracks, Status Track,
  Cinematic Action, and Time Travel on or off. Switched-off modules hide
  their panels and stop prompting (no "Bank as Leverage", no Status Track
  prompt after a defeat). The 4th Edition modules start on; the
  supplement modules start off.

### Changed

- `md_to_table.py` reads Loner 4e sources as they are: character tables
  under "### Character Traits" and "### Names" go to the character
  generator; a table with the same name as an earlier one (Spacecraft
  Traits > Concepts) is kept under its own id instead of replacing it;
  tables copied from the core rules and tables that are not full D66
  grids are left out and listed; `CACHE_VERSION` is bumped once per run;
  `--name` sets the supplement name when the file name does not give it.
  Only Concepts, Skills, Frailties, Gear and the first and family name
  tables get `category: 'character'`; Nicknames and similar stay random
  tables. A hand-written data file is left unchanged instead of being
  merged into (the old merge corrupted it).
- Game rules (Oracle, Cinematic Action, temporal play) live in
  `js/rules/`, free of DOM and storage code, so they can be tested.
- Module panels use shared CSS classes instead of inline styles, so
  they follow the light and dark themes consistently.
- Dice emoji removed from buttons in favor of text labels ("Generate",
  "Reroll", "Regenerate All").

### Fixed

- Celtic Fantasy: a woman's family name takes the female form (Nic for
  Mac, Ní for Ó, with lenition), as the corrected book says (loner PR 51).
  The `female_surnames` table is written by hand: the book gives the rule,
  not a table, so the converter does not generate it.
- The Norse Saga supplement and flavor showed an old name, "The Threads
  of Saga". Ids and files stay the same, so a chosen flavor is kept.
- Pulp Heroes: removed "Document Types", a half-empty grid that is no
  longer in the book.
- The character generator lists only supplements with all four trait
  tables; Celtic Fantasy and The Threads of Saga (characters from
  Origins) keep their Concepts and names as random tables, which were
  unreachable before.
- A supplement with one Names table for everyone (Spacer) gives the
  generator a first name.
- **Horizontal scrolling on mid-size screens.** The navigation bar was
  wider than the viewport between tablet and full desktop width; it now
  compacts and, if needed, wraps. The mobile menu no longer hides the
  theme toggle.
- Checkboxes and radio buttons inside forms were stretched to full width
  and pushed their labels aside.
- **Text with quotes broke buttons and fields.** `escapeHtml` did not
  escape quotes, so a name like "D'Arcy" broke the Status Track buttons
  and a quote in a custom table name broke its form. Quotes are now
  escaped everywhere, the Status Track buttons no longer pass names, and
  custom table names, entries and results are escaped.

## v2.4.0 — 2026-11-26

### Added

- **Cinematic Action** (optional module, new Play panel):
  - *Action Points*: 3 per conflict or chase. Gain Advantage (respecting
    the dice cap: it cancels Disadvantage, and adds nothing on top of
    Advantage), Cancel a Failure (reroll the last Oracle or chase No),
    Avoid a Consequence, Do the Impossible (with its narrative price), and
    Push Yourself once per session.
  - *Chases*: the three-question framework with the optional Distant /
    Close / Caught track. Action Point Advantage guarantees one step;
    Do the Impossible puts you at Distant.
  - *Intensity*: Low / Medium / High per scene, shifted by Twists, with
    no more than three High scenes in a row.
- **Time Travel** (optional module from *The Path Not Taken*, new Play
  panel), kept per campaign:
  - *Time Loop*: Checkpoints, Loop Counter, Persist List, Wear & Tear on
    every reset, Push Ahead, the reset ritual, and the Breakthrough /
    Acceptance / Consumed endings.
  - *Time Leap*: Fixed Points, Leap Nodes with the three divergence
    questions and Temporal Drift, Paradox Stress and the Paradox Entity,
    timeline collapse with the Fallout table, Prime timeline and Paradox
    Resolution. Checkpoints inside a leap (C#@L#) are supported.
  - *Time-Web*: the timeline drawn as a graph, with node notes, tags,
    and the supplement's Oracle prompts.
- **Custom table templates**: "Start from a template" offers the *World
  Builder's Guide* D66 Random Encounters and Story Twists templates.

### Changed

- User Manual and Help panels cover the new modules and templates.
- Footer copyright updated to 2021-2026.

### Fixed

- **Service worker updates could cache stale files.** Precaching now
  bypasses the browser's HTTP cache, so a new version never stores an
  old copy of a changed file.

## v2.3.0 — 2026-11-26

### Added

- **Loner 4th Edition support.** Adopts the procedures and optional modules
  from the 4th Edition rulebook (`loner-4e.md`), replacing the previous
  2nd/3rd-edition-era mechanics.
- **Scene structure**: Framing a Scene (Where/Who/What), Closing a Scene
  (resolved/blocked/abandoned + oracle fallback), and an expanded two-step
  Meanwhile procedure.
- **Relationships**: in-play NPC relationship-tag quick-actions.
- **Dead Ends**: a fixed oracle question with branching guidance and
  consecutive-attempt tracking.
- **Twist Intensity**: contextual guidance on the twist result.
- **Three new optional modules** — Challenge Tracks, Leverage, and Status
  Track — each with its own DB schema (bumped to v4) and UI panel, wired
  into the Oracle and Conflict flows.
- **The Living World**: a post-adventure review wizard on the Campaigns view
  for updating NPCs, Locations, and Threads.
- **"Build the Setup" premise table** (5W+H) in the Adventure Maker / Get
  Inspired tables.
- **Tables from three Loner supplements**, rollable from Adventure Tables:
  - *Character Emulator*: NPC Concept, Agenda, Disposition (Stance ×
    Awareness), Voice, Faction Concept, and Cast Twists.
  - *Character Builder's Guide*: the seven Lifepath tables, What They Want,
    the three Relationship Arc tables, Memory Triggers, False Memory, and
    the four Interpersonal Scene Frames.
  - *The Path Not Taken*: Time Twist Effects.
- **Cast List fields on NPCs** (*Character Emulator*): Agenda, Disposition,
  Voice, and Last Seen, plus a Faction flag. Concept, Agenda, Disposition,
  and Voice each have a Roll button for Quick-Build (Concept rolls on the
  Faction Concept table for factions).
- **Faction Beats**: after a Scene Transition (or from the Meanwhile prompt
  when an organization holds power), roll whether a faction advances its
  Agenda, at most once per transition. The result goes in its Last Seen;
  equal dice count toward the Twist as usual.
- **Cast Twists**: when a Twist fires on a roll about an NPC, roll the Cast
  Twists table from the Twist panel instead of the standard Twist.
- **Lifepath fragments and Marks** (*Character Builder's Guide*) on the
  character sheet, with Identity Checkpoint prompts. The Character Generator
  rolls a Lifepath fragment for new PCs.

### Changed

- Adventure Maker / Get Inspired table content corrected to match 4e exactly
  (Opposition, Actions, Things Variants B/C, Verb/Adjective/Noun grids).
- `CLAUDE.md` / `README.md` repointed from the old `loner-en.md` rulebook to
  the new `loner-4e.md`.
- **In-app User Manual updated** for 4th Edition play (scene framing and
  closing, Scene Transition and Meanwhile, Dead Ends, the optional
  modules, Relationships, The Living World, Build the Setup) and the new
  supplement tools. Its Scene section no longer describes the old
  Expected/Altered/Interrupted roll, and Get Inspired is now described as
  Verb + Adjective + Noun.
- **Help panels ("?") updated** to match: new Play entries (Scene Frame,
  Dead End, Scene Transition, Leverage & Challenge Tracks), The Living
  World on Campaigns, Lifepath & Marks on Characters, and Quick-Build and
  Factions on NPCs. Entries describing fields and filters the app doesn't
  have (character Background/Tags, Friendly/Hostile/Complex relationships)
  now describe the actual forms.

### Fixed

- Undefined `--info` / `--bg-primary` CSS variables.
- An unescaped NPC tag list.
- An inconsistent status badge on campaign cards.
- **Doubled oracle rolls of 4-4/5-5/6-6 in a Conflict** were scored as
  critical hits/failures (3 damage) instead of complications (1 damage) -
  an equal roll is always "Yes, but..." regardless of the dice values.
- **"No, but..." Dead End results** never triggered their softer guidance
  text; every soft dead end was treated as a hard one.
- **Luck no longer carries over between Conflicts.** It now resets to full
  on the character's sheet, not just in memory, when a Conflict ends.
- **The Living World now handles NPCs who are gone.** The NPC "Update"
  prompt lets you remove individual relationship tags or mark an NPC as
  gone/permanently inaccessible, which clears their tags from active play
  while keeping a record in their notes.
- **Closing a Scene's oracle fallback** ("Has this scene run its course?")
  now interprets its own result: a Yes of any kind closes the scene and
  rolls the Scene Transition automatically; a No leaves the scene open.
- **Leverage can now prevent a Challenge Track box from being erased.**
  Erasing a box while Leverage is held offers to spend it instead, so the
  result becomes No, but... and no box is lost.

## v2.2.0 — 2026-07-23

### Added

- **Character Generator.** Roll a full character from a supplement's character
  tables: name (Female / Male / Any), concept, two skills, a frailty, and two
  pieces of gear (the Loner starting loadout). Each line can be rerolled
  individually, or the whole character regenerated. Pick the source supplement
  from the modal. Save as a **PC** (pre-fills the character sheet) or an **NPC**
  (creates an NPC and drops a summary into the session notes). Available from
  the Characters view, the NPCs view (opens straight into NPC mode), and the
  Play page's Active Character panel.
- **Character tables for the Kwaidan supplement** (concepts, skills, frailties,
  gear, and gendered name/surname tables), authored in markdown and converted
  with `md_to_table.py`.
- **Frailty and Gear on the Play page** — shown in the Active Character panel so
  you don't have to open the full sheet to see or update them.

### Changed

- **NPC sheets now conform to the character sheet.** NPCs carry the same core
  Loner traits — concept, skills, frailty, gear — plus an NPC relationship and a
  free-form Notes field, with skills/gear shown as chips. Older/imported NPCs
  that only had a description and tags still display correctly.
- **`md_to_table.py` reworked.** Parses multi-section markdown
  (`## Character Traits` / `## Names` / `## Adventure Tables`), routes each table
  to the right category (character / random-tables / get-inspired), reuses an
  existing supplement's id when the target file is already registered (so
  character tables land in the *same* supplement), and **merges** into an
  existing file instead of overwriting — tables not present in the markdown are
  preserved.

### Fixed

- **Twist counter now persists across sessions.** It is tracked per campaign
  (a story-wide tension gauge) instead of per session, so switching or starting
  a new session no longer resets it to zero.

## v2.1.0

- Baseline: campaigns, sessions, tag-based character sheets, Oracle & dice,
  twist counter, NPCs / locations / threads / events, rich-text session notes,
  Adventure Maker, Get Inspired, random tables and supplements, offline-first
  PWA.
