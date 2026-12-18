# AILegalChatbot ⚖️

An AI legal assistant for Pakistan. Ask about the Constitution, criminal procedure, tenancy, family law or company registration and get clear answers in English or Urdu, with pointers to the relevant law.

> AILegalChatbot supports legal research. It does not provide formal legal advice or replace a qualified advocate.

**Live site:** https://harisjamal28.github.io/legal-chatbot/

## Project Members
1. Haris Jamal - 21pwbcs0874
2. Ahsen Khalil - 21pwbcs0885

## Features
- Chat in **English, Urdu, Roman Urdu or Pashto**. The assistant replies in the language you write in.
- **Right-sized answers**: short replies for simple questions, step-by-step lists for procedures, and fuller structured answers only for complex cases.
- **Streaming responses** with Markdown rendering and a copy button.
- **Accounts and saved conversations** (email sign-up and login, JWT sessions).
- **Optional law retrieval (RAG)**: answers can quote real provisions from ingested law PDFs.
- **Rate limits** per user and globally to protect the API quota.
- **Landing page** with a live bilingual demo (English and Urdu prompts), Founding Perspectives section, plans and pricing popup.

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router, SCSS, react-markdown |
| Backend | Node.js 24 serverless function (single `api/index.js` router) |
| AI | Google Gemini (chat and embeddings) |
| Database | Firebase Firestore (users, chats, rate limits, law vectors) |
| Auth | JWT (`jose`) |
| Hosting | Frontend on **GitHub Pages**, backend on **Vercel** |

## Repository Layout
```
frontend/
  src/components/      UI sections and chat components
  src/data/content.js  all site copy, plans, founders and demo prompts
  src/services/        API and demo services
  src/assets/founders/ portraits (imported so paths work on GitHub Pages)
  public/favicon.svg
  .github/workflows/deploy.yml
backend/
  api/index.js         router and error handling
  lib/routes/          auth, chats, ask
  lib/prompt.js        system prompt
  lib/rag.js, llm.js   retrieval and Gemini calls
  scripts/             ingest-law, cleanup, set-plan (run locally)
```

## Run Locally
Requires **Node.js 20.6 or newer** (24 recommended for the backend).

### Backend
```bash
cd backend
npm install
cp .env.example .env     # then fill in the values below
npm start                # http://localhost:8000
```

Environment variables:

| Variable | Required | Notes |
|---|---|---|
| `GEMINI_API_KEY` | yes | From Google AI Studio |
| `JWT_SECRET` | yes | Long random string |
| `FIREBASE_SERVICE_ACCOUNT_BASE64` | yes | Base64 of the service-account JSON |
| `RAG_ENABLED` | no | `true` after running the ingest, otherwise `false` |
| `CORS_ORIGIN` | no | Frontend origin, e.g. `https://USERNAME.github.io` (comma-separate several) |
| `ASK_PER_MINUTE`, `ASK_PER_DAY`, `ASK_GLOBAL_PER_DAY` | no | Rate limits |

### Frontend
```bash
cd frontend
npm install
npm run dev              # http://localhost:5173
```
The frontend reads `VITE_API_URL` (defaults to `http://localhost:8000`).

## Deployment

### Backend → Vercel
1. Push `backend/` to its own GitHub repo (can be private).
2. In Vercel, import the repo (Framework preset: **Other**, no build command).
3. Add the environment variables above, including `CORS_ORIGIN`.
4. Deploy, then open `https://YOUR-PROJECT.vercel.app/chats`. You should see `{"detail":"Not authenticated"}`.

Environment variable changes only apply after a **redeploy**.

### Frontend → GitHub Pages
1. Push `frontend/` as the root of a GitHub repo (branch `main`).
2. Settings → Pages → Source: **GitHub Actions**.
3. Settings → Secrets and variables → Actions → **Variables**: add `VITE_API_URL` = your Vercel backend URL (no trailing slash).
4. Push to `main`. The workflow builds with the correct base path and publishes the site.

## Optional: Enable Law Retrieval
Put law PDFs in `backend/data/`, create the Firestore vector index, then run `npm run ingest`. See `backend/README.md` for the full steps. Set `RAG_ENABLED=true` afterwards.

## Troubleshooting
- **"Can't reach the server" on the site:** usually a CORS mismatch. `CORS_ORIGIN` must equal your site's origin exactly (no repo path, no trailing slash), followed by a redeploy.
- **Backend returns 500:** check the Vercel **Logs** tab; missing environment variables are the most common cause.
- **Replies seem cut off:** the serverless function limit is 60 seconds (`vercel.json`).

## Contributing
This project is under the MIT License. To add features or fix issues, open an issue and submit a pull request.

## Thank You Everyone! 😁
