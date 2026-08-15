# VocabHub — Product & Technical Specification

## 1. Project Overview

**VocabHub** is a local-first web application for English teachers and independent learners. It combines vocabulary set management, a searchable master vocabulary library, interactive practice, mistake tracking, and automatic review in one focused tool.

Core loop:

> Add vocabulary → Build a personal library → Practice → Track mistakes → Smart Review

The first release is a responsive single-user application that works without an account or backend. Data persists in the browser and can be exported to or restored from a JSON backup.

### Product principles

- **Useful immediately:** adding the first set should take only a few minutes.
- **More valuable over time:** every imported set enriches the master library and review history.
- **Local-first and dependable:** core features work offline after the app is loaded.
- **Teacher-friendly:** sets may be linked to a student, but students are optional.
- **Transparent:** statuses, statistics, duplicate handling, and review selection are explainable.
- **Focused:** vocabulary management and practice come before accounts, collaboration, or gamification.

## 2. Problem the Product Solves

Teachers often keep vocabulary across lesson documents, messages, notes, and spreadsheets. This creates several problems:

- vocabulary is fragmented and difficult to search globally;
- duplicate words accumulate without context;
- old vocabulary is rarely revisited;
- mistakes from practice do not influence future review;
- it is difficult to see what was studied with a particular student;
- switching tools or losing browser data can destroy useful history.

VocabHub provides one durable vocabulary bank with set and student context, lightweight practice, and a deterministic review queue driven by actual learning history.

## 3. Target User

### Primary persona: private English teacher

- teaches several students at different levels;
- creates or reuses thematic word sets;
- pastes vocabulary from lesson materials;
- needs a quick activity during or after a lesson;
- wants to identify difficult and forgotten words without manual tracking.

### Secondary persona: independent learner

- maintains personal vocabulary without assigning a student;
- wants a searchable library and regular review;
- values local storage and easy backup.

The interface language is English. The product should require no technical knowledge.

## 4. Core Product Idea

VocabHub separates **canonical vocabulary entries** from **sets**:

- a `VocabularyEntry` represents one normalized term and its translation/definition;
- a `VocabularySet` represents a lesson/topic collection;
- a membership record connects an entry to one or more sets;
- practice statistics belong to the canonical entry, with optional per-set session context.

This prevents uncontrolled duplicates while preserving where each term appeared. A user can open an entry and see all associated sets.

## 5. MVP Scope

The MVP includes:

- first-run onboarding;
- dashboard with actionable statistics;
- create, edit, duplicate, and delete vocabulary sets;
- optional student and level/topic metadata;
- manual row entry and flexible bulk paste with optional definitions and examples;
- master vocabulary library with search, filters, sorting, and entry details;
- duplicate detection and explicit conflict resolution;
- practice selection by set(s), student, topic, whole library, hard words, mistakes, or forgotten words;
- four exercise types: Multiple Choice, Reverse Multiple Choice, Type the Word, and Unscramble;
- practice results and immediate retry of mistakes;
- Smart Review and Forgotten Words queues;
- persistent browser storage;
- full JSON backup and restore;
- responsive desktop and mobile UI;
- accessible keyboard and touch interactions.

## 6. Features

### Vocabulary management

- Add, edit, archive/delete, search, filter, and inspect vocabulary.
- Associate the same vocabulary entry with multiple sets.
- Display translation/definition, status, accuracy, practice count, and recency.
- Allow an optional note only if inexpensive to implement; it is not required for acceptance.

### Student folder management

- Choose or create a student profile and add vocabulary directly to that profile's cumulative folder.
- Add terms through three input methods.
- View every word and aggregate performance in the student folder.
- Add more words to the same folder at any time.
- Delete a student profile and its folder after explicit confirmation, preserving canonical entries still used by another student.

### Student support

- Create a student inline while creating/editing a set.
- View a student summary and all associated sets/entries.
- Rename or archive a student.
- Keep student assignment optional.

### Practice and review

- Configure a source pool and exercise mix.
- Give immediate, calm feedback after each answer.
- Track every evaluated answer and update entry statistics at session completion.
- Retry only missed terms.
- Generate a review queue using deterministic scoring.

### Data safety

- Persist automatically in IndexedDB.
- Export a versioned JSON backup.
- Validate and preview restore operations before replacing or merging data.

## 7. User Flows

### 7.1 First use

1. User opens the app with no existing database.
2. A compact three-step onboarding explains Add, Practice, and Smart Review.
3. User chooses **Add your first set** or **Explore with sample data**.
4. Sample data, if offered, must be clearly labeled and removable; generating it is optional for MVP.
5. Onboarding completion is saved locally and can be reopened from Help/About.

### 7.2 Add words to a student folder

1. User selects **Add Vocabulary**.
2. User chooses an existing student profile or types a new student name.
3. User enters words manually or uses flexible bulk paste.
4. Imported rows appear in an editable preview.
5. Validation and duplicate/conflict indicators appear per row.
6. User resolves blocking conflicts and selects **Save Set**.
7. The app commits entries and folder memberships in one transaction.
8. User lands on the student folder with **Mixed Review** as the primary action.

### 7.3 Find vocabulary

1. User opens Library.
2. User types a search query and/or applies filter chips.
3. Results update immediately.
4. User opens an entry drawer/page to edit it and see associated sets and history.

### 7.4 Practice

1. User opens Practice or selects Practice from a set/student/filter.
2. The source is preselected when launched contextually.
3. User chooses session size and exercise types, or accepts defaults.
4. The app validates that the pool supports the selected exercises.
5. Exercises run one at a time with progress and exit confirmation.
6. The result screen summarizes accuracy and missed terms.
7. User retries mistakes, starts Smart Review, or returns to Library.

### 7.5 Smart Review

1. User selects **Start Smart Review**.
2. The app computes eligible entries and scores them locally.
3. A balanced queue is created and frozen for that session.
4. User completes exercises normally.
5. Results update future priorities.

### 7.6 Backup/restore

1. User opens Settings/Data.
2. Export downloads a timestamped JSON file.
3. Restore accepts a JSON file and validates schema/version.
4. The app presents counts, warnings, and **Merge** or **Replace**.
5. Replace requires explicit confirmation and creates an automatic pre-restore backup download where browser support allows it.

## 8. Pages / Screens

Use four primary navigation destinations plus contextual screens:

1. Dashboard (`/`)
2. Library (`/library`)
3. Sets (`/sets`)
4. Practice (`/practice`)
5. Set Detail/Edit (`/sets/:id`)
6. Add Vocabulary (`/sets/new`)
7. Student Detail (`/students/:id`) — reached contextually, not primary navigation
8. Practice Session (`/practice/session/:id`)
9. Practice Results (`/practice/results/:id`)
10. Settings/Data (`/settings`)

Client-side routes are recommended. Refreshing a route must work in the chosen deployment configuration.

## 9. Detailed UI Structure for Every Screen

### 9.1 App shell

- Desktop: compact left sidebar, product mark, four nav items, bottom Settings link.
- Mobile: top bar with page title and a four-item bottom navigation; Settings in an overflow menu.
- Global primary action: **Add Vocabulary**, visible on Dashboard/Library/Sets where space allows.
- Use toasts for successful non-blocking operations and inline messages for errors requiring action.

### 9.2 Onboarding

- Modal or full-page card, maximum three panels.
- Each panel has one short sentence and a simple icon/illustration.
- Controls: Skip, Back, Next, and final **Add Vocabulary**.
- Must not reappear after dismissal unless manually reopened.

### 9.3 Dashboard

- Greeting/title and one-sentence orientation.
- Hero action card: recommended next action, usually Smart Review or Add Vocabulary.
- Statistics cards: Total words, Vocabulary sets, Words practiced, Words to review, Current accuracy, Hard words.
- Quick actions: Add Vocabulary, Start Smart Review, Open Library.
- Review section: up to five due/forgotten words with last-practiced labels.
- Recent sets: up to four cards with title, student, word count, and accuracy.
- Empty dashboard replaces meaningless zero cards with guided onboarding.

### 9.4 Library

- Header with count and Add Vocabulary action.
- Prominent search field searching term, translation, topic, student, and set name.
- Filter button/chips: Student, Set, Level, Topic, Status, Recently added, Hard, Never practiced, Forgotten.
- Sort: Recently added, Alphabetical, Lowest accuracy, Most practiced, Longest since practice.
- Desktop: accessible table with Term, Translation, Sets, Student(s), Status, Accuracy, Last practiced, overflow actions.
- Mobile: stacked cards showing only the most important fields; filters open in a bottom sheet.
- Multi-select and bulk deletion are explicitly not required for MVP.
- Entry detail opens as a desktop side drawer and mobile full-screen sheet, containing editable fields, associated sets, statistics, and delete/archive action.
- Active filters remain in URL query parameters when practical and persist during navigation within the session.

### 9.5 Sets list

- Header, count, search, Student/Level/Topic filters, and Add Vocabulary.
- Responsive card grid.
- Card: title, student or “Personal”, topic, level, word count, accuracy/progress, date added.
- Actions: Open, Practice, Edit, Delete via overflow menu.
- Deletion dialog states how many entries would become orphaned and offers:
  - **Delete set only** (default; retain orphaned entries in Library),
  - **Also delete orphaned entries** (secondary, explicit).

### 9.6 Set detail

- Breadcrumb/back, editable title metadata, word count and aggregate accuracy.
- Primary Practice button; secondary Edit/Export set actions.
- Searchable list of member entries.
- Add more vocabulary reuses the import screen with this set preselected.
- Entry removal removes membership, not the canonical entry, unless explicitly requested.

### 9.7 Add/Edit Vocabulary Set

- Step 1: Details — required set name; optional student, level, topic.
- Step 2: Add words — manual entry or flexible bulk paste.
- Manual: repeatable two-column Term/Translation rows, add row, remove row, keyboard-friendly Enter behavior.
- Bulk: textarea, detected format control, concise examples.
- Rich paste rows may contain term, translation, English definition, and example sentence.
- Step 3: Review — editable parsed grid, validation summary, duplicate decisions.
- Sticky footer: Back, Save draft is not required, Save Set.
- Leaving with unsaved changes triggers confirmation.

### 9.8 Student detail

- Student name and optional notes (notes optional for MVP).
- Summary: sets, unique words, practiced words, accuracy, review count.
- Set cards and filtered vocabulary list.
- Practice Student Vocabulary action.

### 9.9 Practice setup

- Source selector: set(s), student, topic, entire library, Hard, Mistakes, Forgotten.
- Selected sources use OR within the same category and AND across categories. Example: Set A or Set B, limited to Hard.
- Show resulting unique word count live.
- Session size: 5, 10, 20, or All (default is min(10, pool size)).
- Exercise toggles; all four enabled by default where valid.
- Direction setting is implicit in exercise type for MVP.
- Start button disabled with a specific reason if fewer than two usable entries exist. Multiple choice requires at least four distinct answer options; if unavailable, automatically use fewer options down to two and disclose this.

### 9.10 Practice session

- Minimal header: exit, progress (`4 of 10`), progress bar.
- Centered exercise card with clear prompt and large touch targets.
- Submit/Check button for typed exercises; choices submit on selection after a brief state transition.
- Feedback shows Correct/Not quite, the answer, and Continue.
- Enter key submits/continues; numeric keys may choose answers.
- Do not allow going backward and changing evaluated answers.
- Exiting early asks for confirmation; completed answers are saved as an interrupted session or discarded according to the user's explicit choice.

### 9.11 Practice results

- “Session Complete”, score, percentage, duration, and concise encouragement.
- Breakdown by exercise type when more than one was used.
- Words to review sorted by mistakes, with term, translation, and session mistake count.
- Actions: Practice Mistakes Again, Start Smart Review, Back to Library.
- Perfect session state replaces the mistake list with a success message.

### 9.12 Settings / Data

- Database summary and last backup date.
- Export all data to JSON.
- Import/Restore with merge/replace preview.
- Reset all data in a danger zone with typed or two-step confirmation.
- Reopen onboarding and show app/schema version.

## 10. Navigation

Primary navigation remains limited to Dashboard, Library, Sets, and Practice. Students are accessed through student filters, set metadata, and links; this avoids a fifth top-level area before its value is proven. Settings is secondary.

Back navigation must preserve prior search/filter state. Contextual Practice buttons pass source configuration through route state or query parameters, but the practice session stores a frozen snapshot so refresh is safe.

## 11. Vocabulary Import Logic

### Supported input formats

- tab-separated: `term<TAB>translation` (preferred);
- dash-separated: `term — translation`, `term – translation`, or `term - translation`;
- semicolon-separated: `term;translation`;
- newline alternating pairs only when the user explicitly selects that format;
- manual two-column rows.

### Parsing pipeline

1. Normalize line endings and remove blank outer lines.
2. Detect a delimiter from a representative sample; prefer tabs, then semicolons, then spaced en/em dash. A plain hyphen is detected conservatively because it may be part of a term.
3. Split each line on the first valid delimiter only, preserving delimiters inside the definition.
4. Trim surrounding whitespace and collapse repeated internal whitespace for matching, not necessarily display.
5. Preserve original capitalization and punctuation for display.
6. Mark rows missing either side as invalid.
7. Detect duplicate rows within the current import and against storage.
8. Present an editable preview; never silently discard ambiguous rows.
9. Commit all valid, resolved rows in one transaction.

Limits for responsive performance: warn above 1,000 rows per import, but do not impose a smaller arbitrary hard limit. Process parsing off the render path if profiling shows visible blocking.

## 12. External Import Logic

The MVP has no Quizlet-specific feature, URL loader, scraping, or branded import tab. Vocabulary is entered directly or pasted as plain text. The rich paste format is `term ; translation ; English definition ; example sentence`, with definition and example optional. Importers should still use a shared internal parser interface so stable file formats can be added later without changing persistence.

## 13. Vocabulary Data Model

```ts
type VocabularyStatus = 'new' | 'learning' | 'hard' | 'easy';

interface VocabularyEntry {
  id: string;                 // UUID
  term: string;               // display value
  translation: string;        // translation or definition
  normalizedTerm: string;     // matching/index value
  normalizedTranslation: string;
  status: VocabularyStatus;
  createdAt: string;          // ISO 8601
  updatedAt: string;
  lastPracticedAt: string | null;
  nextReviewAt: string | null;
  practiceCount: number;      // evaluated prompts
  correctCount: number;
  incorrectCount: number;
  currentCorrectStreak: number;
  consecutiveMisses: number;
  lastResult: 'correct' | 'incorrect' | null;
  archivedAt: string | null;
}
```

Accuracy is derived, not persisted as an independent source of truth:

`accuracy = correctCount / (correctCount + incorrectCount) * 100`, or `null` if never practiced.

Sets, topics, students, and levels are obtained through memberships and set records rather than copied onto every entry. This avoids inconsistent metadata.

## 14. Set Data Model

```ts
interface VocabularySet {
  id: string;
  name: string;
  studentId: string | null;
  level: CEFRLevel | null;
  topic: string | null;
  createdAt: string;
  updatedAt: string;
  archivedAt: string | null;
}

type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

interface SetMembership {
  id: string;
  setId: string;
  vocabularyEntryId: string;
  addedAt: string;
  source: 'manual' | 'bulk' | 'restore';
  position: number;
}
```

Set word count is the number of active memberships. Set accuracy is aggregate correct / aggregate attempts for unique member entries. This is global entry performance, labeled “Vocabulary accuracy”; exact per-set accuracy can be added later if needed.

## 15. Student Data Model

```ts
interface Student {
  id: string;
  name: string;
  normalizedName: string;
  createdAt: string;
  updatedAt: string;
  archivedAt: string | null;
}
```

Student names are unique case-insensitively among active students. A set has zero or one student in MVP. An entry may therefore be associated with several students through different sets.

## 16. Practice Session Data

```ts
type ExerciseType =
  | 'multiple-choice'
  | 'reverse-multiple-choice'
  | 'type-word'
  | 'unscramble';

interface PracticeSession {
  id: string;
  mode: 'custom' | 'smart-review' | 'mistakes-again';
  sourceSnapshot: PracticeSource;
  entryIds: string[];
  exerciseTypes: ExerciseType[];
  startedAt: string;
  completedAt: string | null;
  status: 'active' | 'completed' | 'interrupted';
  correctCount: number;
  incorrectCount: number;
}

interface PracticeAttempt {
  id: string;
  sessionId: string;
  vocabularyEntryId: string;
  exerciseType: ExerciseType;
  prompt: string;
  expectedAnswer: string;
  submittedAnswer: string;
  isCorrect: boolean;
  answeredAt: string;
  responseTimeMs: number | null;
}
```

Store attempts for useful history and accurate session results. To control long-term size, a future migration may aggregate old attempts; no pruning is needed for MVP.

## 17. Duplicate Detection Logic

### Normalization

For comparison only:

1. Unicode normalize with NFKC.
2. Trim.
3. Collapse repeated whitespace.
4. Convert typographic apostrophes to a common apostrophe.
5. Locale-safe lowercase.
6. Remove a single trailing terminal punctuation mark (`.`, `!`, `?`) only for matching.

Do not remove internal punctuation or diacritics. Multi-word phrases remain complete terms.

### Duplicate categories

- **Exact duplicate:** normalized term and translation both match an existing entry. Reuse the entry and add only the new set membership.
- **Term conflict:** normalized term matches but translation differs. Show both and ask:
  - use existing translation;
  - replace existing translation everywhere;
  - create a separate meaning.
- **Import duplicate:** the same normalized pair appears more than once in the current batch. Keep one by default and allow review.
- **Membership duplicate:** entry already belongs to the target set. Skip the repeated membership and report it.

Separate meanings are allowed because one English form can legitimately have multiple translations. Their identity key is `(normalizedTerm, normalizedTranslation)`, not term alone. Database writes must enforce this compound uniqueness transactionally.

## 18. Practice Exercise Logic

### Shared rules

- A queue contains each selected entry once by default.
- Exercise types rotate with a shuffled balanced schedule; avoid more than two of the same type consecutively where possible.
- Distractors come from the frozen session pool first, then the broader active library.
- Distractors must be unique after normalization and must not equal another accepted correct answer.
- Shuffle using a session seed if practical, enabling stable refresh/recovery.
- Show feedback only after evaluation. One evaluated prompt equals one practice attempt.

### Multiple Choice

- Prompt: English term.
- Correct answer: translation.
- Up to three distinct plausible translations as distractors.
- Prefer distractors from the same level/topic, then fall back to the whole library.

### Reverse Multiple Choice

- Prompt: translation/definition.
- Correct answer: English term.
- Distractor logic mirrors Multiple Choice.

### Type the Word

- Prompt: translation/definition.
- Expected answer: English term.
- Normalize input using trim, whitespace collapse, Unicode normalization, apostrophe normalization, and case folding.
- Do not ignore spelling or punctuation inside a phrase. A final punctuation mark may be ignored.
- MVP has no fuzzy spelling acceptance; a wrong answer remains wrong, while feedback shows the correct form.

### Unscramble

- Prompt: shuffled letters plus translation as a hint.
- Preserve spaces and punctuation positions where practical; shuffle letters within each word for phrases.
- Ensure shuffled output differs from the original; retry a bounded number of times.
- Exclude terms shorter than four letters and terms whose letters cannot produce a meaningful different order; fall back to another enabled exercise.

## 19. Smart Review Algorithm

The MVP uses an explainable priority score, not AI or a full spaced-repetition system.

### Eligibility

Include active entries that satisfy at least one:

- never practiced;
- `nextReviewAt <= now`;
- last practiced at least 14 days ago;
- status is Hard;
- latest result was incorrect or accuracy is below 70% after at least two attempts.

### Priority score (0–100+)

For every active entry:

- `+35` if Hard, `+18` if Learning, `+10` if New;
- `+30` if last result was incorrect;
- `+min(25, consecutiveMisses * 10)`;
- `+max(0, 25 - accuracyPercent * 0.25)` after at least two attempts;
- `+min(25, daysOverdue * 1.5)` when overdue;
- `+20` if never practiced;
- `+min(12, daysSinceAdded * 0.5)` for New entries, capped so brand-new words do not crowd out mistakes;
- small seeded random tie-breaker from `0` to `3`.

### Queue composition

Default queue size is 10 (or all eligible entries if fewer). Fill buckets in this order while deduplicating:

- 40% mistakes/Hard: last incorrect, Hard, or accuracy below 70%;
- 30% overdue/forgotten;
- 20% New/recently added and never practiced;
- 10% older random active vocabulary.

Within each bucket, select highest score. If a bucket lacks entries, redistribute its slots proportionally to remaining buckets, then fill any remainder by global score. This keeps review varied without excluding urgent terms.

### Scheduling after an answer

- Incorrect: status Hard; `consecutiveMisses += 1`; `currentCorrectStreak = 0`; next review in 1 day.
- First correct/new: status Learning; correct streak 1; next review in 3 days.
- Correct streak 2: Learning; next review in 7 days.
- Correct streak 3: Easy; next review in 14 days.
- Correct streak 4+: Easy; next review in `min(60, 14 * 1.5^(streak-3))` days.

If the same entry appears more than once in a retry session, scheduling uses the final attempt while all attempts still count toward totals. In ordinary MVP queues entries appear once.

Status is automatically derived on practice but may be manually overridden. A manual override lasts until the next evaluated answer; the UI should explain this.

## 20. Forgotten Words Logic

An active entry is “forgotten” when:

- it has been practiced and `lastPracticedAt` is at least 30 days ago; or
- `nextReviewAt` is at least 7 days overdue.

Never-practiced entries belong to New, not Forgotten. The threshold is a named constant (`FORGOTTEN_AFTER_DAYS = 30`) so it can later become configurable.

Forgotten entries are sorted by days since last practice descending, with lower accuracy as a tie-breaker. Display “last practiced 94 days ago” and provide **Practice Forgotten Words**. Date differences use local calendar days for user-facing labels and timestamps in UTC for storage.

## 21. Statistics Calculation

- **Total words:** active canonical vocabulary entries.
- **Vocabulary sets:** active sets.
- **Words practiced:** active entries with `practiceCount > 0`.
- **Words to review:** entries currently eligible for Smart Review; count unique entries.
- **Current accuracy:** total correct attempts / total attempts across active entries. Display `—` when no attempts exist.
- **Hard words:** active entries with status Hard.
- **Set word count:** unique active memberships in that set.
- **Set vocabulary accuracy:** total correct / total attempts of member entries; `—` without attempts.
- **Session accuracy:** correct attempts / total attempts in that session.
- **Progress:** practiced member entries / total member entries. Label this clearly as “Practiced”, not mastery.

All derived statistics should be computed through reusable selectors/services. Dashboard values may be cached in memory but must not become competing persisted truth.

## 22. Local Data Storage

Use **IndexedDB**, accessed through **Dexie.js**.

Why IndexedDB rather than localStorage:

- structured records and indexes support a growing library;
- transactions protect multi-record imports;
- asynchronous operations do not block the UI;
- it supports substantially more data;
- explicit schema versions and migrations are possible.

localStorage is limited to tiny preferences such as theme/onboarding state if desired; vocabulary content and statistics must live in IndexedDB.

Recommended tables/indexes:

```txt
vocabularyEntries: id, &[normalizedTerm+normalizedTranslation], normalizedTerm,
                   status, createdAt, lastPracticedAt, nextReviewAt
sets:              id, name, studentId, level, topic, createdAt
setMemberships:    id, &[setId+vocabularyEntryId], setId, vocabularyEntryId
students:          id, &normalizedName
sessions:          id, status, startedAt, completedAt, mode
attempts:          id, sessionId, vocabularyEntryId, answeredAt
meta:              key
```

Persistence requirements:

- await transactions before showing success;
- surface quota/write errors with recovery guidance and an export action;
- use migrations for every schema change;
- never clear incompatible data silently;
- keep repository/domain functions separate from UI components.

## 23. Backup / Restore

### Export format

```json
{
  "format": "vocabhub-backup",
  "schemaVersion": 1,
  "appVersion": "0.1.0",
  "exportedAt": "2026-08-14T12:00:00.000Z",
  "data": {
    "vocabularyEntries": [],
    "sets": [],
    "setMemberships": [],
    "students": [],
    "sessions": [],
    "attempts": [],
    "preferences": {}
  }
}
```

Export filename: `vocabhub-backup-YYYY-MM-DD-HHmm.json`.

### Restore validation

- validate file type, parseable JSON, format identifier, supported schema version, required fields, record shapes, referential integrity, and unique IDs;
- report counts and validation errors before writing;
- perform writes in one transaction;
- **Replace:** clear app tables only after validation and confirmation, then import;
- **Merge:** reuse exact duplicate entries, remap colliding IDs, merge memberships, and keep the newer `updatedAt` record for metadata conflicts while preserving cumulative statistics conservatively;
- record last successful backup/restore timestamp.

For MVP, Replace is mandatory. Merge is recommended and included in scope only if it can be implemented safely; if schedule pressure exists, ship validated Replace first and mark Merge “coming later” rather than implementing an unsafe merge.

## 24. Empty States

Every empty state contains a reason, a next step, and one primary action.

- **Empty app/library:** “Your vocabulary library is empty. Add your first vocabulary set and start building your personal word bank.” → **Add Vocabulary**.
- **No sets:** “No vocabulary sets yet.” → **Create a set**.
- **No search results:** “No words match these filters.” → **Clear filters**; do not suggest adding vocabulary unless the unfiltered library is empty.
- **No student sets:** “No sets are linked to this student yet.” → **Add vocabulary for [Name]**.
- **No review due:** “You’re all caught up.” → **Practice any vocabulary**.
- **No forgotten words:** “Nothing has been forgotten yet.” → **Open Practice**.
- **No mistakes:** “No mistakes to retry—nice work.” → **Start Smart Review**.
- **No practice history:** explain that statistics will appear after the first session.

## 25. Error States

- **Malformed import:** highlight exact rows and explain expected delimiter; valid rows remain editable.
- **Duplicate/conflict:** never use a generic failure; present explicit reuse/replace/separate choices.
- **Insufficient distractors:** reduce choices to a minimum of two or disable the relevant exercise with explanation.
- **Empty practice pool:** preserve configuration and link to clear filters/add words.
- **Storage failure/quota:** keep unsaved data in screen state, show Retry and Export existing data.
- **Restore validation failure:** make no database changes; show concise errors and supported version.
- **Corrupt/inconsistent local data:** avoid crashing the entire app; offer backup download and safe diagnostics/reset.
- **Unexpected runtime error:** friendly recovery boundary with Reload and Export Data where possible.
- **Destructive actions:** confirmation dialogs name the affected set/student/data and consequences.

Errors use plain language, remain visible until resolved, and are announced to assistive technology.

## 26. Responsive Behaviour

Mobile-first target widths:

- compact: `< 640px`;
- medium: `640–1023px`;
- wide: `>= 1024px`.

Rules:

- sidebar becomes bottom navigation on compact screens;
- table becomes cards, without horizontal page scrolling;
- filter bars become a button plus bottom sheet;
- multi-column forms collapse to one column;
- sticky action footers respect safe-area insets;
- dialogs become near-full-screen sheets on small devices;
- touch targets are at least 44×44 CSS pixels;
- primary practice content fits without unnecessary scrolling on common phone heights;
- cards use one, two, or three/four columns according to available width, not device labels;
- support keyboard navigation, visible focus, reduced motion, and 200% text zoom.

## 27. UI Design System

### Visual direction

Friendly, mature EdTech/productivity: warm off-white surfaces, crisp typography, soft shadows, restrained violet/blue accent, and semantic status colors. Avoid both sterile admin-dashboard density and childish illustrations.

### Suggested tokens

- Font: `Inter` or system fallback (`ui-sans-serif`); optionally `Manrope` for headings if bundled responsibly.
- Background: warm neutral around `#F7F8FC`.
- Surface: `#FFFFFF`; secondary surface around `#F0F2F8`.
- Text: near-black navy around `#182033`; secondary around `#697386`.
- Primary: accessible indigo/violet around `#6255D9`; hover/dark variants must meet contrast.
- Status: Easy green, Learning amber, Hard coral/red, New neutral grey/blue. Never rely on color alone; include text/icon.
- Radius: 10px controls, 14–18px cards/dialogs.
- Spacing: 4px base scale, most layout gaps 16/24/32px.
- Shadows: subtle single elevation for interactive/raised cards.
- Motion: 120–200ms for hover, sheet, and progress transitions; disable nonessential motion with `prefers-reduced-motion`.

### Typography

- Clear hierarchy, compact labels, comfortable body line height.
- Use sentence case for UI labels.
- Terms in practice should be prominent but not oversized on mobile.

### Accessibility

- WCAG 2.2 AA contrast target.
- Semantic HTML before ARIA.
- Complete keyboard flows for import and practice.
- Visible focus rings.
- Form labels and inline error associations.
- Screen-reader announcements for answer feedback and saved changes.

## 28. Suggested Components

### Layout and navigation

- `AppShell`, `Sidebar`, `MobileTopBar`, `BottomNav`, `PageHeader`

### UI primitives

- `Button`, `IconButton`, `Input`, `Textarea`, `Select`, `Combobox`, `Checkbox`
- `Card`, `Badge`, `ProgressBar`, `Tabs`, `Tooltip`
- `Dialog`, `Drawer`, `BottomSheet`, `Toast`, `InlineAlert`, `EmptyState`, `Skeleton`

### Domain components

- `StatCard`, `SetCard`, `VocabularyTable`, `VocabularyCard`, `VocabularyDetail`
- `StatusBadge`, `AccuracyIndicator`, `FilterBar`, `SearchInput`
- `SetDetailsForm`, `StudentCombobox`, `ManualEntryGrid`
- `ImportPastePanel`, `ImportPreviewTable`, `DuplicateResolver`
- `PracticeSourceBuilder`, `ExerciseSelector`, `SessionSizeSelector`
- `ExerciseCard`, `ChoiceExercise`, `TypeWordExercise`, `UnscrambleExercise`
- `AnswerFeedback`, `SessionProgress`, `SessionSummary`, `ReviewWordList`
- `BackupPanel`, `RestorePreview`, `ConfirmDestructiveAction`

Prefer composition over highly configurable “god components.” Business logic belongs in domain services/hooks, not presentation components.

## 29. Recommended Folder Structure

```txt
src/
  app/
    App.tsx
    router.tsx
    providers.tsx
  components/
    ui/
    layout/
  features/
    dashboard/
    library/
    sets/
    students/
    import/
    practice/
    review/
    backup/
  domain/
    models/
    services/
      duplicateDetection.ts
      importParser.ts
      practiceEngine.ts
      reviewEngine.ts
      statistics.ts
    validation/
  db/
    database.ts
    repositories/
    migrations/
    backup.ts
  hooks/
  lib/
    dates.ts
    normalization.ts
    random.ts
  styles/
    globals.css
    tokens.css
  test/
    factories/
    setup.ts
```

Feature folders own page-specific components and hooks. Pure domain services must be testable without React or IndexedDB.

## 30. Recommended Technology Stack

- **React 19 + TypeScript** — component ecosystem and type-safe domain code.
- **Vite** — simple, fast SPA build tooling.
- **React Router** — explicit routes and contextual navigation.
- **Dexie.js + IndexedDB** — versioned, transactional local persistence.
- **TanStack Query** only if it materially simplifies async IndexedDB state; otherwise use focused repository hooks and avoid the dependency.
- **React Hook Form + Zod** — form state and shared runtime validation, especially imports/backups.
- **Tailwind CSS** plus CSS custom-property design tokens — rapid responsive implementation with consistent styling. Use a small internal component layer; do not import a visually generic admin template.
- **Lucide React** — consistent, lightweight icons.
- **date-fns** — date arithmetic and labels.
- **Vitest + React Testing Library** — unit/component tests.
- **fake-indexeddb** — repository tests.
- **Playwright** — a small set of critical end-to-end flows.
- **ESLint + Prettier** — code quality and formatting.

No backend, authentication provider, state management framework, or PWA framework is required initially. Use React state for transient UI, IndexedDB for durable domain state, and small context/providers only for cross-cutting UI state.

## 31. Development Stages

### Stage 1 — Foundation

- Initialize stack, tokens, routing, app shell, error boundary.
- Define domain types, Zod schemas, IndexedDB schema, repositories, migrations.
- Add representative test factories.

### Stage 2 — Vocabulary ingestion

- Set/student CRUD.
- Manual and flexible bulk parser.
- Preview, validation, duplicate resolution, transactional save.
- Empty states.

### Stage 3 — Library and sets

- Master Library search/filter/sort and details editing.
- Sets list/detail and contextual student view.
- Derived statistics.

### Stage 4 — Practice engine

- Source builder, frozen session generation, four exercise types.
- Attempt persistence, immediate feedback, result screen, retry mistakes.

### Stage 5 — Smart Review

- Review scoring, scheduling, Forgotten Words, dashboard recommendations.
- Unit tests using fixed dates and seeded randomness.

### Stage 6 — Data safety and polish

- Backup/export, validated restore, destructive confirmations.
- Responsive/a11y QA, performance check, offline persistence behavior.
- End-to-end tests and acceptance pass.

Each stage should end with working vertical flows, not isolated screens filled with mock data.

## 32. MVP Acceptance Criteria

### Core data

- Data remains after refresh and browser restart in the same browser profile.
- User can create a set with required name and optional student/level/topic.
- User can add/edit/remove vocabulary manually and via pasted tab/dash-separated text.
- Pasted vocabulary parses into an editable preview, including optional context fields.
- Exact duplicates reuse one canonical entry and can belong to multiple sets.
- Translation conflicts require an explicit user choice.

### Library and navigation

- Library search finds case-insensitive matches across term and translation.
- Every specified filter works alone and in combination.
- Entry detail lists every associated set.
- Set cards show required metadata and Open/Practice/Edit/Delete actions.
- Student detail shows associated sets and unique vocabulary.
- Browser back and refresh do not produce broken screens.

### Practice

- A session can be created from every specified source category.
- All four MVP exercise types work and handle small pools gracefully.
- Answers are evaluated with documented normalization.
- Completing a session updates attempts, entry totals, last-practiced date, status, and next review date.
- Results show score, accuracy, and missed entries.
- Practice Mistakes Again creates a session containing only missed entries.

### Review and statistics

- Smart Review returns a deterministic balanced queue for a fixed dataset/time/seed.
- Hard, incorrect, overdue, new, and older entries are prioritized according to the documented algorithm.
- Forgotten excludes never-practiced words and observes the 30-day/overdue rule.
- Dashboard statistics match raw stored data, including zero-attempt states.

### Backup and resilience

- Export produces a valid versioned JSON file containing all required tables.
- Restore rejects invalid data without changing the database.
- Valid Replace restore recreates the exported library and practice history.
- Storage and import failures provide a useful recovery action.

### UX quality

- First use provides a clear path to adding vocabulary.
- All empty states have appropriate copy and an action.
- Layout is usable at 360px mobile width and common desktop widths.
- Primary flows are keyboard accessible with visible focus.
- Status is never communicated by color alone.
- No critical accessibility violations are found by automated checks on primary screens.

## 33. Possible Future Features

- CSV/XLSX import and export.
- Stable file imports such as CSV/XLSX if demand justifies them.
- Additional exercises: Match, Missing Letters, True/False, Flashcards, listening, example sentences.
- Full spaced-repetition algorithm with configurable intervals.
- Per-student and per-set attempt analytics.
- Tags independent of sets, multiple translations, parts of speech, pronunciation, examples, images, and audio.
- Cloud sync and multi-device accounts.
- Teacher/student sharing, assignments, and collaborative libraries.
- PWA installation and explicit offline asset caching.
- Optional AI-assisted definitions/examples only with clear consent and fallback.
- Import adapters for other learning platforms.
- Custom practice presets and adjustable forgotten threshold.
- Archive, bulk actions, undo history, and richer conflict merge tools.
- Localization of the interface.

# DO NOT OVERENGINEER

The first version does **not** need:

- authentication, profiles, roles, or permissions;
- a backend, hosted database, or cloud synchronization;
- payments, subscriptions, billing, or usage quotas;
- social feeds, public profiles, sharing, chat, or real-time collaboration;
- AI-generated content, embeddings, recommendations, or semantic search;
- third-party page scraping or unreliable URL import;
- complex spaced-repetition science before the transparent review algorithm is validated;
- elaborate gamification, streak economies, badges, leaderboards, avatars, or confetti-heavy feedback;
- more than the four defined practice exercises;
- full analytics dashboards or custom report builders;
- drag-and-drop page builders, plugin systems, or generic workflow engines;
- Redux or another global state framework without demonstrated need;
- SSR, microservices, websockets, queues, or server infrastructure;
- a custom design system package detached from the application;
- excessive animations, 3D effects, or decorative interactions that slow practice;
- premature optimization for millions of entries;
- native mobile applications.

The MVP succeeds when it is a genuinely reliable, attractive, and easy vocabulary management + practice tool. Every implementation decision should be judged against that goal.

## 34. Decisions and Assumptions

- **Local-first is intentional:** single-browser persistence is sufficient for MVP, backed by prominent export/restore.
- **IndexedDB is the source of truth:** localStorage is unsuitable for relational, growing practice data.
- **Canonical identity uses term + translation:** this balances duplicate prevention with legitimate multiple meanings.
- **One student per set:** matches the teacher workflow and keeps filtering understandable; a word may still reach multiple students through sets.
- **No standalone Students navigation:** contextual access keeps primary navigation small.
- **Smart Review is deterministic and explainable:** scoring and buckets are easier to test and trust than opaque AI.
- **Practice statistics are global per word in MVP:** session history preserves context, and per-set mastery can be derived later if proven necessary.
- **Restore safety beats feature breadth:** validated Replace is required; Merge must not ship until conflict behavior is thoroughly tested.
