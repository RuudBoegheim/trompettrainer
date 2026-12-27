/* TrompetTrainer – gedeelde functies voor index.html en musescore.html:
   - "Deel app"-knop (Web Share API, anders link kopiëren, lokale versie geeft uitleg)
   - Service worker registratie voor automatische updates (network-first) */
(() => {
  'use strict';

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(message, ms) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms || 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* fallback hieronder */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  // ---------- Deel-knop ----------
  const shareBtn = document.getElementById('shareAppBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const host = location.hostname;
      const isLocal = location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '0.0.0.0';
      if (isLocal) {
        showToast('Dit is een lokale versie. Zet de app op GitHub Pages en deel die link.', 4800);
        return;
      }
      // Deel altijd de hoofdmap van de site (dus .../repo/ in plaats van .../repo/index.html?iets)
      const url = new URL('./', location.href).href;
      const data = {
        title: 'TrompetTrainer – Meespelen & MuseScore',
        text: 'Meespeelapp voor Horen, lezen & spelen 1: kies een nummer, pas het tempo aan en open MuseScore-links.',
        url,
      };
      if (navigator.share) {
        try {
          await navigator.share(data);
          return;
        } catch (e) {
          if (e && e.name === 'AbortError') return;
          // anders verder naar de kopieer-fallback
        }
      }
      const ok = await copyText(url);
      if (ok) showToast('Link gekopieerd ✓ Deel hem met je medestudenten.', 3000);
      else showToast('Kopiëren lukte niet. Deel deze link: ' + url, 7000);
    });
  }

  // ---------- Automatische updates (service worker) ----------
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      const hadController = !!navigator.serviceWorker.controller;
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        // Alleen herladen als er al een oude service worker actief was (niet bij de allereerste installatie)
        if (!hadController || reloaded) return;
        reloaded = true;
        location.reload();
      });
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
        // Af en toe controleren of de service worker zelf is bijgewerkt
        setInterval(() => { reg.update().catch(() => {}); }, 30 * 60 * 1000);
      }).catch(() => { /* geen SW? De app werkt gewoon, alleen zonder offline-cache */ });
    });
  }

  window.TTToast = showToast;
})();
