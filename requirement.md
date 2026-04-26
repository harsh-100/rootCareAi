# 🧠 AI-Powered Symptom Understanding App (POC) – Full System Plan

## 🎯 Objective

Build an AI-first application that helps users:

* Describe their symptoms
* Get intelligent follow-up questions
* Understand **possible conditions (not diagnosis)**
* Receive **next-step guidance (yoga, lifestyle, doctor visit)**

---

## ⚠️ Core Principle

This is **NOT a diagnosis system**.

> The system provides:
> **“Symptom understanding + probable conditions + guidance”**

Always include disclaimer:

* “This is not a medical diagnosis. Consult a professional.”

---

## 🏗️ System Architecture Overview

### 1. Frontend (Next.js)

* Input UI (symptoms)
* Chat-like questioning interface
* Results dashboard

### 2. Backend (Node.js / API Routes)

* Session handling
* AI orchestration
* Decision logic

### 3. AI Layer (Core Engine)

* LLM (OpenAI or similar)
* Prompt engineering
* Context tracking

### 4. Database (MongoDB)

Collections:

* Users (optional for POC)
* Sessions
* Symptoms history
* AI responses

---

## 🔁 Full User Flow

### Step 1: Entry Screen

User sees:

* Input box: “Describe your pain…”

Example:

> “Sharp pain behind right eye every morning”

---

### Step 2: AI Analysis (Initial Parsing)

AI extracts:

* Pain location
* Duration
* Frequency
* Intensity
* Triggers (if mentioned)

#### Output (internal JSON):

```json
{
  "location": "right eye",
  "type": "sharp",
  "frequency": "daily",
  "time_pattern": "morning",
  "confidence": "low"
}
```

---

### Step 3: Dynamic Questioning (CORE FEATURE)

AI asks adaptive questions:

Examples:

* “Is the pain always on one side?”
* “Do you experience tearing from the eye?”
* “Does it occur at the same time daily?”

#### Logic:

* Maintain context
* Ask only missing/high-value questions
* Stop when confidence threshold reached

---

### Step 4: Condition Matching

AI maps symptoms → possible conditions

Example output:

```json
[
  {
    "condition": "Cluster Headache",
    "confidence": "high",
    "reason": "One-sided pain, eye involvement, time pattern"
  },
  {
    "condition": "Migraine",
    "confidence": "medium",
    "reason": "Recurring headache pattern"
  }
]
```

---

### Step 5: Response Generation (User-Facing)

#### Format:

**Possible Matches:**

* Cluster Headache (High similarity)
* Migraine (Moderate similarity)

**Why:**

* One-sided pain
* Recurring timing
* Eye-related symptoms

---

### Step 6: Guidance Layer (Your Differentiator)

#### A. Lifestyle Suggestions

* Sleep consistency
* Reduce screen exposure
* Hydration

#### B. Yogic Solutions

* Pranayama (Anulom Vilom)
* Breathing exercises
* Nasal cleansing (Neti)

#### C. When to See Doctor

* If pain persists > X days
* If intensity increases

---

### Step 7: Location-Based Recommendations

* Nearby neurologists
* Hospitals
* Clinics

(API: Google Maps)

---

## 🧠 AI Design (MOST IMPORTANT)

### 1. Prompt Structure

#### System Prompt:

```
You are a medical guidance assistant.
You DO NOT diagnose.
You help users understand symptoms and suggest possible conditions.
Always ask follow-up questions if data is incomplete.
Keep answers simple and clear.
```

---

### 2. Conversation Loop

```pseudo
while (confidence < threshold):
    ask_next_best_question()
    update_context()
```

---

### 3. Context Object

```json
{
  "symptoms": [],
  "answers": [],
  "confidence_score": 0.0,
  "questions_asked": []
}
```

---

### 4. Stopping Criteria

Stop asking when:

* Confidence > 0.75
  OR
* Max questions reached (5–7)

---

## 🧩 MVP Scope (STRICT)

### Only include:

* Headache-related conditions:

  * Migraine
  * Cluster Headache
  * Tension Headache

### Avoid:

* Full medical coverage ❌
* Rare diseases ❌

---

## 🛠️ API Design

### 1. POST /analyze

Input:

```json
{
  "text": "pain behind eye"
}
```

Output:

* extracted symptoms
* first question

---

### 2. POST /answer

Input:

```json
{
  "sessionId": "123",
  "answer": "Yes"
}
```

Output:

* next question OR result

---

### 3. GET /result

Output:

* possible conditions
* recommendations

---

## 🎨 UI Flow

### Screen 1:

* Split layout
* Input: “Describe your pain”

### Screen 2:

* Chat UI (AI asking questions)

### Screen 3:

* Results:

  * Conditions
  * Tips
  * Doctors

---

## 🔐 Safety & Compliance

* No prescriptions
* No medication suggestions
* Always show disclaimer
* Avoid absolute statements

---

## 🚀 Future Enhancements

### Phase 2:

* Pattern detection (seasonal, time-based)
* User history tracking

### Phase 3:

* Image analysis (skin, eye issues)
* Voice input

### Phase 4:

* Personal health dashboard

---

## 💡 Key Differentiator

Not:

> “What disease do I have?”

But:

> “What is happening to me + what should I do next?”

---

## ✅ Final Goal of POC

Validate:

* Can AI ask meaningful questions?
* Can users feel clarity?
* Can it guide better than generic search?

---

## 🔥 Execution Priority

1. AI questioning loop ✅
2. Symptom → condition mapping ✅
3. Clean UI ✅

Everything else = later.

---

**End of Document**
