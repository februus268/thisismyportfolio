# Ngô Võ Công Quyến · Portfolio

I'm Quyen, also known as **Februus.268**. This portfolio brings together my projects, education and experience as I build a foundation in software development, infrastructure and applied AI.

[Visit the live portfolio](https://portfolio.congquyennv123.workers.dev/)

![Portfolio homepage with Quyen’s introduction and an animated robot holding a star](public/share.jpg)

## Selected projects

- **CapCut Template Agent** uses Python, LangGraph and Librosa to turn music into beat-synced, editable CapCut drafts. Creators can review and export their edits in a Streamlit studio. [CapCut Template Agent](https://github.com/februus268/capcut-template-agent)
- **Utelity** helps HCMUTE students find campus events and track registration deadlines. The Chrome and Edge extension uses JavaScript, HTML/CSS and Manifest V3. Its background service worker reads the Youth HCMUTE API directly and caches the event list in browser storage. [Utelity releases](https://github.com/februus268/Utelity-Releases/releases/latest)
- **VietGoo** is an AI travel companion for exploring Vietnamese landmarks and local culture. I used the Gemini API to generate historical stories and audio tours. The project placed in the national Top 500 of AI Riser Vietnam 2026. [Try VietGoo](https://vietgoo.ai.studio/)
- **EduRoom** uses Django and SQLite to manage classroom bookings, teaching schedules and room usage reports for Vietnamese high schools. [EduRoom](https://github.com/februus268/EduRoom)

## About the site

The portfolio is built with React, TypeScript and Vite. Light and dark follow your device by default. The navigation can switch both the color mode and the site theme (Default, Christmas or Lunar New Year), and it remembers your choices. The homepage’s Canvas 2D short plays automatically, can be paused and displays a still frame when your device requests reduced motion.

Until a visitor picks a theme, the site follows the season every year: Christmas through December, and Lunar New Year from the 23rd of the last lunar month to the 15th of the first. The dates are set in the inline script in [`index.html`](index.html), and each theme’s styles are in [`src/themes.css`](src/themes.css).

## Run locally

Use Node.js 22.12 or later with npm.

```bash
git clone https://github.com/februus268/thisismyportfolio.git
cd thisismyportfolio
npm ci
npm run dev
```

Open the localhost URL printed by Vite. To build and preview the production site, run the following commands.

```bash
npm run build
npm run preview
```

The build runs TypeScript checks and writes the static site to `dist/`.

## Update and deploy

- Edit projects, experience and technical skills in [`src/components/`](src/components/).
- Edit the homepage animation in [`moonRoverScene.ts`](src/components/moonRoverScene.ts).
- Edit the standalone Utelity pipeline demo in [`public/utelity_animation.html`](public/utelity_animation.html).

Cloudflare Workers Builds deploys the site from GitHub’s `main` branch. The build command and static asset directory are defined in [`wrangler.jsonc`](wrangler.jsonc).
