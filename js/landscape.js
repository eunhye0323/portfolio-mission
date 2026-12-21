/** 연구 주제인 3D 표면을 단면 곡선과 표본점으로 표현한다. */
(() => {
  const canvas = document.querySelector('#landscape');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 가로 위치 x, 깊이 z를 모두 0~1로 정규화한다.
  const peak = (distance, width) => Math.exp(-((distance / width) ** 2));
  const surface = (x, z) => .51 + .36 * z
    + .065 * Math.sin(9 * x + 5 * z)
    - .44 * peak(x - .51 - .24 * z, .147) * peak(z - .34, .35)
    - .26 * peak(x - .46 + .21 * z, .15) * peak(z - .63, .29)
    - .22 * peak(x - .97 + .2 * z, .18) * peak(z - .81, .32);

  const draw = () => {
    const { width, height } = canvas.getBoundingClientRect();
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.scale(ratio, ratio);
    const dark = document.documentElement.dataset.theme === 'dark';
    const ink = dark ? '#78b6ff' : '#145ce6';
    const columns = width < 600 ? 80 : 112;
    const rows = width < 600 ? 46 : 66;
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;

    // 수직 안내선과 기준점
    for (const [x, z, rise] of [[.28, .59, .16], [.59, .34, .1], [.78, .76, .29]]) {
      const left = x * width;
      const bottom = surface(x, z) * height;
      const top = bottom - rise * height;
      ctx.globalAlpha = .53;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(left, bottom);
      ctx.lineTo(left, top);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = .14;
      ctx.beginPath();
      ctx.arc(left, top, 10, 0, 2 * Math.PI);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(left, top, 4, 0, 2 * Math.PI);
      ctx.fill();
    }

    for (let row = 0; row <= rows; row++) {
      const z = row / rows;
      ctx.beginPath();
      for (let i = 0; i <= columns; i++) {
        const x = i / columns;
        ctx.lineTo(x * width, surface(x, z) * height);
      }
      ctx.lineWidth = row % 8 === 0 ? 1.2 : .72;
      ctx.globalAlpha = .12 + .54 * Math.sin(z * Math.PI);
      ctx.stroke();
      ctx.globalAlpha = .25 + .65 * Math.sin(z * Math.PI);
      ctx.beginPath();
      for (let i = 0; i <= columns; i += 2) {
        const x = i / columns;
        const px = x * width;
        const py = surface(x, z) * height;
        const r = row % 4 === 0 && i % 8 === 0 ? 1.9 : .8;
        ctx.moveTo(px + r, py);
        ctx.arc(px, py, r, 0, 2 * Math.PI);
      }
      ctx.fill();
    }
  };

  // 고정 그림이므로 크기 또는 테마가 바뀔 때만 다시 그린다.
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(canvas);
  else draw();
  new MutationObserver(draw).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme'],
  });
})();
