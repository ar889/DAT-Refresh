(() => {
  console.log('[DAT-AUTO][content] script loaded');

  let intervalMs = 30000; // default 30s
  let running = false;
  let intervalId = null;

  function findSearchButton() {
    return document.querySelector('button[data-test="search-button"]');
  }

  function safeClickSearch() {
    try {
      const btn = findSearchButton();
      if (btn) {
        btn.click();
        console.log('[DAT-AUTO] Clicked SEARCH button at', new Date().toLocaleTimeString());
      } else {
        console.log('[DAT-AUTO] SEARCH button not found');
      }
    } catch (err) {
      console.error('[DAT-AUTO] Error clicking search button:', err);
    }
  }

  function startAutoRefresh() {
    if (running) return;
    running = true;
    updateStatus();
    safeClickSearch();
    intervalId = setInterval(safeClickSearch, intervalMs);
  }

  function stopAutoRefresh() {
    running = false;
    updateStatus();
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
  }

  function updateStatus() {
    if (!statusSpan) return;
    statusSpan.textContent = running ? 'Running' : 'Paused';
    startStopBtn.textContent = running ? 'Pause' : 'Start';
  }

  // ----- UI Overlay -----
  const overlay = document.createElement('div');
  Object.assign(overlay.style, {
    position: 'fixed',
    bottom: '12px',
    left: '12px',
    zIndex: 2147483647,
    width: '200px',
    background: 'rgba(0,0,0,0.8)',
    color: '#fff',
    fontSize: '13px',
    fontFamily: 'monospace',
    padding: '10px',
    borderRadius: '6px',
  });

  overlay.innerHTML = `
    <div><strong>DAT Auto Search</strong></div>
    <div style="margin-top:6px;">Interval (sec): <input id="dat-interval" type="number" value="30" min="5" style="width:60px;"></div>
    <button id="dat-startstop" style="margin-top:8px;width:100%;">Start</button>
    <div style="margin-top:6px;">Status: <span id="dat-status">Paused</span></div>
  `;

  document.body.appendChild(overlay);

  const startStopBtn = overlay.querySelector('#dat-startstop');
  const statusSpan = overlay.querySelector('#dat-status');
  const intervalInput = overlay.querySelector('#dat-interval');

  startStopBtn.addEventListener('click', () => {
    if (running) stopAutoRefresh();
    else {
      intervalMs = parseInt(intervalInput.value || '30', 10) * 1000;
      startAutoRefresh();
    }
  });

  console.log('[DAT-AUTO] initialized.');
})();