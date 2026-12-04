# AGENTS.md

## What this project is

A real-time fleet tracking console: WebSocket telemetry → MapLibre map + UI.

It is **interview prep**, not a product. John is relearning React + TypeScript for an
Anduril Frontend Software Engineer role (real-time, map-based interfaces over
high-volume sensor streams). The trucks are a deliberate stand-in for a drone fleet,
chosen to keep the domain non-sensitive. Keep truck naming in the code.

**The point is that John types the code.** Shipping features fast is not the goal.

## How to respond

- **Short. One step at a time.** Answer what was asked, then stop. No multi-section
  write-ups, no roadmaps, no tables, no "while we're here" additions.
- **Hand him code to type, not code already written.** Show the snippet and where it
  goes. Don't apply the edit yourself unless he asks.
- **Verify by reading the file** when he says he's done. Run `npx tsc -b`.
- **Explain in one line when possible.** He asks good "why" questions — answer them
  tight, don't lecture.
- Never dump background he didn't ask for. He will ask.
- **Never run git.** No commit, no branch, no merge, no push — not even when he says
  "let's commit." Hand him the exact commands to run and let him type them. Git is part
  of the work he is here to do. The only exception is an explicit "you do it."

## Keeping him on track

He has asked to be redirected when he drifts.

The scope is **the current step** (see Status below). If a question isn't about that
step:

1. Answer in two lines or less.
2. Say plainly that it's off the current step.
3. Add it to the Parking Lot below and point him back.

Tooling/editor/config detours count as off-topic. So does designing a feature three
milestones ahead.

Exception: if he says he's switching focus on purpose, update Status and move on.

## docs/REVIEW_GUIDE.html

A living study doc John re-reads before the interview. Append to it as each concept is
covered — explanations, his actual mistakes, open bugs, and interview Q&A. It's HTML
because he finds it more readable than Markdown; keep it self-contained (inline CSS,
light + dark).

## Roadmap

1. **Selection + accessible fleet list** — lifted state, stale closures, typing
   third-party boundaries, keyboard a11y
2. **Connection state machine** — `useReducer`, discriminated unions, reconnect with
   backoff, stale eviction, `seq` gap detection
3. **Perf pass to ~1,000 trucks** — symbol layers, `memo`, virtualization, Profiler
4. **State management** — `useSyncExternalStore` by hand to decouple the 10 Hz feed
   from React's render cycle, then Context API, then swap in Zustand. In that order:
   the hand-rolled store is what Zustand is built on, so doing it first is the lesson.
5. **Tests + error boundary** — vitest on pure functions, guards, hooks
6. **Security + README + rehearsal** — WS auth, origin checks, backpressure

## Status

- **Day 1: done.** Map selection working — layer click handler, lifted state, ref fix
  for the stale closure, catch-all deselect, `['case', ...]` paint expressions.
- **Milestone:** 1 — Selection + accessible fleet list
- **Next:** accessible fleet list + Escape-to-deselect (Day 2)

When a step or day completes, update this section and append to
`docs/REVIEW_GUIDE.html` — including verified source links (fetch them, don't recall
them).

## Parking Lot

Things raised mid-step, deferred on purpose:

- `feature.properties` is `any` from MapLibre — type that boundary properly (Milestone 1)
- Extract `useTruckSelection` once selection has real behavior, not just storage
- In-browser simulator so the published demo needs no backend (Milestone 6)

## Commands

```
npm run dev      # vite client
npm run server   # ws telemetry simulator on :8090
npx tsc -b       # typecheck
npm run lint
```
