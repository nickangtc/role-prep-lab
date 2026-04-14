# role-prep-lab plan

## Product goal

A focused, motivating fullstack interview prep app for high-agency technical roles.

It should help Nick:
- understand what each role is really about
- learn the highest-value concepts and skills fast
- practice interview questions and case-style reasoning
- use built-in AI grounded in the exact role materials currently being viewed
- add more roles over time without reworking the app structure

## Principles

- Minimal UI, high signal
- Server-side AI only, using env vars
- Content-first and extensible
- Delightful but not noisy
- Great defaults for two roles, easy to add five more

## MVP scope

### Core UX
- Dashboard of role packets
- Per-role prep workspace
- Tabs or sections for:
  - Overview
  - Curriculum
  - Interview bank
  - Company notes
  - Ask AI
- Progress markers per module
- "Start here" guided path

### Content model
- Role packet metadata
- Curriculum modules
- Flashcard-like concept prompts
- Interview question bank
- Company-specific prep notes
- All stored as local JSON/MD files

### AI
- Server route using OpenAI API key from env
- Model selector, OpenAI-only for now
- Context-aware Ask AI grounded in current role + current section content
- No secrets in frontend

### Seed content
- OpenAI AI Deployment Engineer, Startups
- Sierra Software Engineer, Agent

## Architecture
- Next.js app router
- Server actions or route handlers for AI
- Local content in `content/roles/...`
- Small lib layer for loading role packets and building AI context

## Stretch goals after MVP
- Mock interview mode
- Spaced repetition queue
- Comparison view across roles
- Import new job posting URL into draft role packet
- Notes and personal story bank
- Resume tailoring workspace

## Safety
- Public repo
- `.env.local` only for secrets
- clear setup docs
