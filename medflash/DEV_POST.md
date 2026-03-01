---
title: "MedFlash — I Built a Community Flashcard Platform for Health Students Because We're All Making the Same Cards Alone"
published: true
tags: devchallenge, weekendchallenge, react, education
---

My roommate is in her third year of medicine.

Two weeks ago, I watched her spend four hours building Anki cards for her cardiology exam. The next morning, her classmate sent her a message: *"Hey, I made some cardiology cards, want to share?"*

Four hours. Duplicated. For the same exam.

I asked her if this happens often. She laughed. "This is just how it works. Everyone makes their own cards."

I'm a computer science student. To me, that's not "just how it works." That's a solved problem waiting to happen. I spent the weekend building **MedFlash**.

---

## What I Built

**MedFlash** is a community-driven flashcard platform specifically for medical and health science students — where cards are created once, shared with the entire community, and surfaced by peer voting.

> **Live demo**: [your-link-here]
> **GitHub**: [github.com/your-username/medflash](https://github.com/your-username/medflash)

---

## The Community

Medical, nursing, pharmacy, dentistry, physiotherapy, and allied health students. A community that is:

- **Time-pressured**: A single pharmacology exam can cover hundreds of drug mechanisms
- **Collaborative by nature**: Study groups and shared notes are already cultural norms
- **Underserved by existing tools**: Anki is powerful but isolated. Quizlet is generic. Nothing is truly community-first.

---

## What It Does

### 📚 Community Library
Browse shared cards filtered by subject (Cardiology, Pharmacology, Anatomy, Pathology, Microbiology...) and difficulty. Upvote what you find most useful — the community curates its own quality.

### 🧠 Study Mode
Click "Study" on any selection. Cards are shown face-down, you flip them on click, then rate your confidence: **Again / Hard / Good / Easy** — the self-rating loop that powers spaced repetition. Your review count is tracked per card.

### 🏆 Leaderboard
Most-voted cards and top contributors — a little friendly competition encourages more students to add quality content.

### ➕ Contribute
Anyone can add a card: subject, difficulty, question, answer, tags. Instantly visible to the entire community.

---

## Demo

![Browse View](./screenshots/browse.png)
*Community library with subject filters and voting*

![Study Mode](./screenshots/study.png)
*Card flip animation and self-rating*

![Leaderboard](./screenshots/leaderboard.png)
*Top cards and contributors*

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Typography | Crimson Pro (editorial serif) + JetBrains Mono |
| Theme | Warm off-white, editorial aesthetic |
| State | `useState` — in-memory demo, Supabase-ready |

---

## Design Philosophy

I deliberately moved away from the typical "student app" aesthetic. Medical school is high-stakes and demands focus. The design draws from editorial and clinical aesthetics: warm off-white background, near-black typography, single gold accent (`#c8a96e`).

Study mode uses a dark card face — a contrast that signals: *you are in focus mode now.*

---

## What's Next

- Supabase backend — real shared community data
- True SM-2 spaced repetition algorithm
- Image support — histology slides, ECGs, X-rays
- Exam mode — timed 50-question sessions
- Anki export

---

## Reflection

The most valuable thing I learned: good software design and good pedagogy share the same goal — reducing cognitive load and surfacing what matters most.

Medical students already help each other. MedFlash just gives that instinct a better home.

---

*Submitted for the DEV Weekend Challenge — "Build for Your Community"*

**GitHub**: [github.com/your-username/medflash](https://github.com/your-username/medflash)

`#react` `#javascript` `#education` `#healthtech` `#devchallenge` `#weekendchallenge`
