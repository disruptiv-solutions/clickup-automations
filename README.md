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

## Drive → ClickUp Automation

When a new file is added to a Google Drive folder, a task is created in a ClickUp list.

**Setup:**
1. Enable **Google Drive API** in [Google Cloud Console](https://console.cloud.google.com) (same project as Firebase).
2. Use your Firebase service account JSON for `GOOGLE_SERVICE_ACCOUNT` (or create a separate one).
3. Share your Drive folder with the service account email (e.g. `xxx@project.iam.gserviceaccount.com`) as Editor. Use `root` for My Drive root, or a folder ID from the folder URL.
4. Get your ClickUp API token from [ClickUp Settings → Apps](https://app.clickup.com/settings/apps).
5. Get the list ID from the ClickUp list URL or via the API.
6. Set `GOOGLE_DRIVE_FOLDER_ID`, `CLICKUP_LIST_ID`, and `CLICKUP_API_TOKEN` in Vercel.

The cron runs daily at 9:00 UTC. New files from the last 7 days are checked; each new file creates one ClickUp task with the file name and a link.

## Deployment

Deploy to Vercel and configure environment variables. Cron jobs run on the schedule defined in `vercel.json`.
