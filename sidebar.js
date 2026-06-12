// ── Sidebar ──
const Sidebar = {
  render() {
    const list = document.getElementById('skillList');
    if (!State.skills.length) {
      list.innerHTML = '<div class="skill-empty">No skills tracked yet</div>';
      return;
    }

    list.innerHTML = State.skills.map(s => {
      const pct = s.score !== null && s.total ? Math.round((s.score / s.total) * 100) : 0;
      const icons = {
        pass: '✅',
        fail: '🔄',
        active: '📝',
        learning: '📖',
      };
      const labels = {
        pass: `Passed · ${s.score}/${s.total}`,
        fail: 'Needs more practice',
        active: 'Being assessed',
        learning: 'Currently studying',
      };
      return `
        <div class="skill-item ${s.status}">
          <div class="skill-item-name">${s.name}</div>
          <div class="skill-item-status">
            <span>${icons[s.status] || '⬜'}</span>
            <span>${labels[s.status] || s.status}</span>
          </div>
          ${s.score !== null ? `
            <div class="skill-score-bar">
              <div class="skill-score-fill" style="width: ${pct}%"></div>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  },

  renderJourney() {
    const el = document.getElementById('journeyInfo');
    const p = State.profile;
    if (!p.role) {
      el.innerHTML = '<div class="journey-empty">Start a conversation to see your progress</div>';
      return;
    }
    el.innerHTML = `
      <div class="journey-card">
        <div class="journey-role">${p.role}</div>
        <div class="journey-meta">Target: ${p.lpa || '—'}</div>
        ${p.skills.length ? `<div class="journey-meta">Skills: ${p.skills.join(', ')}</div>` : ''}
        <div class="journey-phase">${State.phase}</div>
      </div>
    `;
  },
};

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  sb.classList.toggle('open');
  sb.classList.toggle('hidden');
}
