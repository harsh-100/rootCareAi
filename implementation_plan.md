# 🧠 RootCare AI — Implementation Plan

> AI-Powered Symptom Understanding App — POC

---

## Overview

Build a **Next.js** web app where users describe symptoms, answer adaptive AI-driven follow-up questions, and receive possible condition matches with lifestyle/yogic guidance — all wrapped in a premium teal-themed medical UI.

> [!IMPORTANT]
> This is a **POC scoped to headache-related conditions only** (Migraine, Cluster Headache, Tension Headache). The architecture will be extensible for future body areas.

---

## 📋 Recommended Tech Stack

### vs. What's in the Requirement

| Layer | Requirement Says | I Recommend | Why |
|-------|-----------------|-------------|-----|
| **Frontend** | Next.js | **Next.js 15 (App Router)** | Latest stable, React Server Components, built-in API routes |
| **Styling** | — | **Vanilla CSS + CSS Variables** | Full control, no dependency, easy theming |
| **Backend** | Node.js / API Routes | **Next.js API Routes + Server Actions** | No separate backend needed, simpler deployment |
| **AI** | OpenAI or similar | **Google Gemini 2.5 Flash-Lite** | 3-6x cheaper than OpenAI, with Groq as fallback |
| **Database** | MongoDB | **MongoDB Atlas (Free Tier)** | 512MB free, managed, zero-ops |
| **ORM** | — | **Mongoose** | Battle-tested MongoDB ODM for Node.js |
| **Auth** | Optional for POC | **None for POC** (add later) | Keep scope tight |
| **Maps** | Google Maps | **Leaflet + LocationIQ** (free tier) | Free 5,000 req/day, no billing surprise |
| **Deployment** | — | **Vercel (Free Tier)** | Native Next.js, zero-config, HTTPS |
| **Font** | — | **Inter (Google Fonts)** | Clean, modern, medical-appropriate |

---

## 💰 API Cost Analysis — AI Provider Comparison

> [!TIP]
> For a POC with ~100 daily users, each session averaging 8 API calls (~500 tokens/call), that's **~400K tokens/day input + ~200K tokens/day output**.

### Monthly Cost Estimate (~100 users/day)

| Provider | Model | Input Cost | Output Cost | **Monthly Total** |
|----------|-------|-----------|-------------|-------------------|
| Google | **Gemini 2.5 Flash-Lite** | $0.10/1M | $0.40/1M | **~$3.60** |
| Google | Gemini 2.5 Flash | $0.30/1M | $2.50/1M | **~$18.60** |
| OpenAI | GPT-4o mini | $0.15/1M | $0.60/1M | **~$5.40** |
| OpenAI | GPT-4o | $2.50/1M | $10.00/1M | **~$90.00** |
| Groq | Llama 3.3 70B | Free tier | Free tier | **$0 (rate-limited)** |

### 🏆 My Recommendation: Dual-Provider Strategy

```
Primary:   Google Gemini 2.5 Flash-Lite  →  $3.60/month at 100 users/day
Fallback:  Groq (Llama 3.3 70B)          →  Free, for development & backup
```

**Why this combo:**
- Gemini Flash-Lite has excellent reasoning for the price — perfect for symptom parsing
- Groq's free tier is perfect for **development/testing** (no cost while building)
- Both support streaming responses for smooth chat UX
- Easy to swap models via an abstraction layer

---

## 🎨 Design System

### Theme (Inspired by PharmaLink)

```css
/* Primary Palette */
--primary:          #2FB5B3;      /* Teal — main brand color */
--primary-dark:     #249492;      /* Hover states */
--primary-light:    #E6F7F7;      /* Light backgrounds, cards */
--primary-ultra-light: #F0FAFA;   /* Page backgrounds */

/* Neutrals */
--white:            #FFFFFF;
--gray-50:          #F9FAFB;
--gray-100:         #F3F4F6;
--gray-200:         #E5E7EB;
--gray-400:         #9CA3AF;
--gray-600:         #4B5563;
--gray-800:         #1F2937;
--gray-900:         #111827;

/* Accents */
--success:          #10B981;      /* Confidence: High */
--warning:          #F59E0B;      /* Confidence: Medium */
--danger:           #EF4444;      /* Alerts, urgency */
--info:             #3B82F6;      /* Informational */

/* Typography */
--font-family:      'Inter', system-ui, sans-serif;
--radius-sm:        8px;
--radius-md:        12px;
--radius-lg:        16px;
--shadow-sm:        0 1px 2px rgba(0,0,0,0.05);
--shadow-md:        0 4px 6px -1px rgba(0,0,0,0.1);
--shadow-lg:        0 10px 15px -3px rgba(0,0,0,0.1);
```

### UI Elements (PharmaLink-Inspired)

| Element | Style |
|---------|-------|
| **Navbar** | White bg, teal logo, clean navigation, subtle shadow |
| **Hero** | White bg, teal accents, floating avatar images, warm welcome |
| **Cards** | White bg, rounded-lg, subtle shadow, teal border on hover |
| **Buttons (Primary)** | Solid teal, white text, rounded-full, smooth hover transition |
| **Buttons (Secondary)** | Teal outline, teal text, white bg |
| **Chat Bubbles** | AI = light teal bg, User = white with teal border |
| **Progress Indicators** | Teal gradient progress bar |
| **Result Cards** | Glassmorphic teal tint with condition confidence badges |

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph "Frontend (Next.js App Router)"
        A[Landing Page] --> B[Symptom Input]
        B --> C[Chat Interface]
        C --> D[Results Dashboard]
        D --> E[Guidance & Recommendations]
    end

    subgraph "API Layer (Next.js API Routes)"
        F[POST /api/analyze] --> H[AI Service]
        G[POST /api/answer] --> H
        I[GET /api/result/:sessionId] --> J[DB Service]
    end

    subgraph "AI Layer"
        H --> K[Gemini Flash-Lite]
        H --> L[Groq Fallback]
        H --> M[Prompt Templates]
        H --> N[Context Manager]
    end

    subgraph "Data Layer"
        J --> O[(MongoDB Atlas)]
    end

    C --> F
    C --> G
    D --> I
```

### Key Files Structure

```
rootCareAi/
├── app/
│   ├── layout.js                 # Root layout with fonts, meta
│   ├── page.js                   # Landing page
│   ├── globals.css               # Design system tokens
│   ├── check/
│   │   └── page.js               # Symptom input + chat
│   ├── results/
│   │   └── [sessionId]/
│   │       └── page.js           # Results dashboard
│   └── api/
│       ├── analyze/route.js      # Initial symptom parsing
│       ├── answer/route.js       # Follow-up Q&A loop
│       └── result/[sessionId]/route.js  # Get final results
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── landing/
│   │   ├── Hero.jsx
│   │   ├── HowItWorks.jsx
│   │   └── Disclaimer.jsx
│   ├── chat/
│   │   ├── ChatWindow.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── QuestionCard.jsx
│   │   └── SymptomInput.jsx
│   └── results/
│       ├── ConditionCard.jsx
│       ├── ConfidenceBadge.jsx
│       ├── GuidanceSection.jsx
│       ├── YogaRecommendation.jsx
│       └── DoctorFinder.jsx
├── lib/
│   ├── ai/
│   │   ├── provider.js           # AI provider abstraction
│   │   ├── gemini.js             # Gemini-specific client
│   │   ├── groq.js               # Groq fallback client
│   │   ├── prompts.js            # All prompt templates
│   │   └── context.js            # Session context manager
│   ├── db/
│   │   ├── connection.js         # MongoDB connection
│   │   └── models/
│   │       └── Session.js        # Session schema
│   └── utils/
│       ├── constants.js          # App constants
│       └── sanitize.js           # Input sanitization
├── public/
│   └── images/                   # Static assets
├── .env.local                    # API keys (gitignored)
└── package.json
```

---

## 🚀 Development Phases

---

### Phase 1: Foundation & Project Setup
**Duration: ~2-3 days**

> Set up the project, design system, and core layout components.

#### Tasks:
1. **Initialize Next.js 15 project** with App Router
2. **Design System** — Create `globals.css` with all CSS variables, typography, animations
3. **Layout Components** — Navbar, Footer, page wrappers
4. **Landing Page** — Hero section, "How It Works" steps, Disclaimer banner
5. **MongoDB setup** — Connect to Atlas, create Session model
6. **Environment config** — `.env.local` with API keys

#### Deliverable:
✅ Beautiful landing page with teal theme, responsive, accessible. MongoDB connected. No AI yet.

---

### Phase 2: AI Engine & Chat Interface
**Duration: ~4-5 days**

> The core of the app — symptom input, AI questioning loop, chat UI.

#### Tasks:
1. **AI Provider Abstraction** — Write `lib/ai/provider.js` that can switch between Gemini & Groq
2. **Prompt Engineering** — System prompt, symptom extraction prompt, follow-up question prompt
3. **API Routes:**
   - `POST /api/analyze` — Parse initial symptom text, extract structured data, return first question
   - `POST /api/answer` — Accept answer, update context, return next question or trigger results
4. **Chat UI Components:**
   - `SymptomInput` — Beautiful text input with placeholder examples
   - `ChatWindow` — Scrolling message container with auto-scroll
   - `MessageBubble` — Differentiated AI vs User bubbles
   - `QuestionCard` — Styled question with quick-answer buttons (Yes/No/Sometimes)
5. **Session Management** — Create/update sessions in MongoDB with context object
6. **Confidence Tracking** — Track confidence score, stop at threshold (0.75) or max questions (7)

#### Deliverable:
✅ User can type symptoms, AI asks smart follow-up questions, full chat experience works.

---

### Phase 3: Results & Guidance Dashboard
**Duration: ~3-4 days**

> Display matched conditions, lifestyle tips, yoga recommendations, and doctor guidance.

#### Tasks:
1. **Condition Matching Logic** — AI maps symptoms → conditions with confidence scores
2. **Results Page (`/results/[sessionId]`):**
   - `ConditionCard` — Shows condition name, confidence badge (High/Medium/Low), reasoning
   - `GuidanceSection` — Lifestyle tips, when-to-see-doctor warnings
   - `YogaRecommendation` — Curated yoga/breathing exercises per condition
3. **Static Content Library** — Curated, medically-reviewed content for each headache type:
   - Lifestyle suggestions
   - Yoga exercises (with descriptions, not just names)
   - Red-flag symptoms ("See a doctor if...")
4. **Result Summary API** — `GET /api/result/[sessionId]` to fetch stored results
5. **Smooth transition animations** — Loading skeleton → results reveal

#### Deliverable:
✅ Complete flow: Input → Chat → Results with actionable guidance.

---

### Phase 4: Polish, Location & Finish
**Duration: ~2-3 days**

> Add doctor finder, responsive refinements, SEO, error handling.

#### Tasks:
1. **Doctor/Hospital Finder** (simple version):
   - Browser geolocation API to get user location
   - LocationIQ or Google Maps link: "Find neurologists near me"
   - Optional: Leaflet map with nearby results
2. **Error Handling:**
   - AI timeout/failure graceful fallback
   - Network error UI
   - Empty state handling
3. **Loading States:**
   - Typing indicator for AI responses
   - Skeleton screens
   - Progress indicators
4. **SEO & Meta:**
   - Title, description, OG tags
   - Semantic HTML throughout
5. **Responsive Polish:**
   - Mobile-first refinements
   - Touch-friendly chat interface
6. **Disclaimer System:**
   - Persistent disclaimer banner
   - Inline disclaimers in results
   - "I understand" acknowledgment flow

#### Deliverable:
✅ Production-ready POC with all features complete.

---

### Phase 5: Testing, Optimization & Launch
**Duration: ~1-2 days**

#### Tasks:
1. **Manual testing** — All user flows, edge cases
2. **AI prompt tuning** — Test with various symptom inputs, refine prompts
3. **Performance audit** — Lighthouse, Core Web Vitals
4. **Rate limiting** — Basic IP-based throttling on API routes
5. **Deploy to Vercel** — Production deployment
6. **Documentation** — README, environment setup guide

#### Deliverable:
✅ Live, deployed, working POC.

---

## 📊 Total Timeline Estimate

| Phase | Duration | Cumulative |
|-------|----------|------------|
| Phase 1: Foundation | 2-3 days | 2-3 days |
| Phase 2: AI & Chat | 4-5 days | 6-8 days |
| Phase 3: Results | 3-4 days | 9-12 days |
| Phase 4: Polish | 2-3 days | 11-15 days |
| Phase 5: Launch | 1-2 days | **12-17 days** |

---

## 💸 Total Monthly Cost Estimate (POC)

| Service | Cost |
|---------|------|
| Vercel Hosting | **$0** (free tier) |
| MongoDB Atlas | **$0** (free tier, 512MB) |
| Gemini Flash-Lite API | **~$3.60** (at 100 users/day) |
| LocationIQ | **$0** (free tier, 5K req/day) |
| Domain (optional) | ~$10-15/year |
| **Total** | **~$3.60/month** |

---

## 🔌 APIs Required

| API | Purpose | Cost | Signup |
|-----|---------|------|--------|
| **Google Gemini API** | Symptom analysis, follow-up questions, condition matching | ~$0.10-0.40/1M tokens | [aistudio.google.com](https://aistudio.google.com) |
| **Groq API** | Development/fallback LLM | Free tier | [console.groq.com](https://console.groq.com) |
| **MongoDB Atlas** | Session & symptom data storage | Free (512MB) | [mongodb.com/atlas](https://mongodb.com/atlas) |
| **LocationIQ** | Geocoding for doctor finder | Free (5K/day) | [locationiq.com](https://locationiq.com) |
| **Google Fonts** | Inter font family | Free | CDN link |

---

## User Review Required

> [!IMPORTANT]
> Please review the **[questions.md](file:///home/harsh/.gemini/antigravity/brain/7db1687b-4e38-4a18-8fc6-11fb4afb272e/questions.md)** file and provide answers to the 20 clarifying questions. Your answers will help me refine this plan before we start building.

> [!WARNING]
> **Key decisions needed before Phase 2:**
> 1. Google Gemini vs OpenAI — affects API key setup and budget
> 2. Chat UI style — full chat vs card-based wizard
> 3. Yoga content — AI-generated vs curated static library

---

## Verification Plan

### Automated
- Lint check: `npm run lint`
- Build check: `npm run build`
- Lighthouse performance audit (target: 90+ score)

### Manual Testing
- Test full user flow: Landing → Input → Chat → Results
- Test with 5+ different headache symptom descriptions
- Test mobile responsiveness on Chrome DevTools
- Test AI fallback when primary provider is unavailable
- Verify all disclaimers display correctly

### Browser Testing
- Use browser subagent to capture screenshots of each page
- Record a full demo flow
