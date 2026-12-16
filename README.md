# Macro I final exam trainer

A static study site for the JEB114 Macroeconomics I final exam (IES FSV UK, winter 2026/27), built from the course lectures, seminars and the mock final.

It is organised around the seven question types of the exam rather than around chapters:

| Exam question | Points | Where to practise |
| --- | --- | --- |
| Q1 short theory answers | 15 | Explain (self-marked against model answers) |
| Q2 derive a model equation | 15 | Derivations (step-by-step reveal) |
| Q3 draw growth-model paths after a shock | 12 | Graphs (predict the path, then compare with a simulation) |
| Q4 growth accounting | 7 | Derivations + Calculations |
| Q5 Phillips curve paths | 15 | Graphs |
| Q6 money calculations | 10 | Calculations (random numbers, worked solutions) |
| Q7 labour market | 16 | Calculations + Explain |

Plus condensed topic notes, flashcards with spaced repetition, a formula sheet, the official mock with full solutions and a generator of new timed mocks in the same 7-question blueprint. Progress is kept in the browser's localStorage.

## Run it

No build step. Open `index.html` through any static server, e.g. `python3 -m http.server`, or publish the repository with GitHub Pages (Settings → Pages → deploy from branch, root folder).

## Files

- `js/notes.js` topic notes
- `js/bank.js` short-answer questions, derivations, flashcards, graph scenarios
- `js/calc.js` randomised calculation drills
- `js/exams.js` official mock (solved) and the mock generator
- `js/sim.js` model simulations (Solow, R&D, Phillips curve, bathtub) and the SVG chart
- `js/app.js` routing, storage and views
