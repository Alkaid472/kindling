# Kindling 🔥

**Turn a vague goal into three small, concrete first steps.**

Live demo: https://alkaid472.github.io/kindling/

## Problem
People often have a goal ("waste less food", "help my neighbours") but stall because they don't know where to start. Big goals feel heavy; nothing gets done.

## Solution
Kindling asks an AI coach for exactly three small project ideas for your goal. Each idea comes with why it helps, a 3-step plan and a task you can finish in 15 minutes. Save the ones you like to a Spark Board (stored only in your browser) and tick them off when done.

## How AI is used
The browser calls the free, keyless Pollinations text API with a strict JSON prompt. The free tier allows about one request every 45 seconds, so the app queues requests and shows a countdown. If the AI is unavailable, Kindling falls back to built-in sample ideas so the demo always works (or tick "Offline demo mode").

## Run
Open `index.html`, or visit the live demo. No build step, no keys, no server.

## Limitations
- Free AI tier is rate-limited and may be slow.
- Spark Board lives in localStorage on one device.

Built solo for Hackfinity27 (Devfolio, Dec 16–19 2026). MIT licence.
