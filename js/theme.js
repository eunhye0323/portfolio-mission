/**
 * theme.js — 다크 모드
 *
 * [상태 흐름 1] 토글 버튼 click → theme 상태 변경 → <html data-theme> 변경 → CSS 변수 교체로 전체 화면 스타일 변경
 *
 * - 사용자가 고른 테마는 localStorage('theme')에 저장되어 새로고침 후에도 유지된다.
 * - 저장된 값이 없으면 OS 설정(prefers-color-scheme)을 따른다. (보너스 4)
 */
(() => {
  const STORAGE_KEY = 'theme';
  const root = document.documentElement;
  const toggleBtn = document.querySelector('#theme-toggle');
  const icon = toggleBtn.querySelector('.theme-toggle__icon');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  const readSavedTheme = () => {
    try {
      return localStorage.getItem(STORAGE_KEY); // 'light' | 'dark' | null
    } catch {
      return null; // 사생활 보호 모드 등에서 localStorage 접근이 막힌 경우
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* 저장 실패는 무시: 현재 세션에서는 계속 동작 */
    }
  };

  // render: 상태만 보고 DOM을 갱신한다
  const render = ({ theme }) => {
    const isDark = theme === 'dark';
    root.dataset.theme = theme; // → [data-theme="dark"] CSS 변수 적용
    icon.textContent = isDark ? '☀' : '☾';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  };

  const savedTheme = readSavedTheme();
  const themeState = createState(
    {
      theme: savedTheme ?? (systemDark.matches ? 'dark' : 'light'),
      userChosen: savedTheme !== null, // 사용자가 직접 고른 적이 있는가
    },
    render,
  );

  // 이벤트 → 상태 변경
  toggleBtn.addEventListener('click', () => {
    const { theme } = themeState.getState();
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    saveTheme(nextTheme);
    themeState.setState({ theme: nextTheme, userChosen: true });
  });

  // 사용자가 직접 고르지 않았다면 OS 테마 변경을 실시간으로 따라간다
  systemDark.addEventListener('change', ({ matches }) => {
    if (themeState.getState().userChosen) return;
    themeState.setState({ theme: matches ? 'dark' : 'light' });
  });
})();
