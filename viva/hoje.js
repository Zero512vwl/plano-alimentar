const el = id => document.getElementById(id);
const dateField = el('date');
const panel = el('panel');
const pad = n => String(n).padStart(2,'0');
function today() {
  const d = new Date();
  return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
}
const now = () => new Date().toTimeString().slice(0,5);
const key = () => 'viva.day.' + dateField.value;
const entries = () => readLocal(key()) || [];
function save(name,value) {
  try { localStorage.setItem(name,JSON.stringify(value)); }
  catch { alert('Não foi possível salvar. Confira o espaço disponível.'); return false; }
  return true;
}
function minutes(time) {
  const [h,m] = time.split(':').map(Number);
  return 60*h + m;
}
const foods = new Set(RECIPE_BANK.flatMap(r => r.ingredients.map(i => i.name)));
const query = el('meal').elements.food;
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
query.oninput = () => {
  el('foods').replaceChildren();
  const term = normalize(query.value.trim());
  if (!term) return;
  for (const name of [...foods].filter(n=>normalize(n).includes(term)).slice(0,5)) {
    const choice = document.createElement('button');
    choice.type = 'button';
    choice.textContent = name;
    choice.onclick = () => {
      query.value = name;
      el('foods').replaceChildren();
      el('meal').elements.grams.focus();
    };
    el('foods').append(choice);
  }
};

function row(container,icon,label,detail,action) {
  const item = document.createElement('div');
  item.className = 'entry '+icon;
  item.innerHTML = '<span class="tile">'+vivaIcon(icon==='sleep' ? 'moon' : icon)+'</span><div><small></small><b></b></div>';
  item.querySelector('small').textContent = label;
  item.querySelector('b').textContent = detail;
  if (container==='log') {
    const button = document.createElement('button');
    button.className = 'icon-btn';
    button.setAttribute('aria-label','Excluir '+detail+' de '+label);
    button.title = 'Excluir registro';
    button.innerHTML = vivaIcon('trash');
    button.onclick = action;
    item.append(button);
  } else if (action) {
    const button = document.createElement('button');
    button.className = 'btn btn-secondary btn-small';
    button.textContent = 'Comi';
    button.onclick = action;
    item.append(button);
  } else {
    item.insertAdjacentHTML('beforeend','<span class="done" role="img" aria-label="Registrado">'+vivaIcon('check')+'</span>');
  }
  el(container).append(item);
}
function record(entry) {
  let list = entries();
  if (entry.type === 'sleep') list = list.filter(e => e.type !== 'sleep');
  if (save(key(),[...list,entry])) {
    panel.close();
    render();
  }
}
function dial(id,value,goal,note) {
  const fraction = goal ? Math.min(value/goal,1) : 0;
  const circle = document.querySelector('[data-open="'+id+'"] .fill');
  circle.closest('.dial').classList.toggle('no-goal',!goal && value>0);
  circle.style.strokeDashoffset = 100*(1-fraction);
  circle.style.opacity = fraction ? '1' : '0';
  el(id+'-note').textContent = goal ? note : value ? 'Registrado' : 'Sem registro';
}
function render() {
  const list = entries();
  const plan = readLocal(planKeys.plan);
  const prefs = readLocal('viva.prefs');
  const date = dateField.valueAsDate;
  const day = (date.getUTCDay()+6)%7;
  const meals = plan?.days[day].meals || [];
  const mealGoal = meals.filter(m=>!m.isOptional).length;
  const mealCount = list.filter(e=>e.type==='meal').length;
  const water = list.reduce((n,e) => n + (e.ml || 0),0);
  const sleep = list.find(e => e.type === 'sleep');
  const sleepGoal = prefs?.wake && prefs?.bed && (minutes(prefs.wake)-minutes(prefs.bed)+1440)%1440;
  const formatSleep = n => Math.floor(n/60)+'h'+pad(n%60);
  const hour = new Date().getHours();
  const greet = hour<12 ? 'Bom dia' : hour<18 ? 'Boa tarde' : 'Boa noite';
  const name = plan?.profile?.nome?.trim().split(/\s+/)[0];
  el('weekday').textContent = date.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
  el('greeting').textContent = dateField.value===today() ? greet+(name ? ', '+name : '')+'!' : 'Meu diário';
  el('routine').textContent = prefs ? 'Acordar às '+prefs.wake+'\nDormir às '+prefs.bed : 'Como está o seu dia?';
  el('hours').textContent = sleep ? formatSleep(sleep.duration) : '—';
  el('amount').textContent = water + ' ml';
  el('count').textContent = mealCount;
  dial('water',water,Number(prefs?.goal),'Meta de '+prefs?.goal+' ml');
  dial('sleep',sleep?.duration || 0,sleepGoal,sleepGoal ? 'Meta de '+formatSleep(sleepGoal) : '');
  dial('meal',mealCount,mealGoal,mealGoal+(mealGoal===1?' planejada':' planejadas'));
  el('menu').replaceChildren();
  el('no-plan').hidden = !!plan;
  el('no-log').hidden = list.length>0;
  el('log-count').textContent = list.length===1 ? '1 registro' : list.length+' registros';
  for (const m of meals) {
    const done = list.some(e => e.slot === m.slotKey);
    row('menu','meal',m.timeStr+(m.isOptional?' · Opcional':''),m.recipe.name,done ? null : () =>
      record({type:'meal',slot:m.slotKey,food:m.recipe.name,at:dateField.value===today()?now():m.timeStr}));
  }
  el('log').replaceChildren();
  list.sort((a,b) => b.at.localeCompare(a.at)).forEach((e,i) => {
    const detail = e.type==='water' ? e.ml+' ml de água' : e.type==='sleep' ? 'Sono desde '+e.start : e.food+(e.grams?' · '+e.grams+' g':'');
    row('log',e.type,e.at,detail,() => {
      if (confirm('Excluir este registro?') && save(key(),list.filter((_,j)=>i!==j))) render();
    });
  });
}
function enter() {
  save('viva.started',true);
  el('welcome').hidden = true;
  el('home').hidden = false;
  render();
}
function openForm(id) {
  for (const f of document.forms) f.hidden = f.id !== id;
  const form = el(id);
  form.reset();
  el('foods').replaceChildren();
  el('error').textContent = '';
  if (form.elements.at) form.elements.at.value = now();
  const profile = readLocal(planKeys.profile);
  const clock = num => pad(Math.floor(num))+':'+pad(Math.round((num%1)*60));
  const prefs = readLocal('viva.prefs') || {wake:clock(profile?.hora_acorda ?? 7),bed:clock(profile?.hora_dorme ?? 22.5)};
  if (id==='prefs') {
    for (const [field,value] of Object.entries(prefs)) {
      const input = form.elements.namedItem(field);
      if (input.type==='checkbox') input.checked = value;
      else input.value = value;
    }
  }
  if (id==='sleep') {
    const last = entries().find(e=>e.type==='sleep');
    el('replace').textContent = last ? 'Salvar vai atualizar o sono registrado nesta data.' : '';
    form.elements.start.value = last?.start || prefs.bed;
    form.elements.at.value = last?.at || prefs.wake;
  }
  const title = form.querySelector('h2');
  title.id = id+'-title';
  panel.setAttribute('aria-labelledby',title.id);
  panel.showModal();
  panel.scrollTop=0;
}
async function reminders(prefs) {
  if (!window.Capacitor) return;
  const plugin = window.Capacitor.Plugins.LocalNotifications;
  const alarms = [prefs.drink,prefs.eat,prefs.rest && prefs.bed].map((time,i)=>{
    if (!time) return null;
    const [hour,minute] = time.split(':').map(Number);
    return {id:i+1,title:'Viva',body:['Pausa para água','Hora da refeição','Hora de dormir'][i],schedule:{on:{hour,minute},repeats:true}};
  }).filter(Boolean);
  if (!plugin) {
    if (alarms.length) throw Error('Os lembretes precisam do aplicativo Android.');
    return;
  }
  if (alarms.length && (await plugin.requestPermissions()).display!=='granted') throw Error('Autorize as notificações ou desative os lembretes.');
  await plugin.cancel({notifications:[1,2,3].map(id=>({id}))});
  if (alarms.length) await plugin.schedule({notifications:alarms});
}
el('prefs').onsubmit = async event => {
  event.preventDefault();
  const prefs = Object.fromEntries(new FormData(event.target));
  try {
    await reminders(prefs);
    if (save('viva.prefs',prefs)) { panel.close(); enter(); }
  } catch (error) { el('error').textContent = error.message; }
};
for (const type of ['sleep','water','meal']) {
  el(type).onsubmit = event => {
    event.preventDefault();
    const entry = {type,...Object.fromEntries(new FormData(event.target))};
    if (type==='water') entry.ml = Number(entry.ml);
    if (type==='sleep') {
      entry.duration = (minutes(entry.at)-minutes(entry.start)+1440)%1440;
      if (!entry.duration) { el('error').textContent='Escolha horários diferentes.'; return; }
    }
    if (type==='meal' && !entry.food.trim()) { el('error').textContent='Informe o que comeu.'; return; }
    record(entry);
  };
}
for (const btn of document.querySelectorAll('[data-open]')) btn.onclick=()=>openForm(btn.dataset.open);
for (const btn of document.querySelectorAll('#water .row button')) btn.onclick=()=>el('water').elements.ml.value=parseInt(btn.textContent);
el('settings').onclick = el('quick').onclick = event => {
  event.preventDefault();
  openForm('prefs');
};
el('daily').onclick = event => {
  event.preventDefault();
  dateField.value = today();
  enter();
  window.scrollTo(0,0);
};
el('direct').onclick = enter;
el('full').onclick = ()=>save('viva.started',true);
el('close').onclick = ()=>panel.close();
el('web-reminders').hidden = el('web-data').hidden = !!window.Capacitor;
function refresh() {
  dateField.max = today();
  dateField.value = today();
  if (readLocal('viva.started') || readLocal(planKeys.profile)) enter();
  else el('welcome').hidden=false;
  if (location.hash==='#rotina') {
    history.replaceState(null,'',location.pathname+location.search);
    openForm('prefs');
  }
}
dateField.onchange = () => {
  if (!dateField.value || !dateField.validity.valid) dateField.value=today();
  render();
};
window.addEventListener('pageshow',refresh);
document.addEventListener('visibilitychange',()=>{
  if (!document.hidden && dateField.max!==today() && !panel.open) refresh();
});
