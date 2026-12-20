# Midterm Survival — Study Hub

A static, mobile-friendly English Writing practice quiz with 75 multiple-choice questions across five sections, instant explanations, XP, streaks, retries, and two collectible rewards.

## Publish with GitHub Pages
1. Extract this ZIP.
2. Create a new public repository on GitHub (for example, midterm-survival).
3. Upload the extracted files at the repository root, not the ZIP itself. Commit the changes.
4. In the repository, go to Settings > Pages. Select Deploy from a branch, main, and /(root); save.
5. Once Pages deploys, open the URL shown under Settings > Pages.

For updates, edit the corresponding file and commit it. The Pages address stays the same unless you change the repository name or domain.

## Editing
- index.html: page structure and main styles
- questions.js: all 75 questions, options, answers and explanations
- quiz.js: section progress, XP, streaks and quiz interaction
- rewards.js and rewards.css: reward logic, demo, and character styles

To preview the rewards, append ?demo=rewards to your hosted URL.

Quiz progress is stored in each visitor's browser. It does not automatically move between different domains. No backend is required for local quiz practice; optional progress sharing uses the existing Supabase project.


## Optional class tracking
The quiz keeps its existing browser-local progress. Students can voluntarily share an alias and their progress with the administrator; no login is required for students. The private admin dashboard is at admin.html. Its Supabase Auth login is separate from GitHub. Only a server-authorized administrator can read records; the public browser key cannot read submissions. Scores are self-reported and should not be used as official grades. Stopping sharing stops future sync, but previously submitted records remain.

## Five-subject hub
The homepage now lists five subjects (Code of Conduct excluded). Applied Academic Writing is at writing.html and uses the original quiz data, progress key, optional sharing and rewards. Introduction to Digital Marketing is at marketing.html: 60 original practice questions across four weeks, with separate browser-local progress and rewards. The other three subjects are marked as awaiting study materials. The old ?demo=rewards URL redirects to the Writing rewards demo. The dashboard can switch between Writing and Digital Marketing. Each subject has its own optional nickname-sharing consent and separate Supabase progress table.
