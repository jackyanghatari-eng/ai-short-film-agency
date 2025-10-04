# Complete No-Code Automated Video Creation Blueprint for Startups

## Executive Summary

This blueprint provides a step-by-step guide to building an automated video creation system with minimal coding required and maximum cost efficiency. Perfect for startups with limited technical resources and budget constraints, this system transforms raw web data into polished video scripts automatically.

**Total Monthly Cost: $0-10** (staying within free tiers)  
**Setup Time: 2-4 hours**  
**Technical Skill Required: Beginner to Intermediate**

---

## Table of Contents

1. [System Overview](#system-overview)
2. [Prerequisites & Setup](#prerequisites--setup)
3. [Component Breakdown](#component-breakdown)
4. [Step-by-Step Implementation](#step-by-step-implementation)
5. [Cost Analysis](#cost-analysis)
6. [Workflow Automation](#workflow-automation)
7. [Scaling Strategy](#scaling-strategy)
8. [Troubleshooting](#troubleshooting)

---

## System Overview

### What This System Does

**Input:** URLs or topics you want to create videos about  
**Process:** Automated scraping ??AI filtering ??Script generation  
**Output:** Ready-to-use video scripts in your target language

### The Digital Assembly Line

```
[Web Data] ??[VS Code + MCP] ??[LLM Processing] ??[Video Script]
    ??             ??                   ??               ??
Raw content   Command Center    AI "Brains"      Final output
```

### Key Advantages

- **No Complex Coding:** MCP handles all tool integrations automatically
- **Ultra Low Cost:** Stay within free tiers or spend <$10/month
- **Instant Flexibility:** Switch AI models without code changes
- **Multilingual:** Generate scripts in any language (Thai, English, etc.)
- **Scalable:** Start small, grow as needed

---

## Prerequisites & Setup

### What You'll Need

#### 1. Software (All Free)

- **Visual Studio Code** (Download: https://code.visualstudio.com/)
- **Node.js** (Download: https://nodejs.org/) - Required for MCP
- **Git** (Download: https://git-scm.com/) - For version control

#### 2. Free Accounts to Create

- **Google AI Studio** (For Gemini API): https://makersuite.google.com/
- **OpenRouter** (API Aggregator): https://openrouter.ai/
- **Alternative:** DeepSeek Account: https://platform.deepseek.com/

#### 3. VS Code Extensions

Install these directly from VS Code marketplace:
- **Claude Dev** or **Continue** (for MCP support)
- **MCP Extension Pack** (if available)

---

## Component Breakdown

### 1. Visual Studio Code: Your Command Center

**Why VS Code?**
- Native MCP support (no custom setup needed)
- Free and lightweight
- AI agent can execute tasks automatically
- Rich extension ecosystem

**Role in Blueprint:**
- Central hub where everything happens
- Provides interface for AI to interact with tools
- Manages workflow execution

### 2. Model Context Protocol (MCP): The Universal Connector

**What It Solves:**
Without MCP, you'd need to write custom code for each tool integration:
```
Your Code ????Scraper
Your Code ????API
Your Code ????Database
(Requires 100+ lines per integration)
```

With MCP:
```
MCP ????All Tools
(Zero custom code needed)
```

**Key MCP Servers You'll Use:**
- **Puppeteer MCP**: Web scraping
- **Filesystem MCP**: File management
- **Fetch MCP**: API calls
- **Brave Search MCP**: Search functionality

### 3. Large Language Models: The AI Brain

**Recommended Models (By Budget):**

| Budget Level | Model | Cost | Best For |
|-------------|-------|------|----------|
| **Free Tier** | Gemini 2.5 Flash-Lite | $0 (15 RPM free) | Starting out, testing |
| **Budget** | DeepSeek R1 | ~$8.55/month | Active development |
| **Premium** | Claude Sonnet | ~$15/month | High-quality output |

**What the LLM Does:**
1. **Data Filtering**: Analyzes scraped content, identifies relevant information
2. **Script Generation**: Creates engaging video scripts from filtered data
3. **Language Translation**: Converts content to target language (Thai, etc.)
4. **Content Optimization**: Ensures script flows naturally for video format

### 4. API Aggregators: Your Master Key

**Why Use OpenRouter or Together AI?**

**Without Aggregator:**
```javascript
// Need separate code for each model
if (model === 'gemini') {
  // Gemini-specific API call
} else if (model === 'deepseek') {
  // DeepSeek-specific API call
}
```

**With Aggregator:**
```javascript
// One line works for all models
api.call(model: "gemini-2.5-flash-lite")
api.call(model: "deepseek-r1") // Just change name!
```

**Benefits:**
- Single API key for 100+ models
- Instant model switching
- Unified billing
- Automatic failover

---

## Step-by-Step Implementation

### Phase 1: Environment Setup (30 minutes)

#### Step 1.1: Install VS Code & Extensions

1. Download and install VS Code
2. Open VS Code
3. Press `Ctrl+Shift+X` (Windows) or `Cmd+Shift+X` (Mac)
4. Search for and install:
   - "Claude Dev" or "Continue"
   - "MCP Tools"

#### Step 1.2: Install Node.js

1. Download Node.js LTS version
2. Run installer with default settings
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

#### Step 1.3: Set Up MCP Servers

1. Open VS Code terminal (`Ctrl+``)
2. Install MCP servers:
   ```bash
   npm install -g @modelcontextprotocol/server-puppeteer
   npm install -g @modelcontextprotocol/server-filesystem
   npm install -g @modelcontextprotocol/server-fetch
   ```

3. Configure MCP in VS Code:
   - Open Settings (File ??Preferences ??Settings)
   - Search for "MCP"
   - Add server configurations:

```json
{
  "mcp.servers": {
    "puppeteer": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
    },
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem"]
    }
  }
}
```

### Phase 2: API Setup (20 minutes)

#### Step 2.1: Get Gemini API Key (Free Tier)

1. Go to https://makersuite.google.com/
2. Click "Get API Key"
3. Create a new project
4. Copy your API key
5. **Free tier includes:** 15 requests per minute, 1 million tokens per day

#### Step 2.2: Set Up OpenRouter

1. Visit https://openrouter.ai/
2. Sign up with Google/GitHub
3. Go to Keys section
4. Create new API key
5. Add $5 credit (optional, but recommended)

#### Step 2.3: Configure API Keys in VS Code

1. Create `.env` file in your project:
```
GEMINI_API_KEY=your_gemini_key_here
OPENROUTER_API_KEY=your_openrouter_key_here
```

2. Add to `.gitignore`:
```
.env
```

### Phase 3: Create Your First Automated Workflow (45 minutes)

#### Step 3.1: Define Your Workflow

Create `workflow-config.json`:

```json
{
  "workflow_name": "Video Script Generator",
  "steps": [
    {
      "name": "scrape_content",
      "tool": "puppeteer",
      "description": "Scrape target website for raw content"
    },
    {
      "name": "filter_content",
      "tool": "llm",
      "model": "gemini-2.5-flash-lite",
      "description": "Filter and extract relevant information"
    },
    {
      "name": "generate_script",
      "tool": "llm",
      "model": "gemini-2.5-flash-lite",
      "description": "Generate video script in Thai"
    },
    {
      "name": "save_output",
      "tool": "filesystem",
      "description": "Save script to file"
    }
  ]
}
```

#### Step 3.2: Create Natural Language Instructions

Create `instructions.md`:

```markdown
# Video Script Generation Instructions

## Task
Create a video script from web content about [TOPIC]

## Steps to Execute

1. **Scrape Content**
   - Visit: [TARGET_URL]
   - Extract: article text, headlines, key points
   - Save raw data

2. **Filter Content**
   - Identify most engaging information
   - Focus on: statistics, stories, actionable tips
   - Remove: ads, navigation, irrelevant content
   - Target audience: Thai millennials interested in tech

3. **Generate Script**
   - Language: Thai
   - Format: 3-5 minute video
   - Structure:
     * Hook (15 seconds)
     * Main content (2-4 minutes)
     * Call to action (30 seconds)
   - Tone: Friendly, educational, engaging

4. **Save Output**
   - Filename: video_script_[DATE].txt
   - Include: script + metadata (sources, keywords)
```

#### Step 3.3: Execute with AI Agent

1. Open VS Code
2. Activate your MCP-enabled AI extension
3. Paste your instructions from `instructions.md`
4. Add the target URL
5. Type: "Execute this workflow"

The AI agent will:
- Read your instructions
- Use MCP to call Puppeteer for scraping
- Process data with Gemini
- Save the final script
- All automatically!

#### Step 3.4: Promote Workflow to GitHub Automation

1. Add the automation scripts to your repo:
   - `automation/fetch_ai_blogs.js` collects the last 30 days of posts from Google DeepMind and Google AI blogs and writes `automation/output/latest_posts.json`.
   - `automation/generate_scripts.js` chains DeepSeek (reasoning) and Gemini (Thai script generation) for each post and stores outputs under `generated_scripts/<DATE>/`.
2. Create `.github/workflows/auto-video-scripts.yml` so GitHub Actions can install dependencies, run the fetch/generate scripts, and publish artifacts on a schedule (daily at 00:00 UTC by default).
3. Store `OPENROUTER_API_KEY` and `GEMINI_API_KEY` as repository secrets; optionally add `OPENROUTER_SITE_URL` for attribution.
4. Test locally with `npm run automation:run` before enabling the scheduled workflow.
5. (Optional) Extend the feed list with Thai tech sources or additional AI research sites to enrich your script backlog.

### Phase 4: Test Your First Run (15 minutes)

**Test Case Example:**

Target: A tech news article about AI  
URL: https://techcrunch.com/2024/01/15/ai-development-trends/

**Expected Output:**
```
File: video_script_2025-01-15.txt

[HOOK - 15 seconds]
‡∏Ñ‡∏∏‡∏ì‡∏£‡∏π‡?‡∏´‡∏£‡∏∑‡∏≠‡πÑ‡∏°‡πà‡∏ß‡πà‡∏≤ AI ‡∏Å‡∏≥‡∏•‡∏±‡∏á‡?‡∏õ‡∏•‡∏µ‡?‡∏¢‡?‡πÅ‡?‡∏•‡?‡πÇ‡∏•‡∏Å‡∏≠‡∏¢‡?‡∏≤‡?‡∏ó‡∏µ‡πà‡?‡∏?∏≤‡πÑ‡∏°‡πà‡?‡∏Ñ‡∏¢‡∏Ñ‡∏¥‡∏?..

[MAIN CONTENT - 3 minutes]
‡∏ß‡∏±‡∏ô‡?‡∏µ‡?‡πÄ‡∏?∏≤‡∏°‡∏≤‡∏î‡∏π‡∏Å‡∏±‡∏ô‡∏ß‡πà‡∏≤ 3 ‡πÄ‡∏ó‡∏£‡∏ô‡?‡πå‡?‡∏´‡?‡πà‡?‡∏≠‡? AI ‡πÉ‡?‡∏õ‡∏µ 2024...

[CALL TO ACTION - 30 seconds]
‡∏ñ‡?‡∏≤‡?‡∏∏‡?‡∏™‡?‡πÉ‡?‡πÄ‡∏?∏∑‡πà‡∏≠‡∏?AI ‡πÅ‡∏•‡∏∞‡?‡∏ó‡?‡πÇ‡?‡πÇ‡∏•‡∏¢‡∏µ ‡∏≠‡∏¢‡πà‡∏≤‡∏•‡∏∑‡∏?..
```

---

## Cost Analysis

### Scenario 1: Hobby/Testing (Free)

**Monthly Usage:**
- 30 video scripts per month
- 1 script = 3 API calls (scrape analysis, filter, generate)
- Total: 90 API calls

**Costs:**
- Gemini Free Tier: $0 (well within limits)
- VS Code: $0
- MCP: $0
- **Total: $0/month**

### Scenario 2: Active Startup (Budget)

**Monthly Usage:**
- 100 video scripts per month
- 300 API calls total
- Mix of models for quality

**Costs:**
- Gemini: $0 (within free tier)
- OpenRouter (backup): ~$5/month
- DeepSeek (premium content): ~$3/month
- **Total: $8/month**

### Scenario 3: Growing Business (Premium)

**Monthly Usage:**
- 500 video scripts per month
- 1,500 API calls
- Higher quality models

**Costs:**
- Gemini Pro: $15/month
- OpenRouter: $10/month
- Claude API (occasional): $10/month
- **Total: $35/month**

### Cost Comparison: Traditional vs. This Blueprint

| Solution | Monthly Cost | Setup Time |
|----------|-------------|------------|
| **Hiring Writer** | $2,000+ | Weeks |
| **Custom Development** | $5,000+ | Months |
| **No-Code SaaS Tools** | $99-499 | Hours |
| **This Blueprint** | $0-35 | 2-4 hours |

---

## Workflow Automation

### Creating Reusable Workflows

#### Template 1: Single URL to Script

Create `single-video.prompt`:

```
Generate a video script from this URL: [URL]
Target audience: [AUDIENCE]
Language: [LANGUAGE]
Duration: [DURATION] minutes
Execute the full workflow and save to scripts/output.txt
```

#### Template 2: Batch Processing

Create `batch-videos.prompt`:

```
Process these URLs and create video scripts for each:

1. [URL_1]
2. [URL_2]
3. [URL_3]

Settings:
- Language: Thai
- Duration: 3-5 minutes each
- Save to: scripts/batch_[DATE]/

Execute all and provide summary report.
```

#### Template 3: Topic Research + Script

Create `research-and-script.prompt`:

```
Topic: [TOPIC]

1. Research the topic using web search
2. Find 3-5 best sources
3. Scrape content from each
4. Synthesize into one comprehensive script
5. Language: Thai
6. Include sources in metadata

Execute and save to scripts/research/[TOPIC].txt
```

### Scheduling Automation

For completely hands-off operation:

1. **Option A: Use Windows Task Scheduler / macOS Automator**
   - Create batch file that opens VS Code with prompt
   - Schedule daily/weekly execution

2. **Option B: Use GitHub Actions (Free tier)**
   ```yaml
   name: Generate Daily Script
   on:
     schedule:
       - cron: '0 9 * * *'  # 9 AM daily
   jobs:
     generate:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         - run: node scripts/auto-generate.js
   ```

---

### AI Host Automation

- **Voice Prep:** Clone your narrator voice with ElevenLabs, Resemble AI, or Microsoft Custom Neural Voice using 10-15 minutes of high-quality Thai speech. Export an API key for programmatic synthesis.
- **Avatar Rendering:** Connect the generated Thai script, audio, and metadata to an AI-avatar service (HeyGen, Synthesia, D-ID). `automation/render_did.js` shows how to pair ElevenLabs audio with D-ID when HeyGen credits are limited.
- **Batch Rendering Pipeline:** Supply the `generated_scripts/<DATE>/` folder to the avatar API (see `automation/render_heygen.js`) and trigger renders automatically; store finished MP4s in `render_queue/` for review.
- **Post-Processing:** Save rendered MP4s alongside scripts, attach attribution cards, and push the final assets to your distribution workflow (YouTube, social schedulers).
- **Background Sound:** Use Freesound API cues to add natural ambience or loops that match each video segment.
- **Feedback Loop:** Capture viewer sentiment to refine both the script prompts and avatar delivery style for future batches.

---

## Scaling Strategy

### Month 1-2: Validation Phase
- **Goal:** Generate 30-50 scripts
- **Focus:** Test quality, refine prompts
- **Cost:** $0 (free tier)
- **Setup:** Manual execution

### Month 3-4: Automation Phase
- **Goal:** 100+ scripts monthly
- **Focus:** Build reusable templates
- **Cost:** $5-10 (paid tier)
- **Setup:** Semi-automated workflows

### Month 5-6: Scale Phase
- **Goal:** 300+ scripts monthly
- **Focus:** Batch processing, scheduling
- **Cost:** $20-35 (premium models)
- **Setup:** Fully automated

### Month 7+: Optimization Phase
- **Goal:** 500+ scripts monthly
- **Focus:** Quality improvement, A/B testing
- **Cost:** $35-50 (custom model fine-tuning)
- **Setup:** Advanced automation + analytics

---

## Advanced Tips & Best Practices

### 1. Optimize Your Prompts

**Basic Prompt (Lower Quality):**
```
Create a video script from this article: [URL]
```

**Optimized Prompt (Higher Quality):**
```
Create an engaging 3-minute video script:

Source: [URL]
Audience: Thai millennials (age 25-35) interested in technology
Tone: Conversational, enthusiastic, educational

Structure:
1. Hook: Start with surprising statistic or question
2. Main content: 3 key points with examples
3. Call to action: Subscribe + follow on social

Language: Thai (use modern, casual language)
Format: Include [timestamps] and [visual suggestions]

Extract the most shareable insights and present them in story format.
```

### 2. Build a Content Library

Create folders:
```
project/
?ú‚??Ä scripts/
??  ?ú‚??Ä output/          # Generated scripts
??  ?ú‚??Ä templates/       # Reusable prompts
??  ?î‚??Ä archive/         # Old versions
?ú‚??Ä sources/
??  ?ú‚??Ä urls.txt         # URL collections
??  ?î‚??Ä topics.txt       # Topic ideas
?î‚??Ä config/
    ?ú‚??Ä audiences.json   # Target audience profiles
    ?î‚??Ä styles.json      # Script style templates
```

### 3. Quality Control Checklist

After each script generation:
- [ ] Script length matches target (3-5 minutes)
- [ ] Language is natural and engaging
- [ ] Facts are accurate (verify key claims)
- [ ] Structure follows hook ??content ??CTA
- [ ] Visual suggestions are practical
- [ ] Tone matches target audience

### 4. Cost Optimization Tricks

**Use Free Tier Strategically:**
- Gemini: Data filtering (cheap task)
- GPT-4: Script generation (quality task)
- DeepSeek: Batch processing (volume task)

**Cache Results:**
```javascript
// Save filtered content for reuse
{
  "url": "example.com/article",
  "filtered_content": "...",
  "cache_date": "2025-01-15",
  "reuse_count": 3
}
```

**Batch API Calls:**
- Process 10 URLs ??Filter all ??Generate all
- Saves 50% on API calls vs. one-by-one

---

## Troubleshooting

### Common Issues & Solutions

#### Issue 1: MCP Server Not Connecting

**Symptoms:** AI can't execute scraping commands

**Solutions:**
1. Restart VS Code
2. Check MCP configuration in settings
3. Verify Node.js is installed: `node --version`
4. Reinstall MCP servers:
   ```bash
   npm install -g @modelcontextprotocol/server-puppeteer --force
   ```

#### Issue 2: API Rate Limits

**Symptoms:** "Rate limit exceeded" errors

**Solutions:**
1. Check your API dashboard for limits
2. Implement delays between calls:
   ```javascript
   await sleep(2000); // 2 second delay
   ```
3. Switch to paid tier or different model
4. Use OpenRouter's automatic fallback

#### Issue 3: Low-Quality Scripts

**Symptoms:** Scripts are generic or off-topic

**Solutions:**
1. Improve your filtering prompt:
   - Add specific criteria
   - Provide examples of good content
   - Specify what to exclude
2. Use better model (Claude > Gemini for creative writing)
3. Add few-shot examples in prompt
4. Post-process with second LLM call for refinement

#### Issue 4: Scraping Failures

**Symptoms:** Can't access certain websites

**Solutions:**
1. Check if site blocks bots (use headers)
2. Try alternative MCP tools (Fetch instead of Puppeteer)
3. Use pre-scraped content or RSS feeds
4. Implement retry logic with delays

---

## Next Steps & Expansion

### Phase 1 Additions: Enhance Script Quality
- Add sentiment analysis
- Include SEO keywords automatically
- Generate thumbnail suggestions
- Create social media snippets

### Phase 2: Video Production Integration
- Clone your narrator voice and connect to text-to-speech APIs (ElevenLabs, Resemble AI) for consistent Thai delivery
- Pair scripts + audio with AI avatar studios (HeyGen, Synthesia, D-ID) so a virtual host fronts every video
- Integrate with video editing APIs (Runway, Descript)
- Automate thumbnail creation (DALL-E, Midjourney)
- Add background music selection

### Phase 3: Distribution Automation
- Auto-upload to YouTube
- Schedule social media posts
- Generate video descriptions
- Create subtitle files

### Phase 4: Analytics & Optimization
- Track which scripts perform best
- A/B test different hooks
- Analyze engagement patterns
- Fine-tune prompts based on data

---

## Resources & Support

### Official Documentation
- VS Code MCP Guide: https://code.visualstudio.com/
- Model Context Protocol: https://modelcontextprotocol.io/
- Gemini API: https://ai.google.dev/
- OpenRouter Docs: https://openrouter.ai/docs

### Community Resources
- MCP Discord: Join for troubleshooting
- GitHub Templates: Search for "MCP video automation"
- YouTube Tutorials: "MCP tutorial" "VS Code AI agent"

### Cost Monitoring Tools
- OpenRouter Dashboard: Track usage in real-time
- Google Cloud Console: Monitor Gemini usage
- Spreadsheet template: Track monthly costs per script

---

## Conclusion

This blueprint provides everything you need to build a fully automated video content creation system without writing complex code. By leveraging MCP's universal protocol, free-tier LLMs, and VS Code's AI capabilities, you can generate hundreds of video scripts monthly for less than the cost of a coffee subscription.

**Key Takeaways:**
1. Start with free tier to validate concept
2. Use natural language to control automation
3. Scale gradually as you prove ROI
4. Optimize costs by mixing model tiers
5. Build reusable templates for efficiency

**Your First Week Action Plan:**
- Day 1: Setup environment (2 hours)
- Day 2: Create first script manually (1 hour)
- Day 3: Build first automated workflow (2 hours)
- Day 4: Generate 5 test scripts (1 hour)
- Day 5: Refine prompts based on results (2 hours)
- Day 6-7: Create reusable templates (3 hours)

By Week 2, you should be generating 10+ scripts weekly with minimal manual effort. By Month 2, you'll have a fully automated system producing 100+ scripts monthly for under $10.

**Ready to start?** Follow Phase 1 setup and create your first automated video script today!
