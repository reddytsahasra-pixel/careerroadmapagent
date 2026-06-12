// ── Main App Controller ──
document.addEventListener('DOMContentLoaded', async () => {
  UI.init();
  UI.showWelcome();

  if (CONFIG.API_KEY === 'YOUR_GEMINI_API_KEY') {
    setTimeout(() => {
      UI.addAgentMsg(
        '⚠️ <strong>Setup required</strong><br><br>' +
        'Open <code>js/config.js</code> and replace <code>YOUR_GEMINI_API_KEY</code> with your free key.<br><br>' +
        'Get it free at <a href="https://aistudio.google.com/app/apikey" target="_blank" style="color:var(--accent-light)">aistudio.google.com/app/apikey</a> — no credit card needed!'
      );
    }, 300);
    UI.setInputEnabled(false);
    return;
  }

  UI.setInputEnabled(false);
  UI.showTyping();
  try {
    const reply = await API.init();
    UI.removeTyping();
    document.getElementById('chatInner').innerHTML = '';
    UI.addAgentMsg(reply);
    parseAgentReply(reply);
  } catch (e) {
    UI.removeTyping();
    document.getElementById('chatInner').innerHTML = '';
    UI.addAgentMsg('⚠️ Could not connect. Error: ' + e.message + '<br><br>Check your API key in <code>js/config.js</code> and refresh.');
    console.error(e);
  }
  UI.setInputEnabled(true);
});

async function handleSend() {
  if (State.isLoading) return;
  const input = document.getElementById('userInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  input.style.height = 'auto';
  UI.addUserMsg(text);
  await sendToAgent(text);
}

async function sendToAgent(text) {
  State.isLoading = true;
  UI.setInputEnabled(false);
  UI.showTyping();
  try {
    const reply = await API.send(text);
    UI.removeTyping();
    UI.addAgentMsg(reply);
    parseAgentReply(reply);
  } catch (e) {
    UI.removeTyping();
    UI.addAgentMsg('⚠️ Error: ' + e.message + '. Please try again.');
    console.error(e);
  }
  State.isLoading = false;
  UI.setInputEnabled(true);
}

function parseAgentReply(text) {
  const roleMatch = text.match(/([\w\s]+(?:Developer|Engineer|Analyst|Designer|Scientist|Manager|Architect))/i);
  if (roleMatch && !State.profile.role) {
    State.profile.role = roleMatch[1].trim();
    Sidebar.renderJourney();
  }
  const lpaMatch = text.match(/(\d+)\s*LPA/i);
  if (lpaMatch && !State.profile.lpa) {
    State.profile.lpa = lpaMatch[1] + ' LPA';
    Sidebar.renderJourney();
  }
  const quizMatch = text.match(/Question\s+(\d+)\/(\d+)/i);
  if (quizMatch) { State.phase = 'quiz'; Sidebar.renderJourney(); }

  const nextSkillMatch = text.match(/📚 Next Skill:\s*(.+)/);
  if (nextSkillMatch) {
    const skill = nextSkillMatch[1].trim();
    State.setSkillStatus(skill, 'learning');
    State.currentSkill = skill;
    State.phase = 'roadmap';
    Sidebar.renderJourney();
  }
  const passMatch = text.match(/Score:\s*(\d+)\/(\d+)\s*—\s*PASS/i);
  const failMatch = text.match(/Score:\s*(\d+)\/(\d+)\s*—\s*NEEDS WORK/i);
  if (passMatch && State.currentSkill) State.setSkillStatus(State.currentSkill, 'pass', parseInt(passMatch[1]), parseInt(passMatch[2]));
  if (failMatch && State.currentSkill) State.setSkillStatus(State.currentSkill, 'fail', parseInt(failMatch[1]), parseInt(failMatch[2]));
}

function quickStart(text) {
  document.getElementById('chatInner').innerHTML = '';
  document.getElementById('userInput').value = text;
  handleSend();
}

function resetChat() {
  State.reset();
  UI.showWelcome();
  Sidebar.renderJourney();
  Sidebar.render();
  if (CONFIG.API_KEY !== 'YOUR_GEMINI_API_KEY') {
    UI.setInputEnabled(false);
    UI.showTyping();
    API.init().then(reply => {
      UI.removeTyping();
      document.getElementById('chatInner').innerHTML = '';
      UI.addAgentMsg(reply);
      UI.setInputEnabled(true);
    }).catch(e => { UI.removeTyping(); UI.setInputEnabled(true); });
  }
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}
