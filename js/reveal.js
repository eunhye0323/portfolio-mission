/**
 * reveal.js — 스크롤 애니메이션 (Intersection Observer)
 *
 * .reveal 요소가 뷰포트에 REVEAL_THRESHOLD(20%) 이상 보이면 .is-visible을 추가해 fade-up 시킨다.
 * 한 번 나타난 요소는 관찰을 해제한다(unobserve).
 * projects.js가 동적으로 그린 카드에도 쓸 수 있도록 observeReveal()을 전역으로 둔다.
 */
const REVEAL_THRESHOLD = 0.2;

const observeReveal = (() => {
  // JS가 실행될 때만 숨김 스타일을 켠다 → JS가 없어도 내용은 보인다
  document.documentElement.classList.add('js-reveal');

  if (!('IntersectionObserver' in window)) {
    return (scope = document) =>
      scope.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('is-visible');
        obs.unobserve(target);
      });
    },
    { threshold: REVEAL_THRESHOLD },
  );

  return (scope = document) =>
    scope.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
})();

observeReveal();
