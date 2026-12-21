/**
 * typing.js — Hero 타이핑 효과 (보너스 2)
 *
 * 단어를 한 글자씩 쓰고 → 잠시 멈춘 뒤 → 한 글자씩 지우고 → 다음 단어로 넘어간다.
 * "동작 줄이기" 설정 사용자에게는 애니메이션 없이 첫 단어만 보여 준다.
 */
(() => {
  const WORDS = ['3D Gaussian Splatting', 'Diffusion Models', 'Neural Rendering', '3D Reconstruction'];
  const TYPE_DELAY = 85;     // ms, 한 글자 쓰기
  const DELETE_DELAY = 40;   // ms, 한 글자 지우기
  const HOLD_DELAY = 1600;   // ms, 단어를 다 쓴 뒤 멈춤
  const NEXT_DELAY = 400;    // ms, 다음 단어 시작 전

  const target = document.querySelector('#typing-text');
  if (!target || prefersReducedMotion()) return;

  let wordIndex = 0;
  let charCount = 0;
  let deleting = false;

  const tick = () => {
    const word = WORDS[wordIndex];
    charCount += deleting ? -1 : 1;
    target.textContent = word.slice(0, charCount);

    let delay = deleting ? DELETE_DELAY : TYPE_DELAY;
    if (!deleting && charCount === word.length) {
      deleting = true;
      delay = HOLD_DELAY;
    } else if (deleting && charCount === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % WORDS.length;
      delay = NEXT_DELAY;
    }
    setTimeout(tick, delay);
  };

  target.classList.add('is-typing');
  tick();
})();
