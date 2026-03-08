# Automation Dashboard

A Next.js 14 app that visualizes Vercel Cron job runs, backed by Firebase Auth and Firestore.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Firebase** (Auth + Firestore)
- **Vercel** (deployment + cron)

## Setup

1. Copy `.env.local.example` to `.env.local` and fill in your Firebase config.
2. Create a Firebase project, enable Auth and Firestore, add a web app, and create a service account key.
3. Deploy Firestore rules: `firebase deploy --only firestore:rules`
4. Set `CRON_SECRET` in Vercel (e.g. `openssl rand -hex 32`).

## Development

```bash
npm install
npm run dev
```

## Deployment

Deploy to Vercel and configure environment variables. Cron jobs run on the schedule defined in `vercel.json`.
