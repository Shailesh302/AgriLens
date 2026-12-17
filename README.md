# AgriLens

See the Signs. Understand Your Crops.

AgriLens is an educational web app for exploring crop symptoms and documented disease information. A person picks a crop, selects one or more symptoms, and sees disease records from the dataset that actually list those symptoms. Results are symptom overlaps with relevance labels. They are not a diagnosis and they are not probabilities.

## Stack

- React, Vite, Tailwind CSS, React Router, Axios, Lucide
- Node.js, Express, Mongoose
- Optional MongoDB Atlas and Google Gemini
- Demo mode uses `server/data/dataset.json` when those services are not configured
- Multilingual UI (English, Hindi, Marathi), browser Text-to-Speech (`window.speechSynthesis`), and `localStorage` Saved Guides & Recently Viewed history

## Run locally

Install Node.js 18 or newer, then:

```bash
cd server
npm install
npm run verify
npm run dev
```

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` to http://localhost:5000.

Copy `server/.env.example` to `server/.env` only if you have credentials:

- `MONGO_URI` — MongoDB Atlas connection string. If it is empty or the database cannot be reached, the API stays on the JSON dataset.
- `GEMINI_API_KEY` — Google Gemini key, kept on the server. If it is empty, or Gemini fails, the assistant answers from the dataset only.
- `GEMINI_MODEL` — defaults to `gemini-2.5-flash`
- `CLIENT_ORIGIN` — CORS origin for a deployed frontend

For a production frontend build, set `VITE_API_URL` to the public API origin before `npm run build`.

## Demo path

1. Open the landing page and choose **Check Symptoms** or the rice example.
2. Select **Rice**, then **Brown spots** and **Wilting**.
3. Choose **Find Relevant Information**.
4. Brown spot of rice should lead the list as a relevant symptom match, with blast and sheath blight lower because only one selected symptom is documented for them.
5. Open a disease page for prevention notes and source links.
6. Try **Holes in leaves** on rice. The library should say there is no documented disease match.

## API

- `GET /api/health`
- `GET /api/crops`
- `GET /api/crops/:id`
- `GET /api/symptoms`
- `GET /api/diseases`
- `GET /api/diseases/:id`
- `POST /api/diseases/search` with `{ "cropId": "rice", "symptoms": ["brown-spots", "wilting"] }`
- `POST /api/assistant` with `{ "message": "...", "cropId": "rice" }`
- `GET /api/sources`

Matching score, used only for ordering and labels:

`overlap = number of selected symptoms documented for the disease / number of selected symptoms`

## Data limits

The dataset is small on purpose. Rice notes follow IRRI fact sheets. Wheat notes follow FAO and CIMMYT. Tomato notes follow TNAU and an ICAR-IIHR late-blight article. Cotton notes follow ICAR-CICR guides. Chilli notes follow TNAU and ICAR-CCARI. Pesticide rates are not copied into the app. If a page did not support a management step, the record says so instead of inventing one.

## Deploy

- Frontend: Vercel, with the project root set to `client`. `vercel.json` rewrites routes to `index.html`.
- Backend: Render, with the root set to `server` and start command `npm start`.
- Database: MongoDB Atlas through `MONGO_URI`. Leave it unset to keep demo mode.

## Problem, solution, and limits

Farmers and students often see a symptom and need a careful explanation, not a fake certainty score. AgriLens shows only diseases that share the selected symptoms, labels the size of that overlap, and links the institutional source.

It cannot see the plant, confirm a pathogen, or replace a local agricultural officer. One symptom is labelled “More Information Needed” because many diseases share it. Holes in leaves currently have no disease record, because the library does not treat insect chewing as a disease.
