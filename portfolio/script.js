const STORAGE_KEY = 'portfolio_20s_build_data_v3_assets';
let portfolioData = null;
let activeCategory = 'ALL';
let searchQuery = '';

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      portfolioData = JSON.parse(saved);
    }
  } catch (e) {}

  if (!portfolioData) {
    try {
      const res = await fetch('./projects.json?t=' + Date.now());
      if (res.ok) {
        portfolioData = await res.json();
      }
    } catch (e) {
      // file:// 로컬 실행에서는 fetch가 차단되므로 window.PORTFOLIO_SEED 사용
    }
  }

  if (!portfolioData && window.PORTFOLIO_SEED) {
    portfolioData = JSON.parse(JSON.stringify(window.PORTFOLIO_SEED));
  }
  if (portfolioData && window.PORTFOLIO_SEED?.architecture && !portfolioData.architecture?.glossary?.some(g => (g.term || '').includes('Agent Skills'))) {
    portfolioData.architecture = window.PORTFOLIO_SEED.architecture;
    if (portfolioData.owner && window.PORTFOLIO_SEED.owner?.skills) {
      portfolioData.owner.skills = window.PORTFOLIO_SEED.owner.skills;
    }
  }
  if (portfolioData && window.PORTFOLIO_SEED?.credentials && !portfolioData.credentials) {
    portfolioData.credentials = window.PORTFOLIO_SEED.credentials;
  }

  renderAll();
}

function renderAll() {
  if (!portfolioData) return;
  renderSkills(portfolioData.owner?.skills || []);
  renderProjects(portfolioData.projects || []);
  renderServices(portfolioData.services || []);
  renderArchitecture(portfolioData.architecture || window.PORTFOLIO_SEED?.architecture);
  renderCredentials(portfolioData.credentials || window.PORTFOLIO_SEED?.credentials);
  renderToolsPreview();
  renderAdminList(portfolioData.projects || []);
  document.getElementById('stat-projects').textContent = (portfolioData.projects || []).length;
  const updated = portfolioData.last_updated || '2026-11-28';
  document.getElementById('last-updated-note').textContent =
    `최근 업데이트: ${updated} · GitHub & 오라클 서버 하네스 자동 연동`;
}

function renderSkills(skills) {
  const bar = document.getElementById('skills-bar');
  bar.innerHTML = skills.map(s => `<span class="skill-tag">${escapeHtml(s)}</span>`).join('');
}

const TOOLS_PREVIEW=[
  {name:'📊 CSV 통합·중복 미리보기',desc:'CSV 2개 로컬 통합 · 중복 행 하이라이트',tag:'업무',url:'./tools/csv-merge-preview/'},
  {name:'🖱️ 오토클리커',desc:'CPS 측정 · 챌린지 모드',tag:'테스트',url:'./tools/clicker.html'},
  {name:'⌨️ 타이핑 속도',desc:'WPM · 정확도 실시간 측정',tag:'테스트',url:'./tools/typer.html'},
  {name:'🔑 비밀번호 생성기',desc:'강도 측정 · 10개 일괄 생성',tag:'보안',url:'./tools/password.html'},
  {name:'⏱️ 뽀모도로 타이머',desc:'집중-휴식 사이클 · 알림음',tag:'편의',url:'./tools/timer.html'},
  {name:'📐 단위 변환기',desc:'길이·무게·온도·데이터·속도',tag:'편의',url:'./tools/converter.html'},
  {name:'🔧 JSON 포맷터',desc:'포맷·압축·키정렬·문법강조',tag:'개발',url:'./tools/json.html'},
  {name:'🎨 컬러 피커',desc:'HEX/RGB/HSL · 그라디언트',tag:'개발',url:'./tools/color.html'},
  {name:'⚡ 반응속도 테스트',desc:'ms 단위 측정 · 5회 평균',tag:'테스트',url:'./tools/reaction.html'},
  {name:'📱 QR코드 생성기',desc:'URL→QR · PNG 다운로드',tag:'편의',url:'./tools/qr.html'},
  {name:'🔐 해시 생성기',desc:'SHA-256/1/512 · 브라우저 처리',tag:'보안',url:'./tools/hash.html'},
  {name:'🧮 공학용 계산기',desc:'삼각함수·로그·히스토리',tag:'편의',url:'./tools/calc.html'},
  {name:'🔍 텍스트 돋보기',desc:'글자크기·폰트·전체화면',tag:'편의',url:'./tools/magnifier.html'},
  {name:'📦 Base64',desc:'텍스트↔Base64 · 파일 인코딩',tag:'개발',url:'./tools/base64.html'},
];

function renderToolsPreview(){
  const grid=document.getElementById('tool-preview-grid');
  if(!grid)return;
  grid.innerHTML=TOOLS_PREVIEW.map(t=>`
    <a class="tool-preview-card" href="${t.url}" target="_blank" rel="noopener">
      <div class="tp-top">
        <span class="tp-emoji">${t.name.split(' ')[0]}</span>
        <span class="tp-tag">${t.tag}</span>
      </div>
      <div class="tp-name">${t.name.slice(t.name.indexOf(' ')+1)}</div>
      <div class="tp-desc">${t.desc}</div>
      <div class="tp-cta">열기 →</div>
    </a>
  `).join('');
}

let _shotModal = null;

function _ensureShotModal() {
  if (_shotModal) return _shotModal;
  _shotModal = document.getElementById('shot-modal');
  if (!_shotModal) return null;
  _shotModal.addEventListener('click', (e) => {
    if (e.target === _shotModal) closeShotModal();
  });
  document.getElementById('shot-modal-close').addEventListener('click', closeShotModal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeShotModal(); });
  return _shotModal;
}

function isRealImageUrl(u) {
  if (!u || typeof u !== 'string') return false;
  const trimmed = u.trim();
  if (/placeholder/i.test(trimmed)) return false;
  const allowedPrefix = /^(https?:\/\/|\.\/|screenshots\/|demos\/)/i.test(trimmed);
  const imageExt = /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(trimmed);
  return allowedPrefix && imageExt;
}

function getRealShots(project) {
  return (project?.screenshots || []).filter(s => s && isRealImageUrl(s.url));
}

function openShotModal(project) {
  const m = _ensureShotModal();
  if (!m) return;
  const shots = getRealShots(project);
  if (!shots.length) return;
  document.getElementById('shot-modal-title').textContent = project.title;
  const grid = document.getElementById('shot-grid');
  grid.innerHTML = shots.map(s => `
    <div class="shot-card">
      <a class="shot-visual" href="${escapeHtml(s.url)}" target="_blank" rel="noopener" title="원본 크기로 보기">
        <img src="${escapeHtml(s.url)}" alt="${escapeHtml(s.label || project.title)}" loading="lazy">
      </a>
      <div class="shot-info">
        <div class="shot-label">${escapeHtml(s.label || '작업 스크린샷')}</div>
        ${s.desc ? `<div class="shot-desc">${escapeHtml(s.desc)}</div>` : ''}
      </div>
    </div>
  `).join('');
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
}

function closeShotModal() {
  const m = document.getElementById('shot-modal');
  if (m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); }
}

function renderProjects(projects) {
  const grid = document.getElementById('project-grid');
  const q = searchQuery.trim().toLowerCase();
  const filtered = projects.filter(p => {
    const catOk = activeCategory === 'ALL' || p.category === activeCategory;
    if (!catOk) return false;
    if (!q) return true;
    const blob = [p.title, p.description, p.category, ...(p.tech || []), ...(p.highlights || [])]
      .join(' ')
      .toLowerCase();
    return blob.includes(q);
  });

  if (!filtered.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--text2);padding:40px;">조건에 맞는 프로젝트가 없습니다.</div>';
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const safeUrl = (u) => (u && /^(https?:\/\/|\.\/)/i.test(u.trim())) ? u.trim() : '';
    const demo = safeUrl(p.demo_url);
    const repo = safeUrl(p.repo_url);
    const realShots = getRealShots(p);
    return `
      <div class="project-card" data-pid="${p.id}">
        <div class="project-top">
          <span class="project-category">${escapeHtml(p.category)}</span>
          <span class="project-status status-${escapeHtml(p.status)}">${escapeHtml(p.status)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(p.title)}</h3>
        ${p.metric ? `<div class="project-metric">📈 ${escapeHtml(p.metric)}</div>` : ''}
        <p class="project-desc">${escapeHtml(p.description)}</p>
        <ul class="project-highlights">
          ${(p.highlights || []).map(h => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
        <div class="project-tech">
          ${(p.tech || []).map(t => `<span class="tech-badge">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-links">
          ${demo ? `<a class="project-link" href="${escapeHtml(demo)}" target="_blank" rel="noopener">실제 보기 ↗</a>` : ''}
          ${repo ? `<a class="project-link" href="${escapeHtml(repo)}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
          ${realShots.length > 0 ? `<button type="button" class="project-link btn-shot" data-pid="${p.id}">📸 작업 미리보기 (${realShots.length})</button>` : ''}
        </div>
        <div class="project-meta">
          <span>제작: ${escapeHtml(p.created_by || '본인')}</span>
          <span>${escapeHtml(p.date || '')}</span>
        </div>
      </div>
    `;
  }).join('');

  // 미리보기 버튼 이벤트
  grid.querySelectorAll('.btn-shot').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const pid = Number(btn.dataset.pid);
      const proj = (portfolioData?.projects || []).find(x => Number(x.id) === pid);
      if (proj) openShotModal(proj);
    });
  });
}

function renderServices(services) {
  const grid = document.getElementById('service-grid');
  grid.innerHTML = services.map(s => `
    <div class="service-card">
      <h3 class="service-title">${escapeHtml(s.title)}</h3>
      <p class="service-desc">${escapeHtml(s.description)}</p>
      <div class="service-tags">
        ${(s.tags || []).map(t => `<span class="service-tag">${escapeHtml(t)}</span>`).join('')}
      </div>
      <div class="service-price">💬 ${escapeHtml(s.price)}</div>
    </div>
  `).join('');
}

function renderArchitecture(arch) {
  const flowEl = document.getElementById('arch-flow');
  const grid = document.getElementById('arch-grid');
  const groupsEl = document.getElementById('arch-skill-groups');
  if (!grid || !arch) return;
  if (arch.title) document.getElementById('arch-title').textContent = arch.title;
  if (arch.subtitle) document.getElementById('arch-sub').textContent = arch.subtitle;

  if (flowEl && Array.isArray(arch.flow)) {
    flowEl.innerHTML = arch.flow.map(step => `
      <div class="arch-flow-step">
        <div class="arch-flow-top">
          <span class="arch-flow-badge">${escapeHtml(step.badge || '')}</span>
          <span class="arch-flow-metaphor">${escapeHtml(step.metaphor || '')}</span>
        </div>
        <div class="arch-flow-title">${escapeHtml(step.title || '')}</div>
        <p class="arch-flow-desc">${escapeHtml(step.desc || '')}</p>
      </div>
    `).join('');
  }

  grid.innerHTML = (arch.pillars || []).map(p => `
    <div class="arch-card">
      <div class="arch-card-head">
        <span class="arch-icon">${escapeHtml(p.icon || '⚙️')}</span>
        <h3>${escapeHtml(p.title)}</h3>
        ${p.role ? `<span class="arch-role">${escapeHtml(p.role)}</span>` : ''}
      </div>
      <p class="arch-plain">${escapeHtml(p.plain)}</p>
      <div class="arch-specs">
        ${(p.specs || []).map(sp => `<span class="arch-spec">${escapeHtml(sp)}</span>`).join('')}
      </div>
    </div>
  `).join('');

  if (groupsEl && arch.skill_groups) {
    groupsEl.innerHTML = arch.skill_groups.map(g => `
      <div>
        <div class="arch-group-title">${escapeHtml(g.name)}</div>
        <div class="arch-group-items">
          ${(g.items || []).map(it => `<span>${escapeHtml(it)}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  const glossaryEl = document.getElementById('arch-glossary-grid');
  if (glossaryEl && Array.isArray(arch.glossary)) {
    glossaryEl.innerHTML = arch.glossary.map(item => `
      <div class="glossary-item">
        <div class="glossary-head">
          <span class="glossary-term">${escapeHtml(item.term || '')}</span>
          <span class="glossary-analogy">${escapeHtml(item.analogy || '')}</span>
        </div>
        <p class="glossary-desc">${escapeHtml(item.desc || '')}</p>
      </div>
    `).join('');
  }
}

function renderCredentials(cred) {
  const bannerEl = document.getElementById('builder-banner');
  const gridEl = document.getElementById('cred-grid');
  if (!cred) return;

  if (bannerEl && cred.profile) {
    const p = cred.profile;
    bannerEl.innerHTML = `
      <div class="builder-main">
        <div class="builder-eyebrow">${escapeHtml(p.eyebrow || '🎂 20세 AI 빌더 · 20s-build')}</div>
        <div class="builder-name">${escapeHtml(p.title || '')}</div>
        <p class="builder-bio">${escapeHtml(p.bio || '')}</p>
      </div>
      <div class="builder-chips">
        ${(p.chips || []).map(c => `<span class="builder-chip">${escapeHtml(c)}</span>`).join('')}
      </div>
    `;
  }

  if (gridEl && Array.isArray(cred.items)) {
    gridEl.innerHTML = cred.items.map(item => {
      const isAward = item.kind === 'award';
      return `
        <div class="cred-card">
          <div class="cred-top">
            <span class="cred-type ${isAward ? 'cred-type-award' : 'cred-type-cert'}">
              ${isAward ? '🏆 수상 경력' : '📜 공식 교육 이수'}
            </span>
            <span class="cred-date">${escapeHtml(item.date || '')}</span>
          </div>
          <h3 class="cred-title">${escapeHtml(item.title || '')}</h3>
          <div class="cred-issuer">${escapeHtml(item.issuer || '')}</div>
          <p class="cred-desc">${escapeHtml(item.desc || '')}</p>
          <div class="cred-tags">
            ${(item.tags || []).map(t => `<span class="cred-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');
  }
}

function renderAdminList(projects) {
  const list = document.getElementById('admin-project-list');
  document.getElementById('admin-count').textContent = projects.length;
  list.innerHTML = projects.map(p => `
    <li>
      <span>[${escapeHtml(p.category)}] ${escapeHtml(p.title)}</span>
      <button type="button" class="btn-del-item" data-id="${p.id}">삭제</button>
    </li>
  `).join('');
  list.querySelectorAll('.btn-del-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      portfolioData.projects = portfolioData.projects.filter(x => Number(x.id) !== id);
      portfolioData.last_updated = new Date().toISOString().slice(0, 10);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
      renderAll();
      showToast('프로젝트가 삭제되었습니다.');
    });
  });
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'application/json;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

async function pushToGitHub() {
  const token = document.getElementById('gh-pat-input').value.trim();
  const statusEl = document.getElementById('admin-status-msg');
  if (!token) {
    statusEl.textContent = 'GitHub 토큰(ghp_...)을 먼저 입력하세요.';
    return;
  }
  statusEl.textContent = 'GitHub Pages에 업로드 중...';
  const files = [
    { path: 'portfolio/projects.json', content: JSON.stringify(portfolioData, null, 2) + '\n' },
    { path: 'portfolio/data.js', content: 'window.PORTFOLIO_SEED = ' + JSON.stringify(portfolioData, null, 2) + ';\n' },
  ];
  try {
    for (const f of files) {
      const apiUrl = `https://api.github.com/repos/dohyeon22/dohyeon22.github.io/contents/${f.path}`;
      let sha = undefined;
      const getRes = await fetch(apiUrl, { headers: { Authorization: `token ${token}` } });
      if (getRes.ok) {
        const meta = await getRes.json();
        sha = meta.sha;
      }
      const b64 = btoa(unescape(encodeURIComponent(f.content)));
      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          Authorization: `token ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `chore(portfolio): update ${f.path} (${portfolioData.last_updated})`,
          content: b64,
          sha,
        }),
      });
      if (!putRes.ok) {
        const err = await putRes.text();
        throw new Error(`${f.path} 실패: ${putRes.status} ${err.slice(0, 100)}`);
      }
    }
    statusEl.textContent = '✅ GitHub Pages 배포 완료! 1~2분 뒤 반영됩니다.';
    showToast('GitHub Pages 배포 완료!');
  } catch (err) {
    statusEl.textContent = '❌ 실패: ' + err.message;
  }
}

document.querySelectorAll('.filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cat;
    renderProjects(portfolioData?.projects || []);
  });
});

document.getElementById('project-search').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProjects(portfolioData?.projects || []);
});

const modal = document.getElementById('admin-modal');
const openModal = () => { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); };
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
document.getElementById('open-admin-btn').addEventListener('click', openModal);
document.getElementById('hero-add-btn').addEventListener('click', openModal);
document.getElementById('close-admin-btn').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

document.getElementById('add-project-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const nextId = Math.max(0, ...(portfolioData.projects || []).map(x => Number(x.id) || 0)) + 1;
  const highlights = document.getElementById('f-highlights').value
    .split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
  const tech = document.getElementById('f-tech').value
    .split(',').map(s => s.trim()).filter(Boolean);
  const today = new Date().toISOString().slice(0, 10);

  portfolioData.projects.unshift({
    id: nextId,
    title: document.getElementById('f-title').value.trim(),
    category: document.getElementById('f-category').value,
    status: document.getElementById('f-status').value,
    description: document.getElementById('f-desc').value.trim(),
    highlights: highlights.length ? highlights : ['자동화 구현 완료'],
    tech: tech.length ? tech : ['Python', 'AI'],
    demo_url: document.getElementById('f-demo').value.trim(),
    repo_url: 'https://github.com/dohyeon22',
    metric: document.getElementById('f-metric').value.trim(),
    created_by: document.getElementById('f-creator').value.trim() || '본인',
    date: today.slice(0, 7),
  });
  portfolioData.last_updated = today;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
  e.target.reset();
  document.getElementById('f-creator').value = '본인 + AI';
  renderAll();
  showToast('새 프로젝트가 추가되었습니다!');
});

document.getElementById('export-json-btn').addEventListener('click', () => {
  downloadText('projects.json', JSON.stringify(portfolioData, null, 2) + '\n');
});

document.getElementById('export-datajs-btn').addEventListener('click', () => {
  downloadText('data.js', 'window.PORTFOLIO_SEED = ' + JSON.stringify(portfolioData, null, 2) + ';\n');
});

document.getElementById('copy-ai-prompt-btn').addEventListener('click', async () => {
  const prompt = `내 포트폴리오에 방금 만든 프로젝트를 등록해줘.\n\n[로컬 PC 등록]\npython C:\\Users\\dohye\\Projects\\portfolio\\portfolio_cli.py add --title "프로젝트명" --category "블로그자동화" --status "완성" --desc "설명" --tech "Python,API" --highlights "핵심성과1,핵심성과2" --creator "AI이름" --sync\n\n[오라클 서버 등록]\n/home/ubuntu/aihub/venv/bin/python3 /home/ubuntu/aihub/core/harness_ctl.py portfolio-add ...`;
  await navigator.clipboard.writeText(prompt);
  showToast('다른 AI용 자동등록 명령을 복사했습니다!');
});

document.getElementById('reset-local-btn').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  portfolioData = null;
  loadData();
  showToast('원본 데이터로 초기화했습니다.');
});

document.getElementById('push-github-btn').addEventListener('click', pushToGitHub);

document.getElementById('copy-email-btn').addEventListener('click', async () => {
  const email = document.getElementById('contact-email-txt').textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    showToast(`이메일 복사됨: ${email}`);
  } catch {
    showToast(email);
  }
});

window.addEventListener('scroll', () => {
  document.getElementById('nav').style.padding = window.scrollY > 50 ? '10px 0' : '15px 0';
});

loadData();
