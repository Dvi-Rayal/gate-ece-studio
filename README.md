# GATE ECE studio

A 3D study site for the GATE Electronics and Communication (EC) paper. It runs entirely in the browser: no build step, no server, no AI.

**Open the site:** <https://dvi-rayal.github.io/gate-ece-studio/>

## What is inside

- 65 topics in 9 subjects, with a 3D model or lab for most of them
- 2,008 formulas shown as raised 3D letters, with search, stars and a quiz mode
- A checklist of 398 subtopics that follows the GATE 2027 EC syllabus
- Practice questions, timed sprints, a mistake book and revision cards
- A built-in study helper that explains subtopics, finds formulas, quizzes, plans and calculates
- YouTube lectures for each topic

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

Three.js, KaTeX and the fonts load from public CDNs. Progress is saved in the browser's local storage.

Add new formulas and subtopics at the end of a topic's list. Stars and ticks are saved by position, so inserting in the middle would shift them.
