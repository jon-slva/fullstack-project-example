# Fullstack Project Example

> A sanitized sample of my backend and fullstack engineering work at **The Fourth Effect** — a board seat exchange platform connecting startups with experienced advisors.

---

## Overview

This repository showcases a key feature I built: an **AI-powered onboarding and listing generation system**. The platform uses a third-party AI service to onboard new customers and automatically generate their first board seat listing — reducing the barrier to entry for companies searching for advisors and driving early platform engagement.

The codebase has been cleaned of all sensitive company data, API keys, and proprietary business logic for portfolio purposes.

---

## What I Built

### TypeScript Migration
Converted the existing JavaScript codebase to TypeScript, introducing type safety across API routes, components, and shared utilities.

### Environment & Security Hardening
- Implemented `.env`-based configuration with full documentation via `.env.example`
- When I joined, secrets were committed directly to the repo — I remediated this and established proper secret management practices

### Secure Backend Integration
- Built a session-token authentication flow for communicating with our Clojure backend
- API routes act as a secure intermediary layer between the client and backend services

### Isolated Scripting Environment
- Created a standalone Node.js environment under `/scripts` for nightly data processing jobs
- These scripts clean and normalize company data ingested from third-party services (Calendly, Luma, Scalegrowth)

### AI-Powered Onboarding Flow
- Multi-step onboarding experience (`/onboarding`) that collects user context and generates personalized role recommendations
- AI service drafts board seat listings based on company profile data
- Users review, edit, and publish listings — all within a single guided flow

---

## Project Structure

```
src/
├── pages/
│   ├── onboarding/            # Multi-step onboarding experience
│   ├── member-feedback-form/  # Member feedback collection
│   ├── opportunities/         # Board seat listings
│   └── api/                   # Next.js API routes (auth, AI, listings)
├── components/
│   ├── onboarding/            # Onboarding UI components
│   └── ...                    # Shared layout and UI components
├── lib/
│   └── scalegrowth/           # Field translation utilities for third-party platform data
├── services/                  # Auth and API service layers
└── styles/                    # CSS modules

scripts/                       # Isolated Node.js environment for data processing
```

---

## Tech Stack

- **Framework:** Next.js 15 (Pages Router, Turbopack)
- **Language:** TypeScript / JavaScript
- **Styling:** Tailwind CSS, CSS Modules
- **API Layer:** Next.js API Routes
- **AI Integration:** OpenAI (via API routes)
- **Backend:** Clojure (external service, not included)
- **Third-Party Integrations:** Scalegrowth, Calendly, Luma

---

## Running Locally

```bash
npm install
cp .env.example .env   # Fill in your environment variables
npm run dev             # Starts on http://localhost:3000
```

---

*This is a portfolio sample and is not intended for production use. Proprietary business logic and credentials have been removed.*
