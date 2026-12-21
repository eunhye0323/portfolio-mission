/**
 * projects.js — GitHub API 연동 + 언어별 필터
 *
 * [상태 흐름 2] 페이지 로드/재시도 click → status: loading → success | empty | error
 *               → render()가 Projects 섹션(스피너 / 카드 목록 / 빈 상태 / 에러+재시도)을 다시 그림
 * [상태 흐름 4] 필터 버튼 click → filter 상태 변경 → 카드 목록을 filter()로 다시 그림
 *
 * 상태별 UI를 일부러 확인하고 싶을 때(레이트 리밋 걱정 없이):
 *   ?demo=loading  로딩 상태 유지
 *   ?demo=error    에러 상태 (재시도 버튼 동작 확인)
 *   ?demo=empty    빈 상태
 */
(() => {
  const GITHUB_USER = 'eunhye0323';
  const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
  const PREVIEW_LIMIT = 6;
  const expandBtn = document.querySelector('#show-projects');
  const ALL = 'All';
  const NO_LANGUAGE = 'Other';

  const statusEl = document.querySelector('#projects-status');
  const gridEl = document.querySelector('#projects-grid');
  const filtersEl = document.querySelector('#project-filters');
  let demoMode = new URLSearchParams(window.location.search).get('demo');

  // ---------- 데이터 변환 ----------
  // GitHub 응답 객체에서 필요한 값만 구조분해 할당으로 꺼내 카드용 객체로 변환
  const toProject = ({
    name,
    description,
    html_url: url,
    homepage,
    language,
    stargazers_count: stars,
    forks_count: forks,
    updated_at: updatedAt,
    archived,
  }) => ({
    name,
    // 설명이 저장소 이름을 그대로 반복하는 경우는 "설명 없음"으로 취급
    description: description && description.trim() !== name ? description.trim() : '',
    url,
    homepage,
    language: language ?? NO_LANGUAGE,
    stars,
    forks,
    updatedAt: new Date(updatedAt),
    archived,
  });

  const languageLabel = (language) => (language === NO_LANGUAGE ? '기타' : language);

  const formatDate = (date) =>
    date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

  // [언어, 개수] 목록 — 개수 많은 순
  const countLanguages = (projects) => {
    const counts = {};
    projects.forEach(({ language }) => {
      counts[language] = (counts[language] ?? 0) + 1;
    });
    return Object.entries(counts).sort(([, a], [, b]) => b - a);
  };

  const filterProjects = (projects, filter) =>
    filter === ALL ? projects : projects.filter(({ language }) => language === filter);

  // ---------- 템플릿 (템플릿 리터럴로 HTML 생성) ----------
  const cardTemplate = ({ name, description, url, homepage, language, stars, forks, updatedAt, archived }) => `
    <article class="project-card reveal">
      <h3 class="project-card__title">
        <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
      </h3>
      ${archived ? '<span class="project-card__badge">Archived</span>' : ''}
      <p class="project-card__desc${description ? '' : ' project-card__desc--empty'}">
        ${escapeHTML(description || '설명이 없는 저장소입니다.')}
      </p>
      <ul class="project-card__meta">
        <li><span class="lang-dot" data-lang="${escapeHTML(language)}" aria-hidden="true"></span>${escapeHTML(languageLabel(language))}</li>
        <li><span aria-hidden="true">★</span> ${stars}<span class="visually-hidden">개의 스타</span></li>
        <li><svg class="meta-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm0 2.122a2.25 2.25 0 1 0-1.5 0v.878A2.25 2.25 0 0 0 5.75 8.5h1.5v2.128a2.251 2.251 0 1 0 1.5 0V8.5h1.5a2.25 2.25 0 0 0 2.25-2.25v-.878a2.25 2.25 0 1 0-1.5 0v.878a.75.75 0 0 1-.75.75h-4.5A.75.75 0 0 1 5 6.25v-.878Zm3.75 7.378a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm3-8.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"/></svg> ${forks}<span class="visually-hidden">개의 포크</span></li>
        <li><time datetime="${updatedAt.toISOString()}">${formatDate(updatedAt)}</time></li>
      </ul>
      ${homepage ? `<a class="project-card__link" href="${escapeHTML(homepage)}" target="_blank" rel="noopener noreferrer">Demo ↗</a>` : ''}
    </article>`;

  const filterButtonTemplate = ([language, count], current) => `
    <button class="filter-btn${language === current ? ' active' : ''}" type="button"
            data-filter="${escapeHTML(language)}" aria-pressed="${language === current}">
      ${escapeHTML(language === ALL ? '전체' : languageLabel(language))}<span class="filter-btn__count">${count}</span>
    </button>`;

  const STATUS_TEMPLATES = {
    loading: () => `
      <div class="state state--loading">
        <div class="spinner" aria-hidden="true"></div>
        <p class="state__msg">프로젝트를 불러오는 중...</p>
      </div>`,
    error: ({ error }) => `
      <div class="state state--error">
        <p class="state__msg">프로젝트를 불러올 수 없습니다.</p>
        ${error ? `<p class="state__detail">${escapeHTML(error)}</p>` : ''}
        <button class="btn btn--primary" type="button" data-action="retry">다시 시도</button>
      </div>`,
    empty: () => `
      <div class="state state--empty">
        <p class="state__msg">표시할 프로젝트가 없습니다.</p>
      </div>`,
  };

  // ---------- render: 상태 → DOM ----------
  const render = ({ status, projects, filter, error, expanded }) => {
    const visible = filterProjects(projects, filter);
    // 데이터는 있지만 필터 결과가 0개인 경우도 "빈 상태"로 보여 준다
    const viewStatus = status === 'success' && visible.length === 0 ? 'empty' : status;

    gridEl.setAttribute('aria-busy', String(status === 'loading'));
    statusEl.innerHTML = STATUS_TEMPLATES[viewStatus]?.({ error }) ?? '';

    filtersEl.innerHTML =
      status === 'success'
        ? [[ALL, projects.length], ...countLanguages(projects)]
            .map((entry) => filterButtonTemplate(entry, filter))
            .join('')
        : '';

    const cards = expanded ? visible : visible.slice(0, PREVIEW_LIMIT);
    gridEl.innerHTML = viewStatus === 'success' ? cards.map(cardTemplate).join('') : '';
    expandBtn.hidden = viewStatus !== 'success' || visible.length <= PREVIEW_LIMIT;
    expandBtn.setAttribute('aria-expanded', String(expanded));
    if (!expandBtn.hidden) {
      expandBtn.textContent = expanded ? '저장소 접기' : `저장소 더 보기 (+${visible.length - PREVIEW_LIMIT})`;
    }
    observeReveal(gridEl); // 새로 그린 카드에도 스크롤 애니메이션 적용
  };

  const projectsState = createState(
    { status: 'idle', projects: [], filter: ALL, expanded: false, error: null },
    render,
  );

  // ---------- 데이터 요청 (fetch + async/await) ----------
  const describeError = (error) => {
    if (error.rateLimited) {
      const time = error.resetAt
        ? error.resetAt.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
        : '잠시 후';
      return `GitHub API 요청 한도(시간당 60회)를 초과했습니다. ${time} 이후 다시 시도해 주세요.`;
    }
    if (error.status) return `GitHub 서버 응답 오류 (HTTP ${error.status})`;
    return '네트워크 연결을 확인한 뒤 다시 시도해 주세요.';
  };

  const fetchRepos = async () => {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
    });

    if (!response.ok) {
      const error = new Error(`GitHub API ${response.status}`);
      error.status = response.status;
      // 인증 없는 요청은 시간당 60회 제한 → 초과 시 403(또는 429)과 remaining=0
      error.rateLimited =
        (response.status === 403 || response.status === 429) &&
        response.headers.get('x-ratelimit-remaining') === '0';
      const reset = response.headers.get('x-ratelimit-reset');
      error.resetAt = reset ? new Date(Number(reset) * 1000) : null;
      throw error;
    }
    return response.json();
  };

  const fetchWithDemo = async () => {
    if (demoMode === 'loading') return new Promise(() => {}); // 끝나지 않는 요청
    if (demoMode === 'error') throw new Error('demo error');
    if (demoMode === 'empty') return [];
    return fetchRepos();
  };

  const loadProjects = async () => {
    projectsState.setState({ status: 'loading', expanded: false, error: null });
    try {
      const repos = await fetchWithDemo();
      const projects = repos
        .filter(({ fork }) => !fork) // 포크한 저장소는 제외하고 직접 만든 저장소만
        .map(toProject);
      projectsState.setState({
        status: projects.length > 0 ? 'success' : 'empty',
        projects,
        filter: ALL,
      });
    } catch (error) {
      console.error('[projects] 불러오기 실패:', error);
      projectsState.setState({ status: 'error', projects: [], error: describeError(error) });
    }
  };

  // ---------- 이벤트 (이벤트 위임: 다시 그려지는 버튼에도 리스너 1개로 대응) ----------
  filtersEl.addEventListener('click', ({ target }) => {
    const button = target.closest('[data-filter]');
    if (!button) return;
    projectsState.setState({ filter: button.dataset.filter, expanded: false });
    filtersEl.querySelector('.active').focus({ preventScroll: true });
  });

  expandBtn.addEventListener('click', () => {
    const expanded = !projectsState.getState().expanded;
    projectsState.setState({ expanded });
    if (expanded) {
      gridEl.children[PREVIEW_LIMIT].querySelector('a').focus({ preventScroll: true });
    } else {
      filtersEl.querySelector('.active').focus({ preventScroll: true });
      document.querySelector('#projects').scrollIntoView();
    }
  });

  statusEl.addEventListener('click', ({ target }) => {
    if (target.closest('[data-action="retry"]')) {
      // 재시도는 실제 API로 (demo=error에서도 복구 흐름을 확인할 수 있도록)
      if (demoMode === 'error') {
        const url = new URL(window.location.href);
        url.searchParams.delete('demo');
        window.history.replaceState(null, '', url);
        demoMode = null;
      }
      loadProjects();
    }
  });

  loadProjects();
})();
