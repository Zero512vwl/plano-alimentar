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
function entries() {
  const data = readLocal(key());
  return Array.isArray(data) ? data : [];
}
let plan, editing, openedPrefs;
function save(name,value) {
  try { writeLocal(name,value); }
  catch { alert('Não foi possível salvar. Confira o espaço disponível.'); return false; }
  return true;
}
function minutes(time) {
  const [h,m] = time.split(':').map(Number);
  return 60*h + m;
}
const duration = (start,end) => (minutes(end)-minutes(start)+1440)%1440;
const formatSleep = n => Math.floor(n/60)+'h'+pad(n%60);

// Datas do input são UTC. A referência de hoje usa o fuso do aparelho.
const dayMs = 86400000;
const iso = ms => new Date(ms).toISOString().slice(0,10);
const formatDate = new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
const monthYear = new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric',timeZone:'UTC'});
function chooseDate(value) {
  dateField.value = value;
  if (!dateField.value || !dateField.validity.valid) dateField.value = dateField.max;
  render();
}
function renderWeek() {
  const selected = dateField.valueAsNumber;
  const first = Date.parse(dateField.min);
  const end = Date.parse(dateField.max);
  const last = end - Math.floor((end-selected)/(7*dayMs))*7*dayMs;
  el('month').textContent = monthYear.format(selected);
  el('today').disabled = selected === end;
  el('following').disabled = last === end;
  el('previous').disabled = selected-7*dayMs < first;
  const week = el('week');
  if (!week.childElementCount) {
    for (let i=0; i<7; i++) {
      const btn = document.createElement('button');
      btn.innerHTML = '<span></span><b></b><i aria-hidden="true"></i>';
      btn.onclick = () => chooseDate(btn.dataset.date);
      week.append(btn);
    }
  }
  Array.from(week.children).forEach((btn,i) => {
    const stamp = last-(6-i)*dayMs;
    const date = new Date(stamp);
    const value = iso(stamp);
    const records = readLocal('viva.day.'+value);
    const hasData = Array.isArray(records) && records.length>0;
    btn.dataset.date = value;
    btn.disabled = stamp < first;
    btn.setAttribute('aria-pressed',String(stamp===selected));
    btn.setAttribute('aria-label',formatDate.format(date)+(stamp===end?', hoje':'')+(hasData?', com registros':''));
    btn.firstChild.textContent = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'][date.getUTCDay()];
    btn.children[1].textContent = pad(date.getUTCDate());
    btn.classList.toggle('has-data',hasData);
  });
}
el('today').onclick = () => chooseDate(today());
el('previous').onclick = () => chooseDate(iso(dateField.valueAsNumber-7*dayMs));
el('following').onclick = () => chooseDate(iso(dateField.valueAsNumber+7*dayMs));
dateField.onchange = () => chooseDate(dateField.value);

const query = el('meal').elements.food;
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let foods;
function loadFoods() {
  if (window.RECIPE_BANK) {
    const names = new Set(RECIPE_BANK.flatMap(r => r.ingredients.map(i => i.name)));
    foods = Array.from(names,name=>({name,term:normalize(name)}));
    if (query.value && query.value!==editing?.original.food) query.oninput();
    return;
  }
  const script = document.createElement('script');
  script.src = './recipes.js';
  script.onload = loadFoods;
  script.onerror = () => {
    script.remove();
    el('foods').textContent = 'Busca indisponível. Você pode escrever a refeição.';
  };
  if (!document.querySelector('script[src="./recipes.js"]')) document.head.append(script);
}
function showRecentMeals() {
  const recent = el('recent');
  const container = recent.querySelector('div');
  container.replaceChildren();
  recent.hidden = true;
  if (editing || query.value.trim()) return;
  const seen = new Set();
  for (let offset=0; offset<14 && seen.size<4; offset++) {
    const day = readLocal('viva.day.'+iso(dateField.valueAsNumber-offset*dayMs));
    if (!Array.isArray(day)) continue;
    for (const item of day.filter(r=>r.type==='meal').sort((a,b)=>b.at.localeCompare(a.at))) {
      const key = normalize(item.food.trim());
      if (seen.has(key)) continue;
      seen.add(key);
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = item.food+(item.grams?' · '+item.grams+' g':'');
      button.onclick = () => {
        query.value = item.food;
        el('meal').elements.grams.value = item.grams || '';
        recent.hidden = true;
        el('meal').elements.grams.focus();
      };
      container.append(button);
      if (seen.size===4) break;
    }
  }
  recent.hidden = !seen.size;
}
query.oninput = () => {
  el('foods').replaceChildren();
  showRecentMeals();
  const term = normalize(query.value.trim());
  if (!term || !foods) return;
  for (const {name} of foods.filter(f=>f.term.includes(term)).slice(0,5)) {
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

function addPreparation(item,recipe) {
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.append(...item.children);
  summary.title = 'Ver ingredientes e preparo';
  details.append(summary);
  item.append(details);
  details.ontoggle = () => {
    if (!details.open || details.childElementCount>1) return;
    const card = document.createElement('div');
    card.className = 'preparation';
    for (const [heading,tag,lines] of [
      ['Ingredientes da porção','ul',recipe.ingredients.map(i => i.grams+' g de '+i.name+(i.estimated?' (estimativa)':''))],
      ['Preparo · '+recipe.prepTime,'ol',recipe.steps]
    ]) {
      const title = document.createElement('strong');
      title.textContent = heading;
      const list = document.createElement(tag);
      for (const text of lines) {
        const li = document.createElement('li');
        li.textContent = text;
        list.append(li);
      }
      card.append(title,list);
    }
    details.append(card);
  };
}
function row(container,icon,label,detail,action,recipe) {
  const isLog = container==='log';
  const item = document.createElement(isLog ? 'button' : 'div');
  item.className = 'entry '+icon;
  item.innerHTML = '<span class="tile">'+vivaIcon(icon==='sleep' ? 'moon' : icon)+'</span><span class="entry-text"><small></small><b></b></span>';
  item.querySelector('small').textContent = label;
  item.querySelector('b').textContent = detail;
  if (recipe?.ingredients && recipe.steps) addPreparation(item,recipe);
  if (isLog) {
    item.setAttribute('aria-label','Editar '+detail+' de '+label);
    item.title = 'Editar registro';
    item.insertAdjacentHTML('beforeend',vivaIcon('edit'));
    item.onclick = action;
  } else if (action) {
    const button = document.createElement('button');
    button.className = 'btn btn-secondary btn-small';
    button.textContent = 'Comi';
    button.setAttribute('aria-label','Comi '+detail+' · '+label);
    button.onclick = action;
    item.append(button);
  } else {
    item.classList.add('logged');
    item.insertAdjacentHTML('beforeend','<span class="done" role="img" aria-label="Registrado">'+vivaIcon('check')+'</span>');
  }
  el(container).append(item);
  return item;
}
function record(entry, previous) {
  const list = entries();
  // O índice é o da lista salva, mesmo quando a tela está ordenada por horário.
  if (previous) {
    const {index,original} = previous;
    if (JSON.stringify(list[index]) !== JSON.stringify(original)) {
      el('error').textContent = 'Este registro mudou em outra aba ou aparelho. Reabra para editar.';
      render();
      return;
    }
    if (entry) list[index] = {...entry,id:original.id};
    else list.splice(index,1);
  } else if (entry.type==='sleep' && list.some(e=>e.type==='sleep')) {
    el('error').textContent = 'O sono já foi registrado em outra aba ou aparelho. Reabra para editar.';
    render();
    return;
  } else {
    list.push(entry);
  }
  if (save(key(),list)) {
    if (panel.open) panel.close();
    render();
    if (previous && !document.activeElement.closest('.tracker')) {
      const index = entry ? previous.index : Math.min(previous.index,list.length-1);
      const focus = el('log').querySelector('[data-index="'+index+'"]') || document.querySelector('[data-open="'+previous.original.type+'"]');
      focus.focus({preventScroll:true});
    }
    el('feedback').textContent = !entry ? 'Registro excluído.' : previous ? 'Registro atualizado.' : 'Registro salvo.';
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
  const prefs = readLocal('viva.prefs');
  const date = dateField.valueAsDate;
  const day = (date.getUTCDay()+6)%7;
  const meals = plan?.days?.[day]?.meals || [];
  const mealGoal = meals.filter(m=>!m.isOptional).length;
  const mealCount = list.filter(e=>e.type==='meal').length;
  const water = list.reduce((n,e) => n + (e.ml || 0),0);
  const sleep = list.find(e => e.type === 'sleep');
  const sleepGoal = prefs?.wake && prefs?.bed && duration(prefs.bed,prefs.wake);
  const isToday = dateField.value === today();
  const hour = new Date().getHours();
  const greet = hour<12 ? 'Bom dia' : hour<18 ? 'Boa tarde' : 'Boa noite';
  const name = plan?.profile?.nome?.trim().split(/\s+/)[0];
  el('time-icon').innerHTML = vivaIcon(!isToday ? 'calendar' : hour>=18 || hour<5 ? 'moon' : 'sun');
  el('weekday').textContent = formatDate.format(date);
  el('greeting').textContent = isToday ? greet+(name ? ', '+name : '')+'!' : 'Meu diário';
  el('routine').textContent = prefs?.wake && prefs?.bed ? 'Acordar às '+prefs.wake+'\nDormir às '+prefs.bed :
    isToday ? 'Como está o seu dia?' : 'Registros deste dia';
  const total = dailyAlerts(prefs).length;
  el('alerts-count').textContent = total ? total+(total===1?' lembrete diário':' lembretes diários') : 'Configurar lembretes';
  renderWeek();
  el('hours').textContent = sleep ? formatSleep(sleep.duration) : '—';
  const addSleep = document.querySelector('.sleep .add');
  addSleep.querySelector('.ic')?.remove();
  addSleep.insertAdjacentHTML('afterbegin',vivaIcon(sleep ? 'edit' : 'plus'));
  el('sleep-action').textContent = sleep ? 'Editar' : 'Registrar';
  el('amount').textContent = water + ' ml';
  el('count').textContent = mealCount;
  dial('water',water,Number(prefs?.goal),'Meta de '+prefs?.goal+' ml');
  dial('sleep',sleep?.duration || 0,sleepGoal,sleepGoal ? 'Meta de '+formatSleep(sleepGoal) : '');
  dial('meal',mealCount,mealGoal,mealGoal+(mealGoal===1?' planejada':' planejadas'));
  el('view-plan').href = meals.length ? 'plano.html?dia='+day+'#tab-cardapio' : 'plano.html';
  const menu = el('menu');
  const openRecipes = new Set([...menu.querySelectorAll('details[open]')].map(d=>d.dataset.id));
  menu.replaceChildren();
  el('no-plan').hidden = !!meals.length;
  el('activity').classList.toggle('without-plan',!meals.length);
  el('no-log').hidden = list.length>0;
  el('log-count').textContent = list.length===1 ? '1 registro' : list.length+' registros';
  for (const m of meals) {
    const done = list.some(e => e.slot === m.slotKey && e.food === m.recipe.name);
    const slot = m.isOptional ? 'Ceia opcional' : m.slotLabel?.split(' | ')[1]?.split(' (')[0];
    const label = m.timeStr+(slot ? ' · '+slot : '');
    const item = row('menu','meal',label,m.recipe.name,done ? null : () =>
      record({type:'meal',slot:m.slotKey,food:m.recipe.name,at:isToday?now():m.timeStr}),m.recipe);
    const detail = item.querySelector('details');
    if (detail) {
      detail.dataset.id = [dateField.value,m.slotKey,m.recipe.id].join('.');
      detail.open = openRecipes.has(detail.dataset.id);
    }
  }
  el('log').replaceChildren();
  list.map((e,index)=>({e,index})).sort((a,b)=>b.e.at.localeCompare(a.e.at)).forEach(({e,index}) => {
    const detail = e.type==='water' ? e.ml+' ml de água' : e.type==='sleep' ? 'Sono de '+e.start+' às '+e.at : e.food+(e.grams?' · '+e.grams+' g':'');
    const button = row('log',e.type,e.type==='sleep'?formatSleep(e.duration):e.at,detail,() => openForm(e.type,{index,original:e}));
    button.dataset.index = index;
  });
}
function enter() {
  if (!readLocal('viva.started')) save('viva.started',true);
  el('welcome').hidden = true;
  el('home').hidden = false;
  render();
}
const sleepForm = el('sleep');
sleepForm.oninput = () => {
  const {start,at} = sleepForm.elements;
  const total = duration(start.value,at.value);
  el('duration').textContent = total ? 'Tempo de sono · '+formatSleep(total) : '';
};
const waterForm = el('water');
waterForm.oninput = () => {
  for (const btn of waterForm.querySelectorAll('.row button'))
    btn.setAttribute('aria-pressed', String(waterForm.elements.ml.valueAsNumber===parseInt(btn.textContent)));
};
for (const btn of waterForm.querySelectorAll('.row button')) btn.onclick=()=>{
  waterForm.elements.ml.value = parseInt(btn.textContent);
  waterForm.oninput();
};
const alertNames = {drink:'Água',eat:'Refeição',custom:'Lembrete'};
function addTime(type,time='',label='') {
  const list=el(type+'-times');
  const row=document.createElement('div');
  row.className='row';
  const custom=type==='custom';
  row.innerHTML=(custom ? '<input type="text" required maxlength="50" placeholder="Ex. Caminhar" aria-label="Nome do lembrete">' : '')+
    '<input type="time"><button type="button">'+vivaIcon('trash')+'</button>';
  const input=row.querySelector('[type=time]');
  input.value=time;
  input.setAttribute('aria-label','Horário · '+alertNames[type]);
  if (custom) row.firstChild.value=label;
  else if (!list.children.length) input.name=type;
  const remove=row.lastChild;
  remove.setAttribute('aria-label','Remover horário · '+alertNames[type]);
  remove.onclick=()=>{
    row.remove();
    if (!custom) {
      if (!list.firstChild) addTime(type);
      list.querySelector('input').name=type;
    }
    (list.querySelector('input') || el('add-'+type)).focus();
  };
  input.required=custom;
  list.append(row);
  return row.firstChild;
}
function setTimes(type,times) {
  el(type+'-times').replaceChildren();
  for (const time of new Set(times.length ? times : [''])) addTime(type,time);
}
for (const type of Object.keys(alertNames)) {
  el('add-'+type).onclick=()=>addTime(type).focus();
  if (type!=='custom') el('clear-'+type).onclick=()=>setTimes(type,[]);
}
el('interval').onclick=()=>{
  const {wake,bed}=el('prefs').elements;
  if (!wake.reportValidity() || !bed.reportValidity()) return;
  const times=[];
  for (let i=120;i<duration(wake.value,bed.value);i+=120) {
    const m=(minutes(wake.value)+i)%1440;
    times.push(pad(Math.floor(m/60))+':'+pad(m%60));
  }
  if (!times.length) return alert('Escolha um período acordado maior que duas horas.');
  setTimes('drink',times);
};
function editAlerts(prefs) {
  setTimes('drink',[prefs.drink || '']);
  setTimes('eat',[prefs.eat || '']);
  el('custom-times').replaceChildren();
  for (const item of Array.isArray(prefs.extra) ? prefs.extra : []) {
    if (Object.hasOwn(alertNames,item?.type)) addTime(item.type,item.time,item.label);
  }
  const meals=plan?.days?.[(new Date().getDay()+6)%7]?.meals || [];
  const times=meals.filter(m=>!m.isOptional && m.timeStr).map(m=>m.timeStr);
  el('meal-times').hidden=!times.length;
  el('meal-times').onclick=()=>setTimes('eat',times);
}

function openForm(id,previous) {
  for (const f of document.forms) f.hidden = f.id !== id;
  const form = el(id);
  form.reset();
  el('foods').replaceChildren();
  el('error').textContent = '';
  el('record-date').textContent = id==='prefs' ? '' : formatDate.format(dateField.valueAsDate);
  if (form.elements.at) form.elements.at.value = now();
  const profile = plan?.profile || readLocal(planKeys.profile);
  const clock = num => pad(Math.floor(num))+':'+pad(Math.round((num%1)*60));
  const savedPrefs = readLocal('viva.prefs');
  if (id==='prefs') openedPrefs = JSON.stringify(savedPrefs);
  const prefs = {wake:clock(profile?.hora_acorda ?? 7),bed:clock(profile?.hora_dorme ?? 22.5),...savedPrefs};
  if (id==='prefs') editAlerts(prefs);
  if (id==='sleep') {
    const list = entries();
    const index = list.findIndex(e=>e.type==='sleep');
    if (!previous && index>=0) previous = {index,original:list[index]};
    form.elements.start.value = prefs.bed;
    form.elements.at.value = prefs.wake;
  }
  editing = previous;
  for (const [field,value] of Object.entries(id==='prefs' ? prefs : editing?.original || {})) {
    const input = form.elements.namedItem(field);
    if (!input) continue;
    if (input.type==='checkbox') input.checked = !!value;
    else input.value = value;
  }
  if (id==='water' || id==='sleep') form.oninput();
  if (id==='meal') {
    showRecentMeals();
    if (!foods) loadFoods();
  }
  const title = form.querySelector('h2');
  if (id!=='prefs') {
    const submit = form.querySelector('.btn');
    title.dataset.original ||= title.textContent;
    submit.dataset.original ||= submit.textContent;
    const label = {water:'água',meal:'refeição',sleep:'sono'}[id];
    title.lastChild.textContent = editing ? 'Editar '+label : title.dataset.original;
    submit.lastChild.textContent = editing ? 'Salvar alterações' : submit.dataset.original;
  }
  el('delete-entry').hidden = !editing;
  title.id = id+'-title';
  panel.setAttribute('aria-labelledby',title.id);
  panel.showModal();
  panel.scrollTop=0;
}
el('delete-entry').onclick = () => {
  if (editing && confirm('Excluir este registro?')) record(null,editing);
};
el('prefs').onsubmit = async event => {
  event.preventDefault();
  const prefs = Object.fromEntries(new FormData(event.target));
  if (prefs.wake===prefs.bed) {
    el('error').textContent='Escolha horários diferentes para acordar e dormir.';
    return;
  }
  const submit = event.target.querySelector('.btn');
  submit.disabled = true;
  try {
    prefs.extra=[];
    for (const type of ['drink','eat']) {
      const inputs=el(type+'-times').querySelectorAll('input');
      const times=[...new Set(Array.from(inputs,input=>input.value).filter(Boolean))];
      prefs[type]=times.shift() || '';
      for (const time of times) prefs.extra.push({type,time});
    }
    for (const row of el('custom-times').children) {
      const label=row.firstChild.value.trim();
      if (!label) throw Error('Dê um nome ao lembrete.');
      const time=row.querySelector('[type=time]').value;
      if (!prefs.extra.some(a=>a.label===label && a.time===time))
        prefs.extra.push({type:'custom',time,label});
    }
    if (!dailyAlerts(prefs).length) delete prefs.desktop;
    await reminders(prefs);
    const latest = readLocal('viva.prefs');
    if (JSON.stringify(latest)!==openedPrefs && !confirm('Sua rotina mudou em outra aba ou aparelho. Substituir pelos horários e pela meta deste formulário?')) {
      await reminders(latest || {},false);
      return;
    }
    if (save('viva.prefs',prefs)) {
      window.dispatchEvent(new Event('routinechange'));
      panel.close();
      enter();
    } else {
      await reminders(readLocal('viva.prefs') || {},false);
    }
  } catch (error) { el('error').textContent = error.message; }
  finally { submit.disabled = false; }
};
for (const type of ['sleep','water','meal']) {
  el(type).onsubmit = event => {
    event.preventDefault();
    const entry = {type,...Object.fromEntries(new FormData(event.target))};
    if (type==='water') entry.ml = Number(entry.ml);
    if (type==='sleep') {
      entry.duration = duration(entry.start,entry.at);
      if (!entry.duration) { el('error').textContent='Escolha horários diferentes.'; return; }
    }
    if (type==='meal') {
      entry.food = entry.food.trim();
      if (!entry.food) { el('error').textContent='Informe o que comeu.'; return; }
      if (editing?.original.food===entry.food && editing.original.slot) entry.slot=editing.original.slot;
    }
    record(entry,editing);
  };
}
for (const btn of document.querySelectorAll('[data-open]')) btn.onclick=()=>openForm(btn.dataset.open);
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
el('cancel-routine').onclick = el('close').onclick = ()=>panel.close();
el('alerts-link').onclick=()=>{
  openForm('prefs');
  el('prefs').querySelector('h3').scrollIntoView?.({block:'start'});
};
el('web-reminders').hidden = !!window.Capacitor;
const desktop=el('prefs').elements.desktop;
desktop.disabled=!!window.Capacitor || !window.Notification?.requestPermission || !navigator.serviceWorker;
desktop.parentElement.hidden=desktop.disabled;
el('web-data').hidden = !!window.Capacitor && !window.VivaSync?.user;
el('account-invite').hidden = !!window.VivaSync?.user;
function refresh() {
  const wasToday = dateField.value === dateField.max;
  dateField.max = today();
  if (wasToday || !dateField.value || dateField.value>dateField.max) dateField.value = dateField.max;
  plan = readLocal(planKeys.plan);
  if (readLocal('viva.started') || readLocal(planKeys.profile)) enter();
  else el('welcome').hidden=false;
  if (location.hash==='#rotina') {
    history.replaceState(null,'',location.pathname+location.search);
    openForm('prefs');
  }
}
function onResume() {
  if (!panel.open && !document.hidden && dateField.max!==today()) refresh();
}
panel.addEventListener('close',onResume);
window.addEventListener('pageshow',event=>{ if (event.persisted) refresh(); });
window.addEventListener('vivachange',event=>{
  if (event.detail.includes(planKeys.plan)) plan=readLocal(planKeys.plan);
  if (el('home').hidden && !panel.open) refresh();
  else if (!el('home').hidden) render();
});
window.addEventListener('storage',event=>{
  if (window.VivaSync?.user && event.key) return;
  if (!event.key || event.key===planKeys.plan) plan = readLocal(planKeys.plan);
  else if (event.key!=='viva.prefs' && !event.key.startsWith('viva.day.')) return;
  if (!el('home').hidden) render();
});
document.addEventListener('visibilitychange',onResume);
setInterval(onResume,60000);
refresh();
