# role-prep-lab

Focused interview prep for ambitious technical roles.

## What it is

A minimal fullstack app for preparing deeply for specific roles.

Each role gets a prep packet with:
- role summary and scorecard
- curriculum modules
- interview question bank
- company-specific notes
- short prep plan
- built-in Ask AI grounded in the role packet you are viewing

## Why it exists

Most interview prep is scattered, generic, and hard to extend.
This project is designed for a small number of high-value roles at a time, with strong signal density and an extensible content model for adding more roles over time.

## Stack

- Next.js
- React
- Tailwind CSS
- OpenAI server-side API integration

## Setup

1. Install dependencies

```bash
npm install
```

2. Create local env

```bash
cp .env.example .env.local
```

3. Add your server-side API key to `.env.local`

```bash
OPENAI_API_KEY=...
```

4. Run the app

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Security

- Do not commit `.env.local`
- The OpenAI key is used only server-side
- No frontend secret input is required

## Current seeded roles

- OpenAI, AI Deployment Engineer, Startups
- Sierra, Software Engineer, Agent

## Extending with more roles

Add a new role packet in `src/seed/` and include it in `src/lib/roles.ts`.

## Next ideas

- richer role packet import flow
- mock interview mode
- notes and story bank
- spaced repetition
- resume tailoring
