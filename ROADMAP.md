# 🌾 INRM Stablecoin Payment Prototype — 25-Day Roadmap

This roadmap outlines the step-by-step plan to expand your INRM Stablecoin Payment Prototype into a complete Stellar-based payment application with a backend, frontend, and deployment.

---

## 🗓️ Phase 1: Foundation & Environment Setup (Days 1–5)
**Goal:** Ensure solid setup and clean workflow.

| Day | Task |
|-----|------|
| 1 | Review current repo, clean folder structure, update `.gitignore`. |
| 2 | Add `.env` file for private keys (issuer, processor, farmer). Update code to load from environment variables using `dotenv`. |
| 3 | Refactor Node.js scripts into a `/scripts` folder (`createAccounts.js`, `issueINRM.js`, `transferINRM.js`). |
| 4 | Write detailed comments/documentation for all scripts. |
| 5 | Set up a local Git branch workflow (`dev` and `main`). Learn Git best practices. |

---

## ⚙️ Phase 2: Backend Expansion (Days 6–12)
**Goal:** Build backend APIs using Node.js + Express.

| Day | Task |
|-----|------|
| 6 | Initialize Express server (`npm i express cors dotenv`) in a new file `server.js`. |
| 7 | Create a route `/api/balance/:publicKey` → returns INRM + XLM balances. |
| 8 | Create a route `/api/payment` → accepts POST with amount & recipient, executes Stellar transaction. |
| 9 | Add error handling + logging using `morgan` and `winston`. |
| 10 | Secure server routes with simple token (env key). |
| 11 | Test all endpoints with Postman. |
| 12 | Refactor to clean structure: `/routes`, `/controllers`, `/services`. |

---

## 💻 Phase 3: Frontend Integration (Days 13–18)
**Goal:** Connect your current index.html frontend with live backend.

| Day | Task |
|-----|------|
| 13 | Replace hardcoded values in `index.html` with API calls to backend (`fetch` from `/api/balance`). |
| 14 | Add live updates using polling (every 10s). |
| 15 | Create simple dashboard UI: show farmer/processor balances + payment history. |
| 16 | Add “Trustline setup” button for new users. |
| 17 | Add transaction hash links and toast messages for success/failure. |
| 18 | Test end-to-end flow — from web UI → backend → Stellar Testnet. |

---

## ☁️ Phase 4: Deployment & Documentation (Days 19–25)
**Goal:** Make it public and professional.

| Day | Task |
|-----|------|
| 19 | Deploy backend on **Render**, **Railway**, or **Vercel (Node API)**. |
| 20 | Deploy frontend (`index.html`) on **GitHub Pages** or **Vercel Static Site**. |
| 21 | Connect both frontend and backend in live URLs. |
| 22 | Add a `README` section with deployment URLs and setup steps. |
| 23 | Record a demo video (Loom/OBS) showing payment flow. |
| 24 | Add `CONTRIBUTING.md` + MIT License section in README. |
| 25 | Write a final blog/LinkedIn post summarizing your project journey. |

---

## ✅ Final Deliverables
- 🌐 Working web app on Stellar Testnet  
- ⚙️ API backend (Express + Stellar SDK)  
- 💻 Frontend (HTML/JS/Tailwind) connected to backend  
- 🧾 Documentation + MIT License  
- 🎥 Optional demo video  

---

### ⭐ Tips
- Use `git commit -m "Day X: task done"` daily to track progress.
- Create checkpoints every 5 days (use tags like `v0.1`, `v0.2`).
- Write short notes in README about daily learnings.

---

**Author:** Kuldeep  
**License:** MIT  
**Project:** INRM Stablecoin Prototype on Stellar Testnet  
