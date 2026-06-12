// ── App State ──
const State = {
  messages: [],          // full conversation history
  isLoading: false,

  // User profile
  profile: {
    role: null,
    lpa: null,
    skills: [],
  },

  // Skill tracker
  skills: [],            // [{name, status: 'active'|'pass'|'fail'|'learning', score, total}]
  currentSkill: null,
  phase: 'onboarding',   // onboarding | quiz | result | roadmap | complete

  // Quiz state
  quiz: {
    questionIndex: 0,
    total: 0,
    correct: 0,
  },

  // ── Mutators ──
  addMessage(role, content) {
    this.messages.push({ role, content });
  },

  setSkillStatus(name, status, score = null, total = null) {
    const existing = this.skills.find(s => s.name === name);
    if (existing) {
      existing.status = status;
      if (score !== null) existing.score = score;
      if (total !== null) existing.total = total;
    } else {
      this.skills.push({ name, status, score, total });
    }
    Sidebar.render();
  },

  setProfile(role, lpa, skills) {
    this.profile.role = role;
    this.profile.lpa = lpa;
    this.profile.skills = skills;
    Sidebar.renderJourney();
  },

  reset() {
    this.messages = [];
    this.isLoading = false;
    this.profile = { role: null, lpa: null, skills: [] };
    this.skills = [];
    this.currentSkill = null;
    this.phase = 'onboarding';
    this.quiz = { questionIndex: 0, total: 0, correct: 0 };
  }
};
