# Houseplant Doctor

Houseplant Doctor is my submission for the Thinkly Labs software engineering assignment.

It is a topic-specific chatbot built around indoor plant care. Instead of behaving like a generic chat wrapper, the product is designed to feel like a small plant clinic: users arrive with a symptom, the interface guides them toward the right details, and the answers stay tightly scoped to plant-care diagnosis and next steps.

## Live Product

Live app: https://thinkly-assign.vercel.app

## Why I Picked This Topic

I chose houseplant care because it naturally fits a focused chatbot experience.

Most users do not come in asking broad questions. They usually have a very specific issue:

- my monstera leaves are turning yellow
- my peace lily keeps drooping
- my pothos has brown tips
- I need a low-maintenance plant for a low-light room

That makes it a strong product-design problem as much as an AI problem. A good experience here depends on how the chatbot is presented, how users are guided, and how the UI helps them ask better questions.

## What I Built

The project includes:

- a focused chatbot for indoor plant care
- a responsive React + Vite frontend
- a custom visual style that fits the topic instead of using a generic chat layout
- prompt suggestions to help users start quickly
- loading, reset, and fallback states
- a curated houseplant knowledge base for common plants and symptoms
- a serverless AI route deployed on Vercel
- Groq integration for live model responses
- a local clinic fallback so the product still works if the AI route is unavailable

## Frontend Thinking

A big part of the assignment was the experience around the chatbot, so I treated the UI as part of the product rather than as a wrapper around an API call.

Some of the decisions I made:

- the first screen immediately explains the topic and the kind of questions the bot is good at
- prompt chips reduce blank-page friction and help users explore the product quickly
- the interface highlights plant names and diagnosis context so answers feel grounded
- the app includes loading feedback while the response is being generated
- the app handles failure gracefully by falling back to a local knowledge base instead of showing a broken state
- the layout is responsive and works across desktop and mobile

## How the Chatbot Works

When a user submits a question, the app first checks the local plant-care knowledge base for relevant plant and symptom context. That context is then passed to the model with instructions to stay within scope, avoid generic answers, and ask for missing details when the diagnosis is uncertain.

This keeps the chatbot narrow and purpose-built rather than acting like a general assistant.

If the live AI route is unavailable, the app falls back to the embedded plant clinic logic so the experience remains functional.

## Stack

- React
- Vite
- plain CSS
- Vercel serverless functions
- Groq API via the OpenAI JavaScript SDK

## Local Development

Install dependencies:

```bash
npm install
```

Run the frontend only:

```bash
npm run dev
```

Run the full app with the serverless AI route locally:

```bash
vercel dev
```

## Environment Variables

Set these locally in a `.env` file and in Vercel project settings:

```bash
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-20b
```

## Build

```bash
npm run build
```

## Submission Notes

This README is intentionally short and focused on the things the assignment asked for:

- what I built
- why I chose this topic
- how the chatbot experience was designed
- the live deployed link

If needed, this repo can also be paired with:

- a public GitHub repository link
- a short Loom walkthrough of the build process
