# 🎯 Career Roadmap Agent

An AI-powered career coaching agent that quizzes you on your skills, scores you, and builds a personalized learning roadmap to reach your target role and salary.

---

## ✨ Features

- **Skill Assessment Quiz** — 5–8 questions per skill (easy → medium → hard), one at a time
- **Instant Feedback** — Correct/incorrect after each answer with explanation
- **Scoring System** — Pass (≥60%) or Needs Work (<60%)
- **Personalized Roadmap** — Next skills to learn based on your role + LPA target
- **Free Resources Only** — freeCodeCamp, MDN, The Odin Project, CS50, roadmap.sh, etc.
- **Return & Re-quiz** — Come back after studying, get re-tested and advance
- **Live Sidebar** — Track your skill progress in real time
- **Quick Start Chips** — One-click role presets

---

## 🚀 Setup (3 steps)

### Step 1 — Get a free Anthropic API key
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up for a free account
3. Create an API key under **API Keys**

### Step 2 — Add your API key
Open `js/config.js` and replace `YOUR_API_KEY_HERE`:

```js
const CONFIG = {
  API_KEY: 'sk-ant-xxxxxxxxxx',   // ← paste your key here
  ...
};
```

### Step 3 — Open the app
Just open `index.html` in any modern browser. No server needed!

```
double-click index.html   ← that's it
```

---

## 🎮 How to Use

1. **Tell the agent your goal** — role, target LPA, and current skills
2. **Take the quiz** — answer questions one by one on your existing skills
3. **Get your score** — the agent evaluates if you're good enough or need more practice
4. **Get a roadmap** — the agent tells you the next skill to learn, how long, and where (free)
5. **Study and return** — come back and say "I'm back, ready to be quizzed"
6. **Repeat** until you're role-ready!

---

## 📁 Project Structure

```
career-roadmap-agent/
├── index.html          ← main app
├── css/
│   └── style.css       ← dark theme UI
├── js/
│   ├── config.js       ← API key + system prompt (edit this)
│   ├── state.js        ← app state management
│   ├── api.js          ← Anthropic API calls
│   ├── ui.js           ← message rendering + formatting
│   ├── sidebar.js      ← skill tracker sidebar
│   └── main.js         ← app controller + event handlers
└── README.md
```

---

## 🔧 Customization

### Change the AI model
In `js/config.js`, the default is `claude-3-haiku-20240307` (fastest + cheapest).
For best quality, change to:
```js
MODEL: 'claude-3-5-sonnet-20241022',
```

### Adjust quiz difficulty
Edit the `SYSTEM_PROMPT` in `js/config.js` — look for the PHASE 2 section.

### Add new quick-start roles
In `index.html`, find the `.welcome-chips` div and add:
```html
<button class="welcome-chip" onclick="quickStart('I want to become a Cloud Architect targeting 25 LPA')">Cloud Architect</button>
```

---

## 🌐 Supported Roles (examples)

- Frontend / Backend / Full Stack Developer
- Data Analyst / Data Scientist
- Machine Learning Engineer
- DevOps / Cloud Engineer
- UI/UX Designer
- Android / iOS Developer
- Cybersecurity Analyst
- Product Manager
- And any other tech role!

---

## 📦 No Dependencies

- Pure HTML, CSS, JavaScript — zero npm, zero build step
- Only external: Google Fonts (Inter) loaded via CDN
- Works offline after first load (except API calls)

---

## 💡 Tips

- Be honest about your skill level — the roadmap is only as good as your input
- After studying a skill, come back and say: *"I studied [skill], ready for quiz"*
- Use Shift+Enter for multi-line messages
- Click the ☰ menu to toggle the sidebar skill tracker
- Use the quick-start chips to jump right in

---

## 🔑 API Costs

Uses Anthropic's Claude API. Approximate costs with `claude-3-haiku`:
- ~$0.001 per full quiz session (very cheap)
- New accounts get free credits at [console.anthropic.com](https://console.anthropic.com)
