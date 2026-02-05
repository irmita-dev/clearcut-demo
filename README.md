# CLEARCUT (DEMO)

CLEARCUT is an interactive demo that explores a different way of evaluating engineers in an AI-native world.

Instead of measuring performance under artificial conditions, it focuses on making **reasoning, trade-offs, and AI usage visible** — the things that actually matter in real engineering work.

This repository contains a **demonstration**, not a production product.

**For deeper context and design decisions, see the documentation in `/docs`.**

**Live Demo:** https://clearcut-demo.netlify.app/

---

## Why This Exists

Across the tech industry, technical hiring increasingly fails to reflect how engineering work is actually done.

In real work:
- requirements are incomplete or evolving
- trade-offs matter more than perfect solutions
- time and risk shape decisions
- AI is part of everyday problem-solving

In interviews:
- problems are artificially clean
- decision-making stays hidden
- AI is banned or ignored
- output is rewarded over judgment

This mismatch creates weak hiring signals —  
costly for companies and deeply frustrating for candidates.

CLEARCUT exists to make that gap visible.

---

## What This Demo Demonstrates

CLEARCUT walks through a complete, end-to-end concept:

1. **The Problem**  
   Why modern technical interviews are misaligned with real engineering work.

2. **The Task**  
   A deliberately incomplete, realistic scenario designed to surface judgment, scope control, and trade-offs.

3. **AI Usage Logs**  
   Examples of different AI interaction patterns — without ranking, scoring, or judgment.

4. **Hiring Report**  
   A narrative, decision-focused summary that highlights signal instead of performance metrics.

5. **Try It**  
   A short, interactive experience where visitors can explore the approach themselves.

No data is stored.  
Nothing is evaluated.  
There are no correct or incorrect answers.

---

## What This Demo Is — and Isn’t

**CLEARCUT is:**
- a proof of concept
- a product-thinking exercise
- a demonstration of AI-augmented engineering workflows
- a conversation starter about hiring signals

**CLEARCUT is not:**
- a hiring platform
- a coding test
- an automated scoring system
- a production-ready service

---

## Design Principles

- **Visibility over performance**  
  Decisions and trade-offs matter more than polished output.

- **Fairness by design**  
  No ranking, no hidden scores, no “gotcha” evaluation.

- **AI as a legitimate tool**  
  AI usage is observed as part of real work, not treated as cheating.

- **Minimalism**  
  No backend, no database, no accounts, no tracking, no over-engineering.

---

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- React Router
- Vitest (minimal tests)

The demo is fully static and designed for simple deployment (e.g. Netlify).

---

## Project Status / Scope

CLEARCUT is intentionally **feature-complete as a demo**.

The scope is deliberately limited to:
- static content and client-side interaction
- simulated workflows instead of real assessments
- narrative signal exploration rather than automation

### Included
- fully implemented demo flow (Problem → Task → AI Usage → Hiring Report → Try It)
- local-only state and demo counter
- accessible, test-covered core interactions
- UI polish focused on clarity and reading flow

### Intentionally Out of Scope
- user accounts or authentication
- persistence, databases, or backend services
- analytics, tracking, or data collection
- scoring, ranking, or automated evaluation
- optimization for scale or production usage

These exclusions are **intentional design decisions**, not missing features.

CLEARCUT is not meant to grow into a platform —  
it is meant to stay small, readable, and opinionated. It is clear DEMO.

---

## Building for Deployment

npm run build

Deploy the dist/ folder or connect the repository directly to a static hosting provider.

---

## About the Demo Counter

The “Try It” page includes a small local counter:

- starts at a predefined value
- increments when the demo is entered
- stored in localStorage only
- no personal data, no identifiers, no analytics

**This is intentionally approximate and privacy-safe.**

---

## License

MIT License.

You are free to explore, fork, and learn from this project.

---

## Final Note

**CLEARCUT does not claim to solve hiring.**

It exists to make a broken signal visible —
and to start a more honest conversation about how we evaluate people in modern engineering roles.

---

MIT License

Copyright (c) 2026 Irmita-dev

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

**For deeper context and design decisions, see the documentation in `/docs`.**

---

## Running the Demo Locally

```bash
npm install
npm run dev
