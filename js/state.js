/**
 * state.js — 모든 기능이 공유하는 아주 작은 "상태 → 렌더링" 헬퍼
 *
 *   사용자 이벤트 ──▶ setState(변경분) ──▶ render(새 상태) ──▶ DOM 업데이트
 *
 * React의 useState + 리렌더링을 순수 JS로 흉내 낸 것이다.
 * 각 기능(theme / nav / projects / form)은 자신만의 상태 객체와 render 함수를 가진다.
 * render는 "현재 상태를 보고 화면을 그리는" 일만 하고, 상태를 직접 바꾸지 않는다.
 */
const createState = (initialState, render) => {
  let state = { ...initialState };

  const getState = () => state;

  // patch: 객체 또는 (이전 상태) => 객체
  const setState = (patch) => {
    const next = typeof patch === 'function' ? patch(state) : patch;
    state = { ...state, ...next };
    render(state);
  };

  render(state); // 초기 상태로 한 번 그린다
  return { getState, setState };
};

/** innerHTML에 외부 데이터(GitHub 응답 등)를 넣기 전에 HTML 특수문자를 이스케이프한다. */
const escapeHTML = (value = '') =>
  String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);

/** 사용자가 OS에서 "동작 줄이기"를 켰는지 여부 */
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
