(() => {
  const STORAGE_KEY = 'umami.disabled';
  const CONTROL_PARAM = 'umami-control';

  try {
    const params = new URLSearchParams(window.location.search);
    const isDisabled = localStorage.getItem(STORAGE_KEY) === '1';

    // This executes before the deferred Umami script, so the preference is
    // applied before the tracker initializes.
    if (isDisabled) localStorage.setItem(STORAGE_KEY, '1');

    if (params.get(CONTROL_PARAM) !== '1') return;

    const addControl = () => {
      if (document.getElementById('ee-umami-control')) return;

      const button = document.createElement('button');
      button.id = 'ee-umami-control';
      button.type = 'button';
      button.textContent = isDisabled
        ? 'Umami: moje návštěvy jsou vypnuté · Zapnout'
        : 'Umami: moje návštěvy se měří · Vypnout';
      button.setAttribute('aria-label', 'Přepnout měření vlastních návštěv v Umami');
      Object.assign(button.style, {
        position: 'fixed',
        zIndex: '2147483647',
        left: '12px',
        bottom: '12px',
        maxWidth: 'calc(100vw - 24px)',
        padding: '10px 14px',
        border: '1px solid rgba(255,255,255,.25)',
        borderRadius: '10px',
        background: '#142235',
        color: '#fff',
        font: '13px/1.35 system-ui, sans-serif',
        boxShadow: '0 4px 18px rgba(0,0,0,.28)',
        cursor: 'pointer'
      });
      button.addEventListener('click', () => {
        if (localStorage.getItem(STORAGE_KEY) === '1') {
          localStorage.removeItem(STORAGE_KEY);
        } else {
          localStorage.setItem(STORAGE_KEY, '1');
        }
        window.location.reload();
      });
      document.body.appendChild(button);
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', addControl, { once: true });
    } else {
      addControl();
    }
  } catch (error) {
    // Analytics preferences must never break the page.
  }
})();
