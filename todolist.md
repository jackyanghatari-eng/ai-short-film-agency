# Video Automation Roadmap Tracker

_Last updated: 2025-01-15_

## Current Focus
- [ ] Confirm VS Code and MCP extensions installed
- [ ] Decide on primary LLM (Gemini free tier vs. alternative)
- [ ] Outline first target topics/URLs list

## Phase 1 - Environment Setup
- [x] Install VS Code plus Claude Dev extension; MCP Tools pack not listed in marketplace (attempted `code --install-extension modelcontextprotocol.mcp-tools`).
- [x] Install Node.js LTS and verify `node --version` and `npm --version` (v22.17.1 / 11.4.2 confirmed)
- [x] Install MCP servers globally (puppeteer, filesystem installed; fetch package currently missing from npm)
- [x] Configure MCP servers in VS Code settings JSON (`.vscode/settings.json`)

## Phase 2 - API Setup
- [x] Create Gemini API key and store in `.env`
- [x] Create OpenRouter API key and add optional credit (key stored in `.env`)
- [x] Add `.env` to `.gitignore`

## Phase 3 - First Automated Workflow
- [x] Draft `workflow-config.json` with scrape, filter, generate, save steps
- [x] Write `instructions.md` with detailed per-step guidance
- [ ] Execute workflow via MCP-enabled AI agent in VS Code
- [ ] Review first script output and capture improvement notes

## Phase 4 - Test and QA
- [ ] Run provided TechCrunch test case
- [ ] Check hook, main content, CTA timing and tone
- [ ] Validate metadata (sources, keywords) saved with script

## Workflow Automation Enhancements
- [ ] Create `single-video.prompt` template
- [ ] Create `batch-videos.prompt` template
- [ ] Create `research-and-script.prompt` template
- [x] Build GitHub automation pipeline (fetch + generate scripts, scheduled workflow)
- [x] Dry-run GitHub workflow locally with `npm run automation:run` (fetch + generate succeeded for 5 posts)
- [x] Pick scheduling tool (GitHub Actions workflow created at `.github/workflows/auto-video-scripts.yml`).

## AI Host Integration
- [x] Clone narrator voice with ElevenLabs/Resemble and store API credentials securely (voice ID ZohKEKAPtRDbGLfhv6aN in `.env`)
- [ ] Run `npm run render:heygen` to produce first hosted video sample
- [ ] Fetch ambience with `npm run fetch:ambient` and blend in edit stage
- [ ] Choose AI avatar studio (HeyGen, Synthesia, D-ID) and upload the custom voice
- [ ] Automate avatar renders from `generated_scripts/<DATE>/` (batch API calls)
- [ ] Review sample host video and collect feedback for tone adjustments

## Scaling Roadmap
- [ ] Month 1-2: Produce 30-50 scripts and refine prompts
- [ ] Month 3-4: Build reusable template library and track spend ($5-10)
- [ ] Month 5-6: Enable batch automation for 300+ scripts ($20-35)
- [ ] Month 7+: Layer analytics, A/B testing, and premium models ($35-50)

## Notes
- 2025-10-05: Added D-ID render pipeline (`automation/render_did.js`) with ElevenLabs voice fallback.
- 2025-10-05: Added temporary GitHub PAT to `.env` (rotate and move to GitHub Secrets before automation runs).
- 2025-10-05: Recorded ElevenLabs voice (ID ZohKEKAPtRDbGLfhv6aN) for AI host pipeline.
- 2025-10-05: Decoded HeyGen API key and added avatar/voice IDs to `.env` for automated hosting.
- 2025-10-05: Stored ElevenLabs and Freesound API credentials in `.env` for voice and background audio automation.
- 2025-10-05: Local dry-run generated 5 scripts via `npm run automation:run`; outputs saved under `generated_scripts/`.
- 2025-10-05: Added AI host integration checklist (voice clone + avatar workflow).
- 2025-10-05: Added GitHub Actions automation and Node scripts for monthly AI blog ingestion.
- 2025-10-05: Drafted Phase 3 artifacts (`workflow-config.json`, `instructions.md`).
- 2025-10-05: Added DeepSeek API key placeholder to `.env` from `openrouter-api.txt`.
- 2025-10-05: Added OpenRouter key from `openrouter-api.txt` into `.env`.
- 2025-10-04: `.env` created with Gemini key from local txt; awaiting OpenRouter key (placeholder left blank).
- 2025-10-04: Attempted to install MCP Tools extension pack; VS Code marketplace returned "Extension not found".
- 2025-10-04: Installed puppeteer/filesystem MCP servers; fetch package unavailable on npm (E404).
- Update checklist with completion dates or quick wins after each work session.









