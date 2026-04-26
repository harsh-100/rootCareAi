# ❓ Questions & Clarifications — RootCare AI

> Please answer each question below. Write your answer under the `**Answer:**` line for each.

---

## 🏗️ General / Scope

### Q1: App Name & Branding
Is **"RootCare AI"** the final name, or is this a working title? Do you have a logo or tagline in mind?

**Answer:**
this is my initial name , can be changed later , for tagline you can give now yours suggestion we will decide later.
---

### Q2: Target Audience & Geography
Is this primarily for **Indian users** (given the Yoga/Ayurvedic guidance angle), or do you want it to be globally applicable from day one?

**Answer:**
Primarily for indian users , but can be used by anyone.
---

### Q3: MVP Scope — Headache Only?
The requirement says MVP is **headache-related conditions only** (Migraine, Cluster, Tension). Should we design the system so it's easy to add more body areas later (e.g., stomach, back, chest), or just hardcode headache for now?

**Answer:**
NO, it means to be worked for all the body parts.
---

### Q4: User Accounts
The requirement says Users collection is "optional for POC." Do you want:
- **(A)** No signup — fully anonymous sessions
- **(B)** Optional signup — users can save history if they want
- **(C)** Required signup — everyone must register

**Answer:**
(B) Optional signup — users can save history if they want

---

### Q5: Language Support
Should the app support **Hindi** or other languages, or is **English-only** fine for the POC?

**Answer:**
English only for now. 

---

## 🤖 AI / Backend

### Q6: AI Provider Preference
I'm recommending **Google Gemini 2.5 Flash-Lite** as the most cost-effective option ($0.10/1M input, $0.40/1M output). Are you open to Google Gemini, or do you have a strong preference for OpenAI?

**Answer:**
Google Gemini 2.5 Flash-Lite

---

### Q7: AI Budget
Do you have a monthly budget ceiling for API costs? This helps me decide:
- How aggressively to cache responses
- Max questions per session
- Whether to use a cheaper model for initial parsing vs. a smarter model for final analysis

**Answer:**
I want to make it effecicent for me and for users also, so you can decide what is best for it.

---

### Q8: Yoga / Lifestyle Content
For the **Yogic Solutions** section (Pranayama, Neti, etc.) — should the AI generate these suggestions dynamically, or should we curate a **static content library** that we map to conditions? Static is more reliable and medically safer.

**Answer:**

We will make a static content library later on for all these , for now we can use AI to generate these suggestions. thats a good idea.

---

### Q9: Disclaimer Handling
How prominent should the disclaimer be? Options:
- **(A)** Banner at the top of every page + in every AI response
- **(B)** Shown once per session with an "I understand" button
- **(C)** Footer disclaimer + inline in results only

**Answer:**
(B) Shown once per session with an "I understand" button

---

## 🎨 Frontend / UX

### Q10: Mobile-First or Desktop-First?
The PharmaLink reference looks desktop-oriented. Is your primary audience using **mobile phones** or **desktop browsers**?

**Answer:**
Mobile first , but should be responsive for desktop as well.
---

### Q11: Landing Page
Do you want a **marketing/info landing page** (like PharmaLink's hero section) before users enter the symptom checker, or should the app go **straight to the symptom input**?

**Answer:**
we can skip this for now , and can add it later on.
---

### Q12: Chat UI Style
For the questioning phase, do you prefer:
- **(A)** Full chat interface (like ChatGPT — messages scrolling up)
- **(B)** One-question-at-a-time card interface (cleaner, focused)
- **(C)** Wizard/step-by-step with a progress bar

**Answer:**
You can give user options to select any of the above , and can show the questions in that format. Just like the claude do.
---

### Q13: Dark Mode
Should we support **dark mode** from the start, or just the teal + white light theme?

**Answer:**

For now the light theme is enough , we can add dark mode later on.

---

## 🗄️ Data & Infrastructure

### Q14: Hosting Preference
Where do you want to deploy?
- **(A)** Vercel (easiest for Next.js, free tier available)
- **(B)** Self-hosted (VPS like DigitalOcean, AWS EC2)
- **(C)** No preference — whatever you recommend

**Answer:**
(A) Vercel (easiest for Next.js, free tier available)

---

### Q15: MongoDB — Atlas or Self-Hosted?
- **(A)** MongoDB Atlas (cloud-managed, free tier = 512MB)
- **(B)** Self-hosted MongoDB on your own server

**Answer:**
(A) MongoDB Atlas (cloud-managed, free tier = 512MB)

---

### Q16: Doctor/Hospital Location Feature — Priority
The requirement mentions **Google Maps for nearby doctors**. For the POC, should we:
- **(A)** Build it fully with map integration
- **(B)** Show a simple "Search near you" link to Google Maps (no API cost)
- **(C)** Skip it entirely for POC — add in Phase 2

**Answer:**
(B) Show a simple "Search near you" link to Google Maps (no API cost)

---

## 📋 Business / Compliance

### Q17: Data Retention
How long should we store user sessions and symptom data?
- **(A)** Delete after session ends (most privacy-friendly)
- **(B)** Keep for 30 days
- **(C)** Keep indefinitely (for analytics/improvement)

**Answer:**
(C) Keep indefinitely (for analytics/improvement)
---

### Q18: Analytics
Do you want usage analytics from day one? (e.g., how many sessions, most common symptoms, average questions asked). If yes, I'll integrate a lightweight solution.

**Answer:**
Yes , we should have analytics.
---

### Q19: Rate Limiting / Abuse Prevention
Should we add rate limiting to prevent abuse? (e.g., max 10 sessions per IP per hour). This is important if the app is public and the AI API has costs.

**Answer:**
Yes , we should have rate limiting to prevent abuse. (e.g., max 10 sessions per IP per hour). for now 
---

### Q20: Future Monetization
Is there any monetization plan? (e.g., premium features, doctor referral partnerships, ads). This affects architecture decisions early on.

**Answer:**
Not for now , we can add it later on.

---

## ✏️ Additional Notes
*Add any other context, ideas, or constraints here:*



---

> Once you've filled in your answers, I'll refine the implementation plan accordingly and we can start building! 🚀
