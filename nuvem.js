/* Edifício em nuvem de pontos desenhado em canvas. Os pontos aparecem conforme o progresso (0 a 1). */
function criarNuvem(canvas, progresso, inicio) {
  var ctx = canvas.getContext("2d"), pts = [], s = 7, i;
  function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  function p(x, y, z) { var j = 0.012; pts.push([x + (r() - .5) * j, y + (r() - .5) * j, z + (r() - .5) * j, Math.min(.999, Math.max(0, y / 2.02 * .9 + r() * .1))]); }
  var W = 1.25, D = .8, H = .5, a, k, f;
  for (f = 0; f <= 4; f++) {                                   // lajes
    for (i = 0; i < 1150; i++) {
      a = r() * 2 - 1; k = r() < .5 ? -1 : 1; var y = f * H + (r() < .5 ? 0 : .06);
      if (r() < .6) p(a * W, y, k * D); else p(k * W, y, a * D);
    }
    for (i = 0; i < 420; i++) p((r() * 2 - 1) * W, f * H, (r() * 2 - 1) * D);
  }
  for (f = 0; f < 4; f++) {
    for (a = -1; a <= 1.01; a += .4) for (k = -1; k <= 1; k += 2) for (i = 0; i < 34; i++) p(a * W * .96, (f + r()) * H, k * D * .94); // pilares
    if (f) for (i = 0; i < 620; i++) {                         // caixilhos
      var c = Math.floor(r() * 21) / 10 - 1;
      if (r() < .62) p(c * W, (f + r()) * H, (r() < .5 ? -1 : 1) * D); else p((r() < .5 ? -1 : 1) * W, (f + r()) * H, c * D);
    }
    for (i = 0; i < 110; i++) { var q = Math.floor(r() * 10) / 10; p(-.3 + q * .6, (f + q) * H, -.1 + r() * .25); }   // escada
  }
  for (i = 0; i < 1100; i++) { a = r() * 6.283; k = 1.1 + r() * 1.1; pts.push([Math.cos(a) * k * 1.15, -.02, Math.sin(a) * k, r() * .06]); } // terreno
  var alvo = progresso, atual = inicio || 0, ang = .62, w, h, dpr, vivo = true, parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (parado) atual = alvo;
  function medir() { dpr = Math.min(2, devicePixelRatio || 1); w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; }
  function quadro() {
    if (!vivo || !canvas.isConnected) { vivo = false; removeEventListener("resize", aoMedir); return; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    var co = Math.cos(ang), si = Math.sin(ang), esc = Math.min(w / 3.7, h / 3.45), cx = w / 2, cy = h * .8, t = w < 420 ? 1.1 : 1.45;
    for (var n = 0; n < pts.length; n++) {
      var b = pts[n], x = b[0] * co - b[2] * si, z = b[0] * si + b[2] * co, per = 8 / (8 + z);
      var sx = cx + x * esc * per, sy = cy - (b[1] * .96 - z * .2) * esc * per, on = b[3] <= atual, borda = on && atual < .995 && b[3] > atual - .035;
      if (on) { ctx.globalAlpha = borda ? 1 : .3 + .7 * Math.max(0, 1 - (z + 1.5) / 3); ctx.fillStyle = borda ? "#ffffff" : b[1] < .5 ? "#d2577f" : b[1] < 1.1 ? "#d98a78" : "#e0bd80"; }
      else { ctx.globalAlpha = .13; ctx.fillStyle = "#f3eaee"; }
      var g = borda ? t * 1.5 : t; ctx.fillRect(sx, sy, g, g);
    }
    if (atual > 0 && atual < .995) { ctx.globalAlpha = .75; ctx.fillStyle = "#c9a66b"; ctx.fillRect(cx - esc * 1.62, cy - atual * 2.02 * .96 * esc, esc * 3.24, 1); }
    atual += (alvo - atual) * .035;
    if (!parado) { ang += .0022; requestAnimationFrame(quadro); }
  }
  function aoMedir() { medir(); if (parado) quadro(); }
  medir(); addEventListener("resize", aoMedir); quadro();
  return { ir: function (v) { alvo = v; if (parado) { atual = v; quadro(); } } };
}
