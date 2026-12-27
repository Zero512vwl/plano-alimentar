// Os sites do mesmo usuário no GitHub Pages compartilham o localStorage.
const planPrefix = window.Capacitor ? 'plano_alimentar_' : 'viva.plano_alimentar_';
window.planKeys = {
  profile: planPrefix + 'profile_v1',
  plan: planPrefix + 'plan_v19',
  checks: planPrefix + 'checks_v1',
  theme: planPrefix + 'theme_v1'
};

function readLocal(key) {
  try { return JSON.parse(localStorage.getItem(key)); }
  catch { return null; }
}

if (!window.Capacitor) {
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      console.warn('Viva indisponível offline neste navegador.');
    });
  }
  document.addEventListener('DOMContentLoaded', () => {
    const notice = document.getElementById('reminder');
    function checkTime() {
      const prefs = readLocal('viva.prefs');
      const time = new Date().toTimeString().slice(0,5);
      const messages = [];
      if (prefs?.drink === time) messages.push('Pausa para água');
      if (prefs?.eat === time) messages.push('Hora da refeição');
      if (prefs?.rest && prefs.bed === time) messages.push('Hora de dormir');
      const text = messages.join(' · ');
      if (notice.textContent !== text) notice.textContent = text;
    }
    checkTime();
    setInterval(checkTime, 15000);
    document.addEventListener('visibilitychange', checkTime);
  });
}
