/* ═══════════════════════════════════════════════════
   AI TOOL MATRIX — app.js
   Renders table from tools.js + glossary.js data
   ═══════════════════════════════════════════════════ */

// ── FILTER STATE ──────────────────────────────────
const state = { phase: 'all', aitype: 'all', cost: 'all', level: 'all' };

const DD_LABELS = {
  phase:  { all:'📐 Arch. Phase', 'pre-design':'🏁 Pre-Design/SD', dd:'📐 Design Dev', cd:'📋 CD / CA', post:'🔄 Post-Construction' },
  aitype: { all:'🧠 AI Type', ml:'🧠 Machine Learning', generative:'✨ Generative AI' },
  cost:   { all:'💰 Cost', free:'🟢 Free', freemium:'🟡 Freemium', paid:'🔴 Paid' },
  level:  { all:'🎓 Expertise', beginner:'🌱 Beginner', intermediate:'⚙️ Intermediate', advanced:'🚀 Advanced' }
};

// Map tool group -> filter phase value (for group visibility logic)
const GROUP_PHASES = {
  analysis:     ['pre-design','dd'],
  carbon:       ['dd','post'],
  optimization: ['dd'],
  generative:   ['pre-design','cd']
};

// ── LIGHTBOX ──────────────────────────────────────
function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// ── RENDER MATRIX ─────────────────────────────────
function renderMatrix() {
  const tbody = document.getElementById('matrix-body');
  tbody.innerHTML = '';

  const groupOrder = ['analysis','carbon','optimization','generative'];

  groupOrder.forEach(groupKey => {
    const groupTools = TOOLS.filter(t => t.group === groupKey);
    if (!groupTools.length) return;

    const g = GROUPS[groupKey];

    // Group header row
    const groupRow = document.createElement('tr');
    groupRow.className = 'group-row';
    groupRow.dataset.group = groupKey;
    groupRow.innerHTML = `<td colspan="10">${g.icon} ${g.label}</td>`;
    tbody.appendChild(groupRow);

    // Tool rows
    groupTools.forEach(tool => {
      const tr = document.createElement('tr');
      tr.dataset.id      = tool.id;
      tr.dataset.phase   = phaseKey(tool.projectPhase);
      tr.dataset.aitype  = tool.aiBehavior === 'generative' ? 'generative' : 'ml';
      tr.dataset.cost    = tool.costTier;
      tr.dataset.level   = tool.expertise;
      tr.dataset.name    = tool.name.toLowerCase();
      tr.dataset.group   = groupKey;

      const behaviorClass = {
        predictive: 'tag-pred',
        generative: 'tag-gen',
        reasoning:  'tag-reas',
        multi:      'tag-multi'
      }[tool.aiBehavior] || 'tag-multi';

      const costClass = { free:'tag-free', freemium:'tag-fre', paid:'tag-paid' }[tool.costTier] || 'tag-paid';

      const privHtml = buildPrivacy(tool.privacy);
      const screenshotHtml = tool.screenshot
        ? `<img src="screenshots/${tool.screenshot}" alt="${tool.name} screenshot" class="tool-screenshot" loading="lazy" onclick="openLightbox('screenshots/${tool.screenshot}','${tool.name}')" title="Click to enlarge">`
        : `<div class="screenshot-ph">🖼️ ${tool.id}.png</div>`;

      // add emoji hints to integration string
      const integDisplay = tool.integration
        .replace(/Rhino/g, '🦏 Rhino')
        .replace(/Revit/g, '🏗️ Revit')
        .replace(/Grasshopper/g, '🦗 Grasshopper')
        .replace(/SketchUp/g, '📐 SketchUp')
        .replace(/Web/g, '🌐 Web')
        .replace(/ArchiCAD/g, '🏛️ ArchiCAD')
        .replace(/IFC/g, '🔌 IFC')
        .replace(/BIM/g, '🏢 BIM')
        .replace(/Fusion 360/g, '⚙️ Fusion 360')
        .replace(/Standalone/g, '🖥️ Standalone');

      const benefitClassMap = {
        'efficiency':    'benefit-efficiency',
        'analysis':      'benefit-analysis',
        'sustainability':'benefit-sustainability',
        'creativity':    'benefit-creativity',
        'optimization':  'benefit-optimization',
        'documentation': 'benefit-documentation',
        'visualization': 'benefit-visualization',
        'circularity':   'benefit-circularity',
        'decision':      'benefit-decision',
      };
      const benefitsHtml = (tool.benefits || []).map(b => {
        const key = Object.keys(benefitClassMap).find(k => b.toLowerCase().includes(k));
        const cls = key ? benefitClassMap[key] : 'benefit-default';
        return `<span class="benefit-tag ${cls}">${b}</span>`;
      }).join('');

      const assistHtml = buildAssistant(tool.aiAssistant);

      tr.innerHTML = `
        <td>
          <span class="tool-name"><a href="${tool.url}" target="_blank" rel="noopener">${tool.name} ↗</a></span>
          ${screenshotHtml}
        </td>
        <td>${tool.aiTech}<br><span class="tag ${behaviorClass}">${tool.aiBehaviorLabel}</span></td>
        <td>${tool.projectPhase}</td>
        <td><span class="tag tag-lv">${tool.expertiseLabel}</span></td>
        <td><span class="tag ${costClass}">${tool.costLabel}</span></td>
        <td class="integration-cell">${integDisplay}</td>
        <td class="benefit-cell">${benefitsHtml}</td>
        <td class="assist-cell">${assistHtml}</td>
        <td class="privacy-cell">${privHtml}</td>
        <td>
          <div class="uc-body">${tool.useCase.body}</div>
          <div class="uc-edit">✏️ Your notes</div>
          <textarea class="uc-text-field" placeholder="${tool.useCase.notesPlaceholder}" aria-label="Your notes for ${tool.name}"></textarea>
          <input class="uc-link-field" type="url" placeholder="https://additional-link.com" aria-label="Additional link for ${tool.name}">
        </td>`;

      tbody.appendChild(tr);
    });
  });

  // wrap jargon after rendering
  wrapJargon(tbody);
  applyFilters();
}

function buildAssistant(a) {
  if (a.has) {
    const link = a.url
      ? `<div class="assist-link"><a href="${a.url}" target="_blank" rel="noopener">🔗 Learn more ↗</a></div>`
      : '';
    return `
      <div class="assist-yes">
        <div class="assist-badge">✅ Yes</div>
        <div class="assist-name">💬 ${a.name}</div>
        <div class="assist-desc">${a.description}</div>
        ${link}
      </div>`;
  } else {
    return `
      <div class="assist-no">
        <div class="assist-badge">❌ No</div>
        <div class="assist-desc">${a.description}</div>
      </div>`;
  }
}

function buildPrivacy(p) {
  // ── Compact status badge ──
  const statusIcon  = { ok:'✅', warn:'⚠️', check:'🔍' }[p.status] || '✅';
  const statusLabel = { ok:'Verified', warn:'Unverified', check:'Partial Info' }[p.status] || 'Verified';
  const statusCls   = { ok:'priv-status-ok', warn:'priv-status-warn', check:'priv-status-check' }[p.status] || 'priv-status-ok';

  // ── Training opt-out compact label ──
  const t = p.training;
  const trainCompact = {
    yes:     '🛑 No training (default)',
    no:      '⚡ Trains on your data',
    local:   '💻 Local only',
    unknown: '❓ Training unknown'
  }[t.optOut] || '❓ Unknown';
  const trainCls = { yes:'train-ok', no:'train-warn', local:'train-local', unknown:'train-unknown' }[t.optOut] || 'train-unknown';

  // ── Policy link for popup ──
  const policyLink = p.policyUrl
    ? `<a href="${p.policyUrl}" target="_blank" rel="noopener" class="priv-popup-policy">📄 Privacy Policy ↗</a>`
    : '<span style="color:var(--muted2)">No public policy found</span>';

  const verifyLink = t.verifyUrl
    ? `<a href="${t.verifyUrl}" target="_blank" rel="noopener" class="priv-popup-policy">🔗 Verify ↗</a>`
    : '';

  // ── Bullets for popup ──
  const bulletHtml = (p.bullets || []).map(b => `<li>${b}</li>`).join('');

  // ── Setting path ──
  const settingHtml = t.settingPath
    ? `<div class="priv-popup-setting"><strong>⚙️ Training opt-out:</strong> ${t.settingPath}</div>`
    : '';

  return `
    <div class="priv-compact">
      <span class="priv-badge ${statusCls}">${statusIcon} ${statusLabel}</span>
      <span class="priv-train-compact ${trainCls}">${trainCompact}</span>
      <span class="priv-hint">hover for details ↑</span>
      <div class="priv-popup">
        <div class="priv-popup-head">${statusIcon} Data Privacy</div>
        <div class="priv-popup-section">
          <div class="priv-popup-label">🧠 AI Training</div>
          <div class="priv-popup-train ${trainCls}">${trainCompact}</div>
          <div class="priv-popup-desc">${t.description}</div>
          ${settingHtml}
          ${verifyLink}
        </div>
        <div class="priv-popup-section">
          <div class="priv-popup-label">🔐 Certifications &amp; Compliance</div>
          <ul class="priv-popup-bullets">${bulletHtml}</ul>
        </div>
        <div class="priv-popup-footer">${policyLink}</div>
      </div>
    </div>`;
}

// crude phase key from text
function phaseKey(phase) {
  const p = phase.toLowerCase();
  if (p.includes('post') || p.includes('retrofit') || p.includes('decommission')) return 'post';
  if (p.includes('construction admin') || p.includes('cd') || p.includes('construction doc')) return 'cd';
  if (p.includes('dd') || p.includes('design development')) return 'dd';
  return 'pre-design';
}

// ── FILTERS ───────────────────────────────────────
function applyFilters() {
  const search = (document.getElementById('search-input')?.value || '').toLowerCase();
  const rows = document.querySelectorAll('#matrix-body tr:not(.group-row)');
  let visible = 0;

  rows.forEach(r => {
    const ok =
      (state.phase  === 'all' || r.dataset.phase  === state.phase)  &&
      (state.aitype === 'all' || r.dataset.aitype === state.aitype) &&
      (state.cost   === 'all' || r.dataset.cost   === state.cost)   &&
      (state.level  === 'all' || r.dataset.level  === state.level)  &&
      (!search || (r.dataset.name || '').includes(search) || r.textContent.toLowerCase().includes(search));

    r.classList.toggle('hidden', !ok);
    if (ok) visible++;
  });

  // hide group headers if all their rows are hidden
  document.querySelectorAll('#matrix-body tr.group-row').forEach(gr => {
    let s = gr.nextElementSibling, any = false;
    while (s && !s.classList.contains('group-row')) {
      if (!s.classList.contains('hidden')) any = true;
      s = s.nextElementSibling;
    }
    gr.classList.toggle('hidden', !any);
  });

  document.getElementById('result-count').textContent = visible;
  document.getElementById('empty-state').classList.toggle('show', visible === 0);

  // active tag pills
  const tagEl = document.getElementById('active-tags');
  tagEl.innerHTML = '';
  Object.entries(state).forEach(([k,v]) => {
    if (v !== 'all') {
      const t = document.createElement('span');
      t.className = 'active-tag';
      t.textContent = DD_LABELS[k][v];
      tagEl.appendChild(t);
    }
  });
}

// ── DROPDOWN FILTER UI ────────────────────────────
function toggleDD(id) {
  ['phase','aitype','cost','level'].forEach(k => {
    if (k !== id) {
      document.getElementById(`dd-${k}-menu`).classList.remove('open');
      document.getElementById(`dd-${k}-btn`).classList.remove('open');
    }
  });
  document.getElementById(`dd-${id}-menu`).classList.toggle('open');
  document.getElementById(`dd-${id}-btn`).classList.toggle('open');
}

function selectFilter(group, val, el) {
  state[group] = val;
  document.querySelectorAll(`#dd-${group}-menu .dd-option`).forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  const btn = document.getElementById(`dd-${group}-btn`);
  btn.querySelector('span:first-child').textContent = DD_LABELS[group][val];
  btn.classList.toggle('active-filter', val !== 'all');
  btn.classList.remove('open');
  document.getElementById(`dd-${group}-menu`).classList.remove('open');
  applyFilters();
}

function resetFilters() {
  Object.keys(state).forEach(k => {
    state[k] = 'all';
    document.querySelectorAll(`#dd-${k}-menu .dd-option`).forEach(o => o.classList.remove('selected'));
    document.querySelector(`#dd-${k}-menu .dd-option:first-child`).classList.add('selected');
    document.getElementById(`dd-${k}-btn`).querySelector('span:first-child').textContent = DD_LABELS[k]['all'];
    document.getElementById(`dd-${k}-btn`).classList.remove('active-filter');
  });
  document.getElementById('search-input').value = '';
  applyFilters();
}

// close dropdowns on outside click
document.addEventListener('click', e => {
  if (!e.target.closest('.dd-wrap'))
    ['phase','aitype','cost','level'].forEach(k => {
      document.getElementById(`dd-${k}-menu`)?.classList.remove('open');
      document.getElementById(`dd-${k}-btn`)?.classList.remove('open');
    });
});

// ── TABLE SORT ────────────────────────────────────
let sortCol = -1, sortDir = 1;

function sortTable(col) {
  const tbody = document.getElementById('matrix-body');
  const ths   = document.querySelectorAll('.matrix-table thead th');
  const allRows = Array.from(tbody.querySelectorAll('tr'));

  // collect groups preserving order
  const groups = [];
  let cg = null;
  allRows.forEach(r => {
    if (r.classList.contains('group-row')) { cg = { h: r, rows: [] }; groups.push(cg); }
    else if (cg) cg.rows.push(r);
  });

  if (sortCol === col) sortDir *= -1; else { sortDir = 1; sortCol = col; }
  ths.forEach((th, i) => { th.classList.remove('sort-asc','sort-desc'); if (i===col) th.classList.add(sortDir===1?'sort-asc':'sort-desc'); });

  groups.forEach(g => {
    g.rows.sort((a, b) => {
      const aT = a.cells[col]?.textContent.trim().toLowerCase() || '';
      const bT = b.cells[col]?.textContent.trim().toLowerCase() || '';
      return aT.localeCompare(bT) * sortDir;
    });
    tbody.appendChild(g.h);
    g.rows.forEach(r => tbody.appendChild(r));
  });
}
// ── GLOSSARY PANEL ────────────────────────────────
function buildGlossary() {
  const grid = document.getElementById('glossary-grid');
  const entries = Object.values(GLOSSARY);
  document.getElementById('gloss-count').textContent = `${entries.length} terms`;

  entries.forEach(d => {
    const c = document.createElement('div'); c.className = 'gloss-card';
    c.innerHTML = `
      <div class="gloss-icon">${d.icon}</div>
      <div>
        <div class="gloss-term">${d.term}</div>
        <div class="gloss-cat">${d.category}</div>
        <div class="gloss-def">${d.def}</div>
        <div class="gloss-src">📚 <a href="${d.sourceUrl}" target="_blank" rel="noopener">${d.source} ↗</a></div>
      </div>`;
    grid.appendChild(c);
  });
}

function toggleGlossary() {
  const grid = document.getElementById('glossary-grid');
  const icon = document.getElementById('gloss-toggle');
  const col = grid.classList.toggle('collapsed');
  icon.style.transform = col ? '' : 'rotate(180deg)';
}

// ── TOOLTIP ENGINE ────────────────────────────────
const tooltip = document.getElementById('tooltip');
let hideTimer;

function showTT(el, key) {
  const d = GLOSSARY[key]; if (!d) return;
  clearTimeout(hideTimer);
  document.getElementById('tt-icon').textContent = d.icon;
  document.getElementById('tt-term').textContent = d.term;
  document.getElementById('tt-cat').textContent  = d.category;
  document.getElementById('tt-def').textContent  = d.def;
  document.getElementById('tt-src').innerHTML    = `📚 <a href="${d.sourceUrl}" target="_blank" rel="noopener">${d.source} ↗</a>`;
  tooltip.classList.add('visible');
  posTT(el);
}
function hideTT()   { hideTimer = setTimeout(() => tooltip.classList.remove('visible'), 100); }
function posTT(el)  {
  const r = el.getBoundingClientRect(), tw = 286;
  let left = r.left, top = r.top - (tooltip.offsetHeight || 180) - 8;
  if (left + tw > window.innerWidth - 12) left = window.innerWidth - tw - 12;
  if (left < 8) left = 8;
  if (top < 8)  top  = r.bottom + 8;
  tooltip.style.left = left + 'px';
  tooltip.style.top  = top  + 'px';
}

document.addEventListener('mouseover', e => { const el = e.target.closest('.gloss'); if (el) showTT(el, el.dataset.key); });
document.addEventListener('mouseout',  e => { if (e.target.closest('.gloss')) hideTT(); });
document.addEventListener('mousemove', e => { if (tooltip.classList.contains('visible')) { const el = e.target.closest('.gloss'); if (el) posTT(el); }});

// ── JARGON WRAP ───────────────────────────────────
function wrapJargon(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      // skip: inside gloss tags, scripts, styles, links, phase cells (td:nth-child(3)), uc-body
      if (n.parentElement.closest('.gloss,script,style,a,.tt-src,.gloss-src,.uc-body')) return NodeFilter.FILTER_REJECT;
      // skip the project phase cell (3rd td in data rows)
      const td = n.parentElement.closest('td');
      if (td) {
        const idx = Array.from(td.parentElement.children).indexOf(td);
        if (idx === 2) return NodeFilter.FILTER_REJECT; // project phase column
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(tn => {
    let h = tn.textContent, changed = false;
    JARGON_PATTERNS.forEach(([pat, key]) => {
      const n = h.replace(pat, m => { changed = true; return `<abbr class="gloss" data-key="${key}">${m}</abbr>`; });
      if (n !== h) h = n;
    });
    if (changed) { const s = document.createElement('span'); s.innerHTML = h; tn.parentNode.replaceChild(s, tn); }
  });
}

// ── SEARCH ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderMatrix();
  buildGlossary();
  document.getElementById('glossary-grid').classList.add('collapsed');
  document.getElementById('search-input').addEventListener('input', applyFilters);
  document.getElementById('result-count').textContent = TOOLS.length;
});
