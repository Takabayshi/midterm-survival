# Midterm Survival — Study Hub

A static, mobile-friendly English Writing practice quiz with 90 multiple-choice Academic Writing questions across six sections, instant explanations, XP, streaks, retries, and original subject collectibles.

## Publish with GitHub Pages
1. Extract this ZIP.
2. Create a new public repository on GitHub (for example, midterm-survival).
3. Upload the extracted files at the repository root, not the ZIP itself. Commit the changes.
4. In the repository, go to Settings > Pages. Select Deploy from a branch, main, and /(root); save.
5. Once Pages deploys, open the URL shown under Settings > Pages.

For updates, edit the corresponding file and commit it. The Pages address stays the same unless you change the repository name or domain.

## Editing
- index.html: page structure and main styles
- questions.js: all 90 Academic Writing questions, options, answers and explanations
- quiz.js: section progress, XP, streaks and quiz interaction
- rewards.js and rewards.css: reward logic, demo, and character styles

To preview the rewards, append ?demo=rewards to your hosted URL.

Quiz progress is stored in each visitor's browser. It does not automatically move between different domains. No backend is required for local quiz practice; optional progress sharing uses the existing Supabase project.


## Optional class tracking
The quiz keeps its existing browser-local progress. Students can voluntarily share an alias and their progress with the administrator; no login is required for students. The private admin dashboard is at admin.html. Its Supabase Auth login is separate from GitHub. Only a server-authorized administrator can read records; the public browser key cannot read submissions. Scores are self-reported and should not be used as official grades. Stopping sharing stops future sync, but previously submitted records remain.

## Five-subject hub
The homepage now lists five subjects (Code of Conduct excluded). Applied Academic Writing is at writing.html and uses the original quiz data, progress key, optional sharing and rewards. Introduction to Digital Marketing is at marketing.html: 60 original practice questions across four weeks, with separate browser-local progress and rewards. The other three subjects are marked as awaiting study materials. The old ?demo=rewards URL redirects to the collection preview. The dashboard can switch between Writing and Digital Marketing. Each subject has its own optional nickname-sharing consent and separate Supabase progress table.


## Collectibles
The shared collection shelf at collection.html derives unlocks from completed sections in the existing browser-local quiz records. Each fully completed subject unlocks one original figure, regardless of score; finishing all five reveals the secret figure. Retrying sections preserves best scores and the collectible. No separate reward data or login is required. The three unpublished subjects must be configured in collection.js with their actual progress keys, section counts, questions per section, and page links when their quizzes are added. The demo displays the five regular figures as a preview, never edits progress, and does not reveal the secret unless it is earned. Admin reports show the per-subject collectible; the entire collection is local to the browser.


### Little Wanderers series
Each subject earns a sealed blind box based on original quiz completion data. Open it on the collection shelf to reveal an original illustrated art toy and short character story. The rare box becomes available only after all five subjects are complete. Opened boxes are stored in `midterm-survival-opened-collectibles-v1` in browser local storage; no quiz progress is modified. The preview shows the five regular figures without changing real unlocks. Artwork is an original generated contact sheet, delivered as a compressed WebP asset. Like the quizzes, this is a local practice experience, not a server-validated competition.


## Study modes and hints
The hub displays five subjects first. Writing and Marketing now use `study-quiz.js` with 8 curated questions per section in Easy mode and 15 original questions in Hard mode. Original Hard-mode storage keys and full quiz records are preserved; Easy mode has independent browser-local records. Every question has a simple hint and optional example, and new mistakes can be reviewed after a section. The original records did not store individual mistakes, so historical mistakes are not reconstructed. Hard mode earns collectibles, and Easy mode is for shorter revision. `theme.js` remembers the light/dark choice. The admin can select each subject and mode; voluntary Easy sharing uses a separate consent setting and the existing Supabase project’s `easy_quiz_progress` table. Existing Hard sharing settings and tables remain unchanged. Scores are self-reported practice scores, not official grades.

## Problem and solution paragraphs update
Writing now has six sections (48 Easy / 90 Hard questions). The new sixth lesson includes problem, causes, effects, solutions, paragraph structure, linking expressions and grammar patterns. Existing section IDs and scores are maintained, and already opened Writing collectibles remain available. The revised database checks accept both original five-section and new six-section submissions.

## Admin Center redesign
The private dashboard at `admin.html` now loads all six published subject-mode cohorts, displays weighted accuracy (recorded correct divided by recorded answers), completion and current score statistics, and supports filters, pagination, section breakdowns, anonymous question insights and CSV exports. Metrics count shared browser/subject/mode records, not unique students. Each view is limited to the latest 1,000 records; unavailable cohorts are excluded and identified. Regular and Gold Edition eligibility is derived from reported completion; actual XP, claim status, and Secret eligibility remain local and are not inferred. The activity list shows last sync times, not live visits or a full event history. All existing Supabase auth, data policies, and optional sharing behavior are unchanged.
