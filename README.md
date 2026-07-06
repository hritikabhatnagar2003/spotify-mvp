# Spotify MVP — Auralis AI Vibe Studio

A premium, interactive AI-powered music recommendation prototype integrated with Spotify's core UI design system. Built with Next.js, Tailwind CSS, TypeScript, and Google Gemini.

---

## Key Features

### 1. ⚡ AI Vibe Studio Dashboard
An intuitive interface on the home page where listeners can configure their AI DJ and explore music dynamically:
*   **Three Discovery Levels**:
    *   🛡️ **Safe Listening**: Plays familiar baseline favorites and focus tracks.
    *   🎭 **Mood-Based**: Blends familiar tracks with subtle mood-matching discoveries.
    *   🌶️ **Daredevil**: Adventurous exploration. Shuffles obscure, less-popular tracks to introduce completely new music.
*   **Preferences Filtering**: Multi-select tags to prioritize specific genres (Focus, Pop, Indie, High/Low Energy) and popular artists (Taylor Swift, Olivia Rodrigo, Sabrina Carpenter, Bruno Mars).
*   **Thoughts Prompter**: A conversational search box where users describe what they are feeling or their thoughts at the moment to dynamically filter the catalog and generate song recommendations.

### 2. 🎵 Dynamic AI Recommendations Panel
*   Displays real-time matching tracks based on the active discovery mode, genre, artist, and feeling prompts.
*   Clicking any recommended song card starts playback in the media player instantly.

### 3. 🖼️ Universal Picture Album Covers
*   Replaced all abstract CSS background gradients with actual high-quality, AI-generated cover images for every song in the catalog and playlist.
*   Includes custom artwork for popular hits like Taylor Swift's *Cruel Summer*, Olivia Rodrigo's *vampire*, Sabrina Carpenter's *Espresso*, and Bruno Mars' *24K Magic*.

### 4. 🎛️ Streamlined Media Player
*   Consolidated timeline, playback, and AI steering controls into a single, unified footer bar.
*   Includes a cycling button that toggles and highlights the active discovery mode (Safe, Mood-Based, Daredevil) with color indicators.

### 5. 🎨 Spotify Branding & Proportionate UI Layout
*   Restored the official Spotify branding with the green logo and text.
*   Balanced layout proportions by shrinking playlist headers so more songs are visible on screen.
*   Integrated custom `.scrollbar-thin` layouts for smooth scrolling.

---

## Tech Stack

*   **Framework**: Next.js (App Router)
*   **Styling**: Tailwind CSS & Vanilla CSS custom tokens
*   **Language**: TypeScript
*   **AI Engine**: Google Gemini API (integrated via `@google/generative-ai`)

---

## Getting Started

### 1. Clone the Project
```bash
git clone https://github.com/hritikabhatnagar2003/spotify-mvp.git
cd spotify-mvp
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env.local` file in the root directory:
```env
# Google Gemini API key (Get a free key at: https://aistudio.google.com/apikey)
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to experience the AI Vibe Studio.

---

## Deployment on Vercel
This project is optimized for deployment on the [Vercel Platform](https://vercel.com). Make sure to configure the `GEMINI_API_KEY` under **Environment Variables** in your Vercel Project settings.
