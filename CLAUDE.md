# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**AT Value Tracker** is a web platform for certified athletic trainers (ATs) to document their clinical and operational value, benchmark it against market data, and receive coaching to negotiate better compensation.

**Primary user:** Early-to-mid career certified athletic trainers (1–10 years experience) who know they are underpaid but lack the data and tools to negotiate effectively.

**Strategic goal:** Build as a PM portfolio MVP, then pursue acquisition by an AT-specific EMR company.

## Tech Stack

- **Frontend:** React (single-page application)
- **Styling:** Keep it simple — use a component library (e.g., Tailwind CSS or a pre-built UI kit) to move fast without custom design work
- **State management:** React local state and context (no Redux until complexity demands it)
- **Data persistence (MVP):** Browser localStorage for now; plan for a backend later
- **No backend for MVP** unless a specific feature requires it

## MVP Feature Scope

The app is organized into 5 manual-entry sections:

1. **AT Profile & Credentials** — certification, years of experience, setting, degree level, specializations
2. **Clinical Outcomes** — patient volume, injury prevention metrics, return-to-play rates, outcomes data
3. **Financial & Operational Impact** — cost savings, revenue generated, insurance/billing impact
4. **Operational & Administrative Value** — administrative duties, program management, non-clinical contributions
5. **Market Benchmarking** — three toggleable comparison tracks:
   - *Peer ATs* — salary comparison to similar ATs by setting and experience
   - *Comparable Professions* — PT, OT, SLP salary benchmarks for the same region/setting
   - *Replacement Cost Analysis* — what it would cost to replace the AT with equivalent coverage

## Product Principles

- **Non-technical-founder friendly:** The person directing this build is not an engineer. Avoid jargon in code comments and keep the architecture simple and readable. When proposing approaches, explain tradeoffs in plain language.
- **No over-engineering:** Build only what the MVP needs. Skip abstractions, generic systems, and "nice to haves" until they are explicitly requested.
- **User-facing copy matters:** Athletic trainers are credentialed healthcare professionals who feel undervalued. Tone should be affirming, data-driven, and advocate-forward — never clinical or corporate.
- **Prioritize working software over polish:** Get features functional first; visual refinement comes after the flow works end-to-end.

## Key Domain Concepts

- **BOC** — Board of Certification, the credentialing body for ATs
- **Setting types** — high school, collegiate, professional sports, clinic/outpatient, industrial/occupational, military, performing arts
- **AT vs. PT confusion** — ATs are often conflated with physical therapists; the benchmarking section should clearly distinguish the two while using PT/OT/SLP as comparable professions for salary leverage
- **Replacement cost** — the cost to cover the AT's responsibilities via contracted PT, physician extender, or EMS staffing if the AT left; this is a key negotiation lever
