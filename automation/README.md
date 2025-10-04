# GitHub Automation for AI Video Scripts

This setup pulls fresh AI research posts from the last 30 days, lets DeepSeek reason about Thai audience concerns, and asks Gemini to produce final Thai video scripts. Everything runs inside GitHub Actions so your local machine stays free.

## Workflow Overview

1. **Fetch feeds** from Google DeepMind and Google AI blogs via RSS (`automation/fetch_ai_blogs.js`).
2. **Filter to the last month** of posts and save structured metadata to `automation/output/latest_posts.json`.
3. **Reason with DeepSeek** about audience fears and talking points, then **generate scripts with Gemini** (`automation/generate_scripts.js`).
4. **Render voice** with ElevenLabs and **optionally create avatar video** via HeyGen or D-ID (`automation/render_did.js`).
5. **Schedule with GitHub Actions** via `.github/workflows/auto-video-scripts.yml` to run daily or on demand.

## Repository Structure

```
automation/
  fetch_ai_blogs.js     # RSS aggregation (last 30 days)
  generate_scripts.js   # DeepSeek reasoning + Gemini script generation
  fetch_freesound.js    # Ambient audio downloader
  render_did.js         # D-ID avatar rendering pipeline (ElevenLabs audio)
  render_heygen.js      # HeyGen pipeline (requires paid plan)
  output/latest_posts.json
.github/workflows/
  auto-video-scripts.yml
package.json
render_queue/           # Hosted video renders (HeyGen or D-ID)
ambient_audio/          # Downloaded ambience clips
voice_renders/          # ElevenLabs speech snippets
```

Feel free to adjust feed URLs or add more sources (e.g., Thai tech sites) in `FEEDS` inside `fetch_ai_blogs.js`.

## Secrets Required (GitHub Actions)

Add these in **Settings ¡÷ Secrets and variables ¡÷ Actions**:

- `OPENROUTER_API_KEY` ¡V DeepSeek reasoning via OpenRouter.
- `GEMINI_API_KEY` ¡V Final script generation.
- `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID` ¡V Thai TTS voice.
- `FREESOUND_CLIENT_ID`, `FREESOUND_API_KEY` ¡V Ambient audio downloads.
- `HEYGEN_API_KEY`, `HEYGEN_AVATAR_ID`, `HEYGEN_VOICE_ID`, `HEYGEN_GROUP_ID` (optional) ¡V HeyGen automation (paid plan only).
- `DID_API_KEY`, `DID_API_SECRET`, `DID_AVATAR_ID` ¡V D-ID avatar renders.

## Running Locally

```bash
npm install
npm run fetch:posts
npm run generate:scripts
npm run fetch:ambient       # optional ambience pull
npm run render:did          # render via D-ID (uses ElevenLabs audio)
```

Outputs land in `generated_scripts/<YYYY-MM-DD>/`, `ambient_audio/`, `voice_renders/`, and `render_queue/`. Review the JSON metadata for quick summaries.

## Extending the System

- Add Thai news feeds to `FEEDS` or separate domestic sources.
- Use GitHub Actions artifacts (already configured) or auto-commit changes via PAT.
- Append another stage in `generate_scripts.js` to create thumbnails or social snippets once scripts are generated.

## Video Rendering & Audio Enhancements

- `npm run render:did`: Generate ElevenLabs audio and send to D-ID, saving MP4 into `render_queue/`.
- `npm run render:heygen`: Use HeyGen pipeline once API credits are available.
- `npm run fetch:ambient`: Pull ambient loops via Freesound and store in `ambient_audio/` (adjust `FREESOUND_KEYWORD_LIMIT`).

Update GitHub Actions secrets with all required keys so scheduled runs can render hosts and add background sound automatically.
