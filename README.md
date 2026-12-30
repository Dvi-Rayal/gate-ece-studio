# GATE ECE studio

A 3D study site for the GATE Electronics and Communication (EC) paper. It is a plain website with no build step and no AI. Signing in is optional and uses Firebase to keep each person's progress online.

**Open the site:** <https://dvi-rayal.github.io/gate-ece-studio/>

## What is inside

- 65 topics in 9 subjects, with a 3D model or lab for most of them
- 2,008 formulas shown as raised 3D letters, with search, stars and a quiz mode
- A checklist of 398 subtopics that follows the GATE 2027 EC syllabus
- Practice questions, timed sprints, a mistake book and revision cards
- A built-in study helper that explains subtopics, finds formulas, quizzes, plans and calculates
- YouTube lectures for each topic
- Profiles with Google sign-in, so progress follows you to any device
- A leaderboard with a 3D podium: this week, all time and quiz scores
- A daily question, "Did you learn anything new?", with a private diary of the answers

## Run it

The site loads one data file, so open it through a small local server rather than by double-clicking `index.html`:

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page, styles and the loading screen |
| `cursors.css` | Mouse pointers, rendered from 3D models |
| `boot-*.webp` | Loading screen pictures for each board colour, LEDs off and on |
| `app.js` | Pages, progress, quizzes, checklist and the helper's replies |
| `data.js` | Subjects, topics, questions and videos |
| `formulas.js` | All formulas, in LaTeX |
| `formulas3d.json` | Letter outlines of the same formulas for the 3D view |
| `subs.js`, `notes.js` | Subtopics and a short note for each, in the same order |
| `bot.js` | The helper's search, calculators and solvers |
| `stage.js`, `labs3d.js`, `f3d.js` | 3D scenes, labs, formula tiles and tick boxes |
| `sims.js` | Flat plots |
| `cloud.js` | Google sign-in, saving and the leaderboard data |
| `podium.js` | 3D podium and badges |
| `avatars.webp` | Pictures of the 12 badges |
| `firestore.rules` | Privacy rules, the same text that is set in Firebase |

Three.js, KaTeX and the fonts load from public CDNs.

## Where progress is saved

Without signing in, progress stays in the browser's local storage. After signing in with Google, it is also saved in Cloud Firestore:

- `users/{uid}` holds everything: ticks, answers, cards, stars, notes, diary and settings. Only that person can read it through the site. The project's owner can see it in the Firebase console.
- `board/{uid}` holds only what the leaderboard shows: name, badge, points, topic count, quiz score, streak and the last active day. Anyone signed in can read it. A person can hide themselves from the leaderboard or delete their profile.

Ticks are self-reported, so the Quiz tab is the fairest comparison.

The values at the top of `cloud.js` only identify the Firebase project and are meant to be public. The rules in `firestore.rules` protect the data. To run your own copy, create a Firebase project, turn on Google sign-in, publish those rules, add your site under Authorised domains and replace the values.

Add new formulas and subtopics at the end of a topic's list. Stars and ticks are saved by position, so inserting in the middle would shift them.
