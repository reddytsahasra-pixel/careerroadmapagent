// ── UI Helpers ──
const UI = {
  chatInner: null,

  init() {
    this.chatInner = document.getElementById('chatInner');
  },

  // ── Render agent message ──
  addAgentMsg(text) {
    const row = document.createElement('div');
    row.className = 'msg-row';
    row.innerHTML = `
      <div class="msg-avatar agent-avatar-icon" aria-hidden="true">AI</div>
      <div class="msg-bubble agent-bubble">${this.format(text)}</div>
    `;
    this.chatInner.appendChild(row);
    this.scroll();
    return row;
  },

  // ── Render user message ──
  addUserMsg(text) {
    const row = document.createElement('div');
    row.className = 'msg-row user-row';
    row.innerHTML = `
      <div class="msg-avatar user-avatar-icon" aria-hidden="true">U</div>
      <div class="msg-bubble user-bubble">${this.escape(text)}</div>
    `;
    this.chatInner.appendChild(row);
    this.scroll();
  },

  // ── Typing indicator ──
  showTyping() {
    const row = document.createElement('div');
    row.className = 'typing-row';
    row.id = 'typing';
    row.innerHTML = `
      <div class="msg-avatar agent-avatar-icon" aria-hidden="true">AI</div>
      <div class="typing-bubble">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    `;
    this.chatInner.appendChild(row);
    this.scroll();
    document.querySelector('.status-dot').classList.add('thinking');
    document.getElementById('statusText').textContent = 'Thinking…';
  },

  removeTyping() {
    const el = document.getElementById('typing');
    if (el) el.remove();
    document.querySelector('.status-dot').classList.remove('thinking');
    document.getElementById('statusText').textContent = 'Ready';
  },

  // ── Welcome screen ──
  showWelcome() {
    this.chatInner.innerHTML = `
      <div class="welcome">
        <div class="welcome-icon">🎯</div>
        <h1>Career Roadmap Agent</h1>
        <p>Tell me your target role, LPA, and current skills — I'll quiz you, score you, and build your personalized learning roadmap.</p>
        <div class="welcome-chips">
          <button class="welcome-chip" onclick="quickStart('I want to become a Full Stack Developer targeting 12 LPA')">Full Stack Developer</button>
          <button class="welcome-chip" onclick="quickStart('I want to become a Data Analyst targeting 8 LPA')">Data Analyst</button>
          <button class="welcome-chip" onclick="quickStart('I want to become a DevOps Engineer targeting 15 LPA')">DevOps Engineer</button>
          <button class="welcome-chip" onclick="quickStart('I want to become a Machine Learning Engineer targeting 20 LPA')">ML Engineer</button>
        </div>
      </div>
    `;
  },

  // ── Format agent text (markdown-lite) ──
  format(text) {
    return text
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      // Badges
      .replace(/\[EASY\]/g, '<span class="badge badge-easy">easy</span>')
      .replace(/\[MEDIUM\]/g, '<span class="badge badge-medium">medium</span>')
      .replace(/\[HARD\]/g, '<span class="badge badge-hard">hard</span>')
      // Score lines
      .replace(/Score:\s*(\d+)\/(\d+)\s*—\s*PASS\s*✓/g, (_, got, total) => {
        const pct = Math.round((got / total) * 100);
        return `<div class="score-display">
          <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:4px">
            <span class="score-num">${got}/${total}</span>
            <span class="badge badge-pass">PASS ✓</span>
          </div>
          <div class="score-bar-wrap"><div class="score-bar-fill" style="width:${pct}%;background:var(--green)"></div></div>
          <div style="font-size:12px;color:var(--text3)">${pct}% correct</div>
        </div>`;
      })
      .replace(/Score:\s*(\d+)\/(\d+)\s*—\s*NEEDS WORK\s*✗/g, (_, got, total) => {
        const pct = Math.round((got / total) * 100);
        return `<div class="score-display">
          <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:4px">
            <span class="score-num">${got}/${total}</span>
            <span class="badge badge-fail">NEEDS WORK ✗</span>
          </div>
          <div class="score-bar-wrap"><div class="score-bar-fill" style="width:${pct}%;background:var(--red)"></div></div>
          <div style="font-size:12px;color:var(--text3)">${pct}% correct</div>
        </div>`;
      })
      // Roadmap skill card
      .replace(/📚 Next Skill: (.+)/g, '<div class="road-skill-card"><div class="road-skill-name">📚 Next Skill: $1</div>')
      .replace(/⏳ Time needed: (.+)/g, '<div class="road-skill-meta">⏳ Time needed: $1</div>')
      .replace(/🎯 Why: (.+)/g, '<div class="road-skill-meta">🎯 $1</div>')
      .replace(/📖 Free Resource: (https?:\/\/[^\s<]+)/g, '<a class="road-skill-source" href="$1" target="_blank" rel="noopener">📖 $1</a>')
      .replace(/💡 Backup Resource: (https?:\/\/[^\s<]+)/g, '<a class="road-skill-source" href="$1" target="_blank" rel="noopener">💡 $1</a>')
      .replace(/📖 Resource: (https?:\/\/[^\s<]+)/g, '<a class="road-skill-source" href="$1" target="_blank" rel="noopener">📖 $1</a>')
      .replace(/💡 Backup: (https?:\/\/[^\s<]+)/g, '<a class="road-skill-source" href="$1" target="_blank" rel="noopener">💡 $1</a>')
      // Close road skill card on separator
      .replace(/---\s*$/gm, '</div><hr style="border:none;border-top:1px solid var(--border);margin:10px 0">')
      .replace(/^---/gm, '<hr style="border:none;border-top:1px solid var(--border);margin:10px 0">')
      // Inline formatting
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      // Correct / Incorrect marks
      .replace(/✅ Correct!/g, '<span class="correct-mark">✅ Correct!</span>')
      .replace(/❌ Incorrect\./g, '<span class="wrong-mark">❌ Incorrect.</span>')
      // Question number
      .replace(/(Question \d+\/\d+)/g, '<div class="q-number">$1</div>')
      // Line breaks
      .replace(/\n/g, '<br>');
  },

  escape(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>');
  },

  scroll() {
    const area = document.getElementById('chatArea');
    setTimeout(() => { area.scrollTop = area.scrollHeight; }, 50);
  },

  setInputEnabled(enabled) {
    document.getElementById('userInput').disabled = !enabled;
    document.getElementById('sendBtn').disabled = !enabled;
    if (enabled) document.getElementById('userInput').focus();
  },
};
