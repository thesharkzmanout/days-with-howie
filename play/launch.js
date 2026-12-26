// Both games use the same Godot 4.7.2 launcher and a 960 x 720 playfield.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const canvas = byId('canvas');
  const stage = byId('stageWrap');
  const status = byId('status');
  const progress = byId('status-progress');
  const line = byId('status-pct');
  const notice = byId('status-notice');
  const dialog = byId('ctrlDialog');
  const original = new URL(location.href);
  const retrying = original.searchParams.has('gl-retry');
  original.searchParams.delete('gl-retry');

  // Safari and other WebKit browsers can fail the export's offscreen-to-screen
  // blit. The matching engine glue uses the canvas itself for this path.
  const ua = navigator.userAgent;
  const webkit = /AppleWebKit\//.test(ua) &&
    (!/(?:Chrome|Chromium|Edg|OPR)\//.test(ua) || /iPad|iPhone|iPod/.test(ua));
  const direct = webkit || retrying;
  let engine;
  let stopped = false;
  let launching = true;

  if (direct) {
    canvas.dataset.directWebgl = '1';
    canvas.width = 960;
    canvas.height = 720;
  }
  function fit() {
    const w = stage.clientWidth || innerWidth;
    const h = stage.clientHeight || innerHeight;
    // Keep the drawing buffer fixed on Retina screens. Scale only the CSS box.
    canvas.style.width = (direct ? Math.min(w, h * 4 / 3) : w) + 'px';
    canvas.style.height = (direct ? Math.min(h, w * 3 / 4) : h) + 'px';
  }
  addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', () => setTimeout(fit, 50));
  if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);
  fit();

  byId('helpBtn').onclick = () => dialog.showModal();
  dialog.onclose = () => { if (!stopped) canvas.focus(); };
  byId('fsBtn').onclick = async () => {
    const shell = byId('arcadeShell');
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (shell.requestFullscreen) await shell.requestFullscreen();
      else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
      else if (shell.webkitRequestFullscreen) shell.webkitRequestFullscreen();
    } catch (_) { /* A browser can decline fullscreen. */ }
    fit();
    if (!stopped) canvas.focus();
  };

  // A restored WebGL context has lost its textures. Restart the engine only
  // during launch, once per navigation, and never after gameplay input.
  function finishLaunch() {
    if (!launching) return;
    launching = false;
    if (retrying && !stopped) history.replaceState(history.state, '', original.href);
  }
  function visible() {
    if (!document.hidden) return Promise.resolve();
    return new Promise(resolve => {
      const check = () => {
        if (document.hidden) return;
        document.removeEventListener('visibilitychange', check);
        resolve();
      };
      document.addEventListener('visibilitychange', check);
    });
  }
  function fail(message, graphics = false) {
    if (stopped) return;
    stopped = true;
    if (dialog.open) dialog.close();
    if (document.fullscreenElement === canvas) document.exitFullscreen().catch(() => {});
    if (!status.isConnected) stage.appendChild(status);
    progress.hidden = true;
    byId('status-sub').hidden = true;
    const auto = graphics && direct && launching && !retrying;
    line.textContent = auto ? 'Restarting the graphics engine once...' :
      graphics ? 'The browser stopped drawing the game.' : 'The game could not start.';
    notice.style.display = 'block';
    notice.textContent = auto ? 'Waiting for the graphics device to reset.' : message;
    if (auto) {
      const next = new URL(original.href);
      next.searchParams.set('gl-retry', '1');
      setTimeout(async () => { await visible(); location.replace(next.href); }, 1100);
    } else {
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.id = 'recovery';
      retry.className = 'bar-btn go';
      retry.textContent = 'Reload game';
      retry.onclick = () => location.replace(original.href);
      status.appendChild(retry);
      retry.focus();
    }
    if (graphics && engine) {
      try { engine.requestQuit(); } catch (_) { /* The runtime may already be gone. */ }
    }
  }
  const glError = 'WebGL stopped responding. Reload to return to the title screen, or open this game in Chrome or Firefox.';
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    event.stopImmediatePropagation(); // Replace the export's blocking reload alert.
    fail(glError, true);
  }, true);

  function showProgress(current, total) {
    if (stopped) return;
    if (current > 0 && total > 0) {
      progress.max = total;
      progress.value = current;
      const mb = n => (n / 1048576).toFixed(1);
      line.textContent = 'Downloading ' + mb(current) + ' / ' + mb(total) +
        ' MB (' + Math.min(100, Math.round(current / total * 100)) + '%)';
    } else {
      progress.removeAttribute('value');
      line.textContent = 'Starting WebGL 2.0...';
    }
  }

  async function launch() {
    const config = { ...GODOT_CONFIG, canvas, canvasResizePolicy: direct ? 0 : 1, onProgress: showProgress };
    if (direct) {
      if (!Engine.isFetchAvailable() || !Engine.isSecureContext() || !window.WebGL2RenderingContext) {
        fail('This game requires WebGL 2.0 and a secure connection. Try Chrome or Firefox.');
        return;
      }
      // Download and compile first. Safari should only hold one GPU context,
      // and only while a visible game is ready to use it.
      const pack = config.executable + '.pck';
      config.args = ['--main-pack', pack, ...config.args];
      if (retrying) config.args.push('--max-fps', '30');
      engine = new Engine(config);
      await Promise.all([engine.init(config.executable), engine.preloadFile(pack, pack)]);
      await visible();
      if (stopped) return;
      line.textContent = 'Starting WebGL 2.0...';
      const gl = canvas.getContext('webgl2', {
        alpha: false, depth: true, stencil: false, antialias: false,
        preserveDrawingBuffer: false, powerPreference: retrying ? 'low-power' : 'default'
      });
      if (!gl || gl.isContextLost()) {
        fail(glError, true);
        return;
      }
      await engine.start();
    } else {
      const missing = Engine.getMissingFeatures({ threads: false });
      if (missing.length) {
        fail('Browser support needed for ' + missing.join(', ') + '.');
        return;
      }
      engine = new Engine(config);
      await engine.startGame({});
    }
    if (stopped) return;
    // Keyboard, touch and mouse input are always user-controlled after launch.
    for (const ev of ['keydown', 'pointerdown', 'touchstart', 'gamepadconnected']) {
      window.addEventListener(ev, finishLaunch, { once: true, capture: true });
    }
    status.remove();
    fit();
    canvas.focus();
    requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(finishLaunch, 1200)));
  }
  launch().catch(error => {
    console.error(error);
    fail(error?.message || String(error));
  });
})();
