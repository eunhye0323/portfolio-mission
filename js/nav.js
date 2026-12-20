/**
 * nav.js — 햄버거 메뉴 / 부드러운 스크롤 / 헤더 스타일 변경 / 스크롤 탑 버튼 / 현재 섹션 표시
 *
 * [상태 흐름] 이벤트(click, scroll, keydown) → navState 변경 → render()가 클래스 토글
 *   menuOpen  : 햄버거 버튼 click            → #nav-menu.active, .hamburger.active
 *   scrolled  : scroll ≥ NAV_SCROLL_THRESHOLD → .site-header.scrolled (배경색 변경)
 *   showTop   : scroll ≥ TOP_BTN_THRESHOLD    → .scroll-top.visible
 *   currentId : 화면 중앙에 걸친 섹션         → 해당 메뉴 링크 .is-current
 */
(() => {
  const NAV_SCROLL_THRESHOLD = 60;  // px — 이 값 이상 스크롤하면 내비게이션 배경 변경
  const TOP_BTN_THRESHOLD = 300;    // px — 이 값 이상 스크롤하면 "맨 위로" 버튼 표시
  const TABLET_QUERY = window.matchMedia('(min-width: 768px)');

  const header = document.querySelector('.site-header');
  const menu = document.querySelector('#nav-menu');
  const hamburger = document.querySelector('#hamburger');
  const navLinks = document.querySelectorAll('.nav__link');
  const resumeLinks = document.querySelectorAll('.resume-nav a');
  const resumeSections = [...resumeLinks].map((link) => document.querySelector(link.hash));
  const scrollTopBtn = document.querySelector('#scroll-top');

  const render = ({ menuOpen, scrolled, showTop, currentId, resumeId, atFooter }) => {
    // a. 햄버거 메뉴: 같은 클래스('active')를 상태에 맞춰 토글
    menu.classList.toggle('active', menuOpen);
    hamburger.classList.toggle('active', menuOpen);
    hamburger.setAttribute('aria-expanded', String(menuOpen));
    hamburger.setAttribute('aria-label', menuOpen ? '메뉴 닫기' : '메뉴 열기');

    // d. 스크롤 시 내비게이션 배경 (모바일 메뉴가 열려 있을 때도 배경을 깐다)
    header.classList.toggle('scrolled', scrolled || menuOpen);

    // c. 스크롤 탑 버튼
    scrollTopBtn.classList.toggle('visible', showTop);

    // 현재 보고 있는 섹션의 메뉴 강조
    const activeHash = atFooter ? '#footer' : `#${currentId}`;
    navLinks.forEach((link) => {
      const isCurrent = link.hash === activeHash;
      link.classList.toggle('is-current', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    resumeLinks.forEach((link) => {
      if (link.hash === `#${resumeId}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const navState = createState(
    { menuOpen: false, scrolled: false, showTop: false, currentId: '', resumeId: '', atFooter: false },
    render,
  );

  const closeMenu = () => {
    if (navState.getState().menuOpen) navState.setState({ menuOpen: false });
  };

  // ---- a. 햄버거 메뉴 토글 (click) ----
  hamburger.addEventListener('click', () => {
    navState.setState(({ menuOpen }) => ({ menuOpen: !menuOpen }));
  });

  // 메뉴 바깥 클릭 / Esc 키 / 태블릿 이상으로 화면이 커지면 메뉴 닫기
  document.addEventListener('click', ({ target }) => {
    if (!menu.contains(target) && !hamburger.contains(target)) closeMenu();
  });
  document.addEventListener('keydown', ({ key }) => {
    if (key === 'Escape') closeMenu();
  });
  TABLET_QUERY.addEventListener('change', closeMenu);

  // ---- b. 부드러운 스크롤 (click + preventDefault) ----
  // 내비 메뉴뿐 아니라 로고, Hero CTA 등 페이지 내부 앵커(#...) 전체에 적용
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const { hash } = anchor;
      const target = hash.length > 1 ? document.querySelector(hash) : null;
      if (!target) return;

      event.preventDefault(); // 기본 "즉시 점프" 동작을 막고
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      history.pushState(null, '', hash); // 주소창 해시는 유지 (뒤로 가기 지원)
      syncScroll(); // Contact와 Social의 도착 위치가 같아도 메뉴 강조 갱신
      closeMenu();
    });
  });

  // ---- c. 스크롤 탑 버튼 (click) ----
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  // ---- c/d. scroll 이벤트: requestAnimationFrame으로 프레임당 1번만 계산 ----
  const syncScroll = () => {
    const y = window.scrollY;
    // 이력서의 짧은 항목도 링크 클릭 직후 해당 제목이 선택되도록 헤더 아래를 기준으로 삼는다.
    const headerHeight = header.offsetHeight;
    const readingLine = headerHeight + 48;
    const resumeId = resumeSections.findLast((section) => {
      const { top, bottom } = section.getBoundingClientRect();
      return top <= readingLine && bottom > headerHeight;
    })?.id ?? '';
    // 짧은 푸터는 화면 중앙에 닿지 않아도 Social 링크로 도착하면 강조한다.
    const next = {
      resumeId,
      scrolled: y >= NAV_SCROLL_THRESHOLD,
      showTop: y >= TOP_BTN_THRESHOLD,
      atFooter: location.hash === '#footer' && y + innerHeight >= document.documentElement.scrollHeight - 1,
    };
    const current = navState.getState();
    // 값이 실제로 바뀔 때만 setState → 불필요한 렌더링 방지
    if (Object.keys(next).some((key) => next[key] !== current[key])) {
      navState.setState(next);
    }
  };

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        syncScroll();
        ticking = false;
      });
    },
    { passive: true },
  );
  window.addEventListener('hashchange', syncScroll);
  window.addEventListener('resize', syncScroll);
  syncScroll(); // 새로고침으로 중간 위치에서 시작한 경우

  // ---- 현재 섹션 강조: 화면 세로 중앙선에 걸친 섹션을 current로 ----
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries
          .filter(({ isIntersecting }) => isIntersecting)
          .forEach(({ target }) => navState.setState({ currentId: target.id }));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach((section) => sectionObserver.observe(section));
  }

  // Footer 연도
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
