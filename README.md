# FitLog — Workout Library

FitLog is a responsive gym companion for browsing workouts, saving lifts for later, and tracking today's training plan.

## Technologies

- Next.js App Router and React
- TypeScript
- Tailwind CSS and custom responsive styles
- Lucide icons
- Browser localStorage for training data

## Features

- Browse twelve workouts from the FitLog API in a responsive card grid
- Sort workouts by duration, calories or rating
- Open workout details with equipment, difficulty, sets, reps and instructions
- Add up to five lifts to today's plan and save workouts for later
- View live plan metrics, mark lifts done and remove entries
- Receive toast feedback and retain selections across reloads
- Use keyboard navigation and access a custom not-found page

## Run locally

Use Node.js 22.18 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Verification

```bash
npm test
npm run build
npm start
```

The production server also defaults to http://localhost:3000.

## Data and deployment

The server fetches workouts from the primary FitLog API and tries the alternative endpoint if the primary fails. An internet connection is required to load workout data and images. Plan and saved IDs are stored in the browser on the current device.

Deploy to a Next.js-compatible host such as Vercel using the default build settings. No environment variables are required.

