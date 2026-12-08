# Govi Mithuru (ගොවි මිතුරු) — AI Field Doctor & Market Companion

**DevFest Sri Lanka 2026: AI Kasthiram Challenge**  
**Tracks:** Track 1 (Commerce & Agri-Business) + Track 3 (Language & Local Knowledge)

---

## 1. Problem Statement & Sri Lankan Impact

Sri Lankan smallholder farmers lose an estimated **30%–40% of perishable vegetable harvests** across post-harvest handling, delayed pest/disease intervention, and fragmented market logistics:

1. **Diagnostic Delay & Language Barriers:** Farmers in rural districts (Kurunegala, Matale, Anuradhapura, Badulla, Jaffna) often lack immediate access to Department of Agriculture (DOA) Extension Officers and struggle with English-only agri-portals. Waiting days for field visits lets fast-spreading threats like *Chili Leaf Curl Complex*, *Tomato Early Blight*, and *Paddy Leaf Blast* wipe out yields.
2. **Wholesale Price Asymmetry:** Without real-time visibility across Sri Lanka's Dedicated Economic Centres (**Dambulla, Peliyagoda, Tambuttegama, Nuwara Eliya**) and district lorry freight math, farmers rely on middlemen quotes and frequently haul produce to lower-margin hubs.
3. **Informal Commerce Friction:** Even when farmers want to sell directly to wholesale buyers, crafting clear bilingual Sinhala/English/Tamil harvest listings for WhatsApp groups and SMS takes time and misses key grading details.

**Govi Mithuru** closes this loop in one sunlight-readable, mobile-first web app in **English, සිංහල (Sinhala), and தமிழ் (Tamil)**—moving beyond generic chat wrappers into a structured multimodal diagnostic + agentic tool-calling + direct WhatsApp commerce workflow.

---

## 2. System Architecture

```mermaid
flowchart LR
    A["Farmer Mobile UI (EN / SI / TA)"] --> B["Tab 1: Scan & Diagnose"]
    A --> C["Tab 2: Market & Harvest Advisor"]
    A --> D["Tab 3: Buyer Listing"]

    B -->|"Leaf Image + Optional Voice (MediaRecorder)"| E["/api/diagnose"]
    E -->|"Gemini 2.5 Flash + responseSchema JSON"| F["Structured DOA Cards + Web Speech TTS"]
    F -->|"Pre-fill Crop & Health Note"| D

    C -->|"Farmer Query / Voice Note"| G["/api/market-advisor"]
    G <-->|"Multi-Turn Function Calling"| H["Sri Lanka DEC Dataset & Transport Tools"]
    H -->|"getWholesalePrices & calculateHarvestProfit"| G
    G -->|"Decision Card + Agent Tool Execution Trace"| C
    C -->|"Pre-fill Optimal Price & Qty"| D

    D -->|"Harvest Lot Form"| I["/api/generate-listing"]
    I -->|"Gemini 2.5 Flash Structured JSON"| J["Bilingual WhatsApp Card + SMS + wa.me Share"]
```

### Core Technical Highlights
- **Anti-Chatbot Multimodal Pipeline (`/api/diagnose`):** Combines leaf images (`File`) with optional spoken field symptoms (`MediaRecorder` audio) in Sinhala, Tamil, or English, enforcing strict JSON output via `@google/genai` `responseSchema` (`cropIdentified`, `diseaseOrPestName`, `localSriLankanName`, `severity`, `confidencePercentage`, `immediateActionSteps`, `organicTreatment`, `chemicalTreatment`, `harvestImpactAdvice`, `spokenSummary`).
- **Agentic Function Calling (`/api/market-advisor`):** Uses Gemini `tools` (`getWholesalePrices`, `calculateHarvestProfit`) in a multi-turn execution loop over Sri Lankan Economic Center wholesale prices and district lorry/handling rates, exposing a transparent **"Agent Tool Execution Trace"** in the UI.
- **Direct WhatsApp & SMS Commerce Bridge (`/api/generate-listing`):** Transforms diagnostic & market outcomes into structured bilingual wholesale listings with 1-click copy and `https://wa.me/?text=...` sharing.
- **Outdoor-First Trilingual UX:** High-contrast emerald & warm earth palette, ≥44px tap targets, bottom mobile navigation bar (`390x844`), 1-click judge sample leaves, Web Speech API TTS (`Listen / අහන්න / கேளுங்கள்`), and a toggleable Hackathon Demo Mode when testing without a live key.

---

## 3. Setup & Local Run Instructions

### Prerequisites
- Node.js 20+ (tested on Node v24.18.0) and npm
- A Google AI Studio API Key ([https://aistudio.google.com/apikey](https://aistudio.google.com/apikey))

### Installation & Configuration

1. **Install dependencies:**
   ```bash
   cd govi-mithuru
   npm install
   ```

2. **Configure your Gemini API Key:**
   Edit `.env.local` in the project root:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production typecheck & build:**
   ```bash
   npx tsc --noEmit
   npm run build
   ```

> **Tip for Offline / Unkeyed Preview:** If `GEMINI_API_KEY` is still set to the placeholder, the top banner lets you toggle **Hackathon Demo Mode** to preview all structured outputs, tool traces, and bilingual buyer cards immediately.

---

## 4. Mandatory AI Tool Disclosure

In compliance with the **DevFest Sri Lanka 2026: AI Kasthiram** submission requirements, this project discloses all AI tools used during development and runtime:

- **Google Antigravity (Agentic IDE):** Used to scaffold the Next.js App Router TypeScript workspace, author the trilingual (`en` / `si` / `ta`) UI components, implement the Sri Lankan Economic Center wholesale dataset and transport logic, and run automated TypeScript, build, and mobile/desktop browser verification.
- **Google Gemini API (`@google/genai` SDK, `gemini-3.5-flash-lite` model):** Used as the core production runtime engine for:
  1. **Multimodal Vision & Audio Understanding** (`/api/diagnose`): Inspecting uploaded crop leaf photos alongside optional `MediaRecorder` farmer audio in Sinhala, Tamil, or English.
  2. **Structured JSON Outputs (`responseSchema`)** (`/api/diagnose` & `/api/generate-listing`): Enforcing strict typed diagnostic schemas and bilingual wholesale listing schemas instead of unstructured chatbot text.
  3. **Agentic Function Calling (`tools`)** (`/api/market-advisor`): Multi-turn tool invocation of `getWholesalePrices` and `calculateHarvestProfit` to ground harvest timing and market routing decisions in deterministic Sri Lankan LKR/kg wholesale & transport math.
