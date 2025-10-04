# AI Short Film Agency Automation

This repository hosts the end-to-end pipeline for turning industry articles into Thai short-film scripts and hosted avatar videos with minimal manual effort.

## Highlights

- **MCP + LLM workflow**: Scrape sources, filter, and generate Thai scripts via workflow-config.json and instructions.md.
- **Node automation**: utomation/ scripts fetch new posts, batch-generate scripts, pull ambience, and render avatar videos (D-ID fallback when HeyGen credits are unavailable).
- **CI ready**: .github/workflows/auto-video-scripts.yml schedules the pipeline on GitHub Actions once secrets are configured.
- **Documentation & tracking**: The blueprint and task tracker live in ideo_automation_blueprint.md and 	odolist.md. See contents/README.md for a guided map of project assets.

## Quick Start

`ash
npm install
npm run fetch:posts
npm run generate:scripts
npm run render:did   # requires D-ID + ElevenLabs secrets
`

Before running the automation, create a .env (excluded from git) or GitHub Secrets with:

- GEMINI_API_KEY, OPENROUTER_API_KEY
- ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID
- FREESOUND_CLIENT_ID, FREESOUND_API_KEY
- DID_API_KEY, DID_API_SECRET, DID_AVATAR_ID
- (Optional) HEYGEN_* keys when credits are available

For more context, open contents/README.md.
