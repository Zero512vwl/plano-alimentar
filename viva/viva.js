// Os sites do mesmo usuário no GitHub Pages compartilham o localStorage.
const planPrefix = window.Capacitor ? 'plano_alimentar_' : 'viva.plano_alimentar_';
window.planKeys = {
  profile: planPrefix + 'profile_v1',
  plan: planPrefix + 'plan_v19',
  checks: planPrefix + 'checks_v1',
  theme: planPrefix + 'theme_v1'
};

function readLocal(key) {
  try { return window.VivaSync?.user ? VivaSync.get(key) : JSON.parse(localStorage.getItem(key)); }
  catch { return null; }
}

function writeLocal(key,value) {
  if (window.VivaSync?.user) return VivaSync.save(key,value);
  localStorage.setItem(key, JSON.stringify(value));
}

const icons = {
  cloud:'M6 18a5 5 0 0 1-1-9.9A7 7 0 0 1 18.4 9a4.5 4.5 0 0 1-.4 9ZM9 13l2 2 4-4',
  eye:'M2 12q10-16 20 0-10 16-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  eyeOff:'M3 3l18 18M9 5q7-2 13 7l-3 4M4 8l-2 4q6 9 14 6M10 10a3 3 0 0 0 4 4',
  refresh:'M3 10a9 9 0 0 1 15-5l3 3M21 3v5h-5M21 14a9 9 0 0 1-15 5l-3-3M3 21v-5h5',
  exit:'M10 3H4v18h6M10 12h12m-5-5 5 5-5 5',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  prev:'M15 6l-6 6 6 6',
  next:'M9 6l6 6-6 6',
  home:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2Z',
  book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15 M6 9l2 .4M16 9.4l2-.4',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  moon:'M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14ZM18 3v6m-3-3h6',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8.5 12l2.5 2.5 4.5-5',
  arrow:'M4 12h16m-7-7 7 7-7 7',
  back:'M20 12H4m7-7-7 7 7 7',
  plus:'M5 12h14M12 5v14',
  close:'M6 6l12 12M6 18 18 6',
  check:'M4 12l5 5L20 6',
  user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-1a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1',
  edit:'M4 20l1-5L17 3q1-1 2 0l2 2q1 1 0 2L9 19ZM14 6l4 4M13 20h8',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
  calendar:'M5 5H19Q21 5 21 7V19Q21 21 19 21H5Q3 21 3 19V7Q3 5 5 5ZM7 3v4m10-4v4M3 10h18m-13 5h1m3 0h1m3 0h1',
  meal:'M4 3v6q0 3 3 3t3-3V3M7 3v18M19 3q-5 3-5 11h5m0-11v18',
  water:'M12 2C9 7 5 10 5 14a7 7 0 1 0 14 0c0-4-4-7-7-12ZM8.5 14q0 2 2 3',
  list:'M10 6h11M10 12h11M10 18h11M3 5l1 1 2-2M3 12l1 1 2-2M3 19l1 1 2-2',
  basket:'M2 10h20l-3 10H5L2 10ZM6 10l4-7m8 7-4-7m-4 11v2m4-2v2',
  ice:'M12 2v20m-3-18 3 3 3-3m-6 16 3-3 3 3M3 7l18 10M3 17 21 7M4 11l3-2-1-4m14 8-3 2 1 4M4 13l3 2-1 4m14-8-3-2 1-4',
  leaf:'M5 17C0 5 15 6 21 3c0 14-7 20-16 14Zm-3 4q3-5 12-10',
  trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  fire:'M12 22a8 8 0 0 1-8-8c0-4 3-6 3-7l2 4c3-3 3-6 2-9 4 1 9 7 9 12a8 8 0 0 1-8 8ZM9 18q0-2 3-5 3 3 3 5a3 3 0 0 1-6 0Z',
  heart:'M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z',
  strength:'M2 10v4m3-7v10M8 12h8M8 6v12m8-12v12m3-11v10m3-7v4',
  swap:'M3 8h17l-4-4M21 16H4l4 4',
  chart:'M4 19v-6m6 6V5m6 14V9M22 19V3',
  chef:'M6 15a5 5 0 1 1 1-10q5-6 10 0a5 5 0 1 1 1 10v6H6ZM6 17h12',
  bell:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4ZM10 20q2 3 4 0',
  target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 0v4h4',
  copy:'M7 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2M9 9h12v12H9Z'
};
function vivaIcon(name) {
  return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
}

const root = document.documentElement;
function syncTheme() {
  let mode;
  try { mode = localStorage.getItem(planKeys.theme); } catch {}
  if (mode !== 'dark' && mode !== 'light') mode = window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  setTheme(mode);
}
function setTheme(mode) {
  const dark = mode === 'dark';
  root.dataset.mode = mode;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark ? '#101e1a' : '#f5f8f5');
  const toggle = document.getElementById('btn-theme-toggle');
  if (!toggle) return;
  toggle.innerHTML = vivaIcon(dark ? 'sun' : 'moon');
  toggle.title = dark ? 'Usar tema claro' : 'Usar tema escuro';
  toggle.setAttribute('aria-label',toggle.title);
}
function showMetrics(show) {
  const button = document.getElementById('toggle-metrics');
  button.setAttribute('aria-expanded',String(show));
  button.textContent = show ? 'Ocultar' : 'Ver médias';
  document.getElementById('metrics-grid').hidden = !show;
}
syncTheme();
window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change',syncTheme);
window.addEventListener('pageshow',syncTheme);
window.addEventListener('storage', event => {
  if (!event.key || event.key === planKeys.theme) syncTheme();
});
document.addEventListener('DOMContentLoaded', () => {
  for (const item of document.querySelectorAll('[data-icon]')) {
    item.insertAdjacentHTML('afterbegin',vivaIcon(item.dataset.icon));
  }
  const metrics = document.getElementById('toggle-metrics');
  if (metrics) metrics.onclick = () => showMetrics(metrics.getAttribute('aria-expanded') !== 'true');
  const toggle = document.getElementById('btn-theme-toggle');
  if (!toggle) return;
  syncTheme();
  toggle.onclick = () => {
    setTheme(root.dataset.mode === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem(planKeys.theme,root.dataset.mode); } catch {}
  };
});

function dailyAlerts(prefs) {
  if (!prefs) return [];
  const labels = {drink:'Pausa para água',eat:'Hora da refeição',rest:'Hora de dormir',rise:'Hora de acordar'};
  const rows = [
    {type:'drink',time:prefs.drink}, {type:'eat',time:prefs.eat},
    {type:'rest',time:prefs.rest && prefs.bed}, {type:'rise',time:prefs.rise && prefs.wake},
    ...(Array.isArray(prefs.extra) ? prefs.extra : [])
  ];
  const alerts=[];
  rows.forEach((row,i)=>{
    if (!row) return;
    const {type,time,label}=row;
    const body = type==='custom' && typeof label==='string' ? label.trim() : labels[type];
    if (typeof body!=='string' || !body || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return;
    if (!alerts.some(a=>a.body===body && a.time===time)) alerts.push({id:i+1,time,body});
  });
  return alerts;
}

async function reminders(prefs, ask=true) {
  const alerts = dailyAlerts(prefs);
  if (!window.Capacitor) {
    if (ask && alerts.length && prefs.desktop && await Notification.requestPermission()!=='granted')
      throw Error('Permita notificações no navegador ou desmarque a opção para receber avisos só na página.');
    return;
  }
  const plugin = window.Capacitor.Plugins?.LocalNotifications;
  const alarms = alerts.map(({id,time,body})=>{
    const [hour,minute] = time.split(':').map(Number);
    return {id,title:'Viva',body,schedule:{on:{hour,minute,second:0},allowWhileIdle:true,repeats:true}};
  });
  if (!plugin) {
    if (alarms.length) throw Error('Os lembretes precisam do aplicativo Android.');
    return;
  }
  const key='viva.scheduled';
  const previous=JSON.parse(localStorage.getItem(key) || '[]');
  const signature=JSON.stringify(alarms.map(a=>[a.id,a.schedule.on.hour,a.schedule.on.minute,a.body]));
  if (!ask && localStorage.getItem(key)===signature) return;
  if (alarms.length) {
    const permission=await (ask ? plugin.requestPermissions() : plugin.checkPermissions());
    if (permission.display!=='granted') throw Error('Autorize as notificações ou desative os lembretes.');
  }
  const ids=new Set([...previous.map(a=>a[0]),...alarms.map(a=>a.id),1,2,3]);
  const cancel=()=>plugin.cancel({notifications:Array.from(ids,id=>({id}))});
  await cancel();
  localStorage.removeItem(key);
  if (alarms.length) {
    try { await plugin.schedule({notifications:alarms}); }
    catch (error) {
      await cancel();
      if (ask) await reminders(readLocal('viva.prefs') || {},false);
      throw error;
    }
  }
  try { localStorage.setItem(key,signature); } catch {}
}

if (window.Capacitor) {
  const restoreAlerts=()=>reminders(readLocal('viva.prefs') || {},false).catch(()=>{
    const notice = document.getElementById('reminder');
    if (notice) notice.textContent='Confira seus lembretes em Minha rotina.';
  });
  document.addEventListener('DOMContentLoaded',restoreAlerts);
  window.addEventListener('vivachange',event=>{
    if (event.detail.includes('viva.prefs')) restoreAlerts();
  });
} else {
  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        console.warn('Viva indisponível offline neste navegador.');
      });
    }, {once:true});
  }
  document.addEventListener('DOMContentLoaded', () => {
    const notice = document.getElementById('reminder');
    if (!notice) return;
    function checkTime() {
      const prefs = readLocal('viva.prefs');
      const date = new Date();
      const time = date.toTimeString().slice(0,5);
      const text = dailyAlerts(prefs).filter(a=>a.time===time).map(a=>a.body).join(' · ');
      if (notice.textContent !== text) notice.textContent = text;
      if (!text || !prefs.desktop || window.Notification?.permission!=='granted' || !navigator.serviceWorker) return;
      const tag = 'viva.alert.'+(window.VivaSync?.user?.id || 'guest');
      const minute = String(Math.floor(date.getTime()/60000));
      try {
        if (localStorage.getItem(tag)===minute) return;
        localStorage.setItem(tag,minute);
      } catch { return; }
      navigator.serviceWorker.ready.then(worker=>{
        if (Math.floor(Date.now()/60000)===Number(minute) && notice.textContent===text)
          return worker.showNotification('Viva',{body:text,tag:tag+minute,icon:'./icon-192.png'});
      }).catch(()=>console.warn('Aviso exibido apenas no Viva.'));
    }
    checkTime();
    setInterval(checkTime, 15000);
    document.addEventListener('visibilitychange', checkTime);
    window.addEventListener('storage', checkTime);
    window.addEventListener('routinechange', checkTime);
    window.addEventListener('vivachange', checkTime);
  });
}
