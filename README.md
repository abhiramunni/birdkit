# BirdKit — Dawn Chorus, Identified

A single-file web app for beginner birders in the Western Ghats, Bengaluru
and the Nilgiris. Spot a bird, answer four plain questions, and BirdKit
narrows it down from a 20-bird field guide.

**Live:** https://abhiramunni.github.io/birdkit/

## What it does

- **Identify** — size, main colour, place and behaviour score all 20 birds;
  best matches first with call and field tip.
- **Field guide** — 20 common birds (Malabar Whistling Thrush to Indian
  Peafowl) with size, colours, habitat, call mnemonic and a plain-language
  tip. Search by name, colour or call; filter by habitat.
- **Life list** — tap "I have seen this" to build your list; copy it anywhere.
- **Sighting log** — bird, place, count and note, with totals for sightings,
  individual birds and species. Two sample sightings included, removable.
- **Dawn walk planner** — enter tomorrow's sunrise; BirdKit works backwards
  to wake-up, leaving and settling times, plus an 8-item kit checklist.
- **Call quiz** — 8 "whose call is that?" rounds with explanations and a
  saved best score.
- **Guides** — 6 plain-language notes for new birders.

## Design

Warm editorial palette (ivory paper, espresso ink, bronze/gold/terracotta),
Fraunces + Inter, cinematic tap-to-skip intro (quick on return visits),
3-step onboarding coach, AI-generated dawn photography with slow Ken Burns
drift, field-journal layout with a binocular viewfinder panel.

## Tech

One self-contained `index.html` (plus two photos). No backend, no signup.
All data lives in `localStorage` on your device.

## QA

`qa-test.js` — 61 headless jsdom assertions covering identification scoring,
search/filter, life-list toggles, sighting log maths, dawn-plan times,
kit checklist, the full call quiz and persistence. All passing; `node
--check` clean; zero uncaught JS errors.

## Licence

MIT — see `LICENSE`.
