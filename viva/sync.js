// Visitante e contas usam espaços separados. Cada alteração e sua revisão ficam na mesma gravação.
(() => {
  const config = window.VIVA_CLOUD;
  const authKey = 'viva.auth';
  const session = () => {
    try { return JSON.parse(localStorage.getItem(authKey)); } catch { return null; }
  };
  const user = session()?.user;
  const scope = 'viva.user.' + user?.id + '.';
  const prefix = scope + 'doc.';
  const read = key => JSON.parse(localStorage.getItem(key));
  const put = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const docKey = key => ['plan','profile','checks'].find(name => planKeys[name]===key) || key.slice(5);
  const localKey = doc => planKeys[doc] || 'viva.'+doc;
  const current = () => session()?.user?.id === user?.id;
  const isDay = doc => /^day\.\d{4}-\d{2}-\d{2}$/.test(doc);
  const docs = () => Object.keys(localStorage).filter(k => k.startsWith(prefix)).map(k => k.slice(prefix.length));
  let client, pending, timer, leaving=false, state = navigator.onLine ? 'waiting' : 'offline';

  function auth() {
    if (!config) throw Error('Conta indisponível');
    return client ||= import('./auth.js').then(({default:Auth}) => {
      const sdk = new Auth({
        url:config.url+'/auth/v1', headers:{apikey:config.key}, storageKey:authKey,
        detectSessionInUrl:false, persistSession:true, autoRefreshToken:true
      });
      if (user) sdk.onAuthStateChange(event=>{
        if (!leaving && event==='SIGNED_OUT' && !current()) location.replace('./conta.html?acao=entrar');
      });
      return sdk;
    });
  }
  function notify(next) {
    state = next;
    const link = document.getElementById('account-link');
    if (link && user) {
      link.dataset.state = state;
      link.querySelector('span').textContent = ({
        conflict:'Revisar', offline:'Offline', error:'Tentar de novo', expired:'Entrar', full:'Sem espaço'
      })[state] || 'Minha conta';
    }
    const footer = document.getElementById('web-data');
    if (footer && user) footer.querySelector('span').textContent = messages[state];
    window.dispatchEvent(new Event('syncstatus'));
  }
  const messages = {
    waiting:'Alterações salvas neste aparelho. Sincronização pendente.',
    busy:'Sincronizando com a sua conta…',
    ok:'Seus registros estão sincronizados.',
    offline:'Sem internet. O Viva sincroniza quando a conexão voltar.',
    error:'Não foi possível sincronizar. Seus registros locais foram mantidos.',
    expired:'Sua sessão expirou. Entre novamente para sincronizar.',
    conflict:'Há alterações diferentes nos dois aparelhos. Escolha qual manter.',
    full:'Espaço insuficiente neste aparelho. Libere espaço e tente novamente.'
  };
  function schedule(delay=120) {
    clearTimeout(timer);
    if (user && current() && navigator.onLine) timer = setTimeout(sync,delay);
  }
  function get(key) {
    const doc = docKey(key);
    if (doc==='started') return read(scope+'started') || read(scope+'revision')>0;
    const value = read(prefix+doc)?.value;
    if (doc==='prefs') return {...value,...read(scope+'alerts')};
    return value;
  }
  function save(key, value) {
    if (!current()) throw Error('A conta mudou');
    const doc = docKey(key);
    if (doc==='started') return put(scope+'started',value);
    if (doc==='prefs') {
      const {wake,bed,goal,drink,eat,rest} = value;
      put(scope+'alerts',{drink,eat,rest});
      value = {wake,bed,goal};
    }
    if (isDay(doc)) value = value.map(r => ({...r,id:r.type==='sleep' ? 'sleep' : r.id || crypto.randomUUID()}));
    const before = read(prefix+doc) || {revision:0};
    const record = {...before, value, dirty:true};
    if (!before.dirty && doc!=='plan' && doc!=='profile') record.base = before.value;
    put(prefix+doc,record);
    notify(navigator.onLine ? 'waiting' : 'offline');
    schedule();
  }

  // O PostgreSQL pode reordenar as chaves de objetos JSON.
  function same(a,b) {
    if (a===b) return true;
    if (!a || !b || typeof a!=='object' || typeof b!=='object') return false;
    const keys = Object.keys(a);
    return keys.length===Object.keys(b).length && keys.every(k => Object.hasOwn(b,k) && same(a[k],b[k]));
  }
  function merge(doc, base, mine, theirs, prefer) {
    if (same(mine,theirs)) return {value:theirs};
    if (doc==='plan' || doc==='profile') return {value:prefer==='remote' ? theirs : mine, conflict:!prefer};
    const index = data => new Map(isDay(doc) ? (data || []).map(r=>[r.id,r]) : Object.entries(data || {}));
    const original=index(base), local=index(mine), remote=index(theirs);
    const combined = new Map();
    let conflict = false;
    for (const key of new Set([...local.keys(),...remote.keys()])) {
      const a=local.get(key), b=remote.get(key), old=original.get(key);
      let item=a;
      if (same(a,old)) item=b;
      else if (!same(b,old) && !same(a,b)) {
        if (prefer==='remote') item=b;
        else if (!prefer) conflict=true;
      }
      if (item!==undefined) combined.set(key,item);
    }
    if (doc==='prefs' && combined.get('wake')===combined.get('bed')) {
      if (!prefer) conflict=true;
      else {
        const chosen=prefer==='remote' ? theirs : mine;
        combined.set('wake',chosen.wake);
        combined.set('bed',chosen.bed);
      }
    }
    return {value:isDay(doc) ? Array.from(combined.values()) : Object.fromEntries(combined), conflict};
  }
  function reconcile(doc, local, remote, prefer) {
    if (!local?.dirty || same(local.value,remote.value)) return remote;
    const {value, conflict} = merge(doc,local.base,local.value,remote.value,prefer);
    if (conflict) return {...local, remote};
    if (same(value,remote.value)) return remote;
    const next = {revision:remote.revision,value,dirty:true};
    if (doc!=='plan' && doc!=='profile') next.base=remote.value;
    return next;
  }
  function describeConflict(doc) {
    const {value,remote}=read(prefix+doc);
    const name=({plan:'Plano alimentar',profile:'Perfil',checks:'Lista de compras',prefs:'Minha rotina'})[doc] ||
      'Diário de '+doc.slice(4).split('-').reverse().join('/');
    function description(data) {
      if (doc==='plan' || doc==='profile') {
        const p=data.profile || data;
        return [p.nome,p.objetivoLabel || p.objetivo,p.refeicoes+' refeições',data.days?.[0]?.meals?.[0]?.recipe?.name].filter(Boolean).join(' · ');
      }
      if (doc==='prefs') return [data.wake,data.bed,data.goal && data.goal+' ml'].filter(Boolean).join(' · ');
      if (doc==='checks') return Object.keys(data).length+' itens marcados';
      const other=data===value?remote.value:value;
      return data.filter(a=>!other.some(b=>same(a,b))).map(r=>r.at+' · '+
        (r.type==='water' ? r.ml+' ml' : r.type==='sleep' ? 'Sono desde '+r.start : r.food+(r.grams?' · '+r.grams+' g':''))).join(', ') || 'Registro excluído';
    }
    return name+'\nNeste aparelho · '+description(value)+'\nNa nuvem · '+description(remote.value);
  }
  function resolve(doc, prefer) {
    const local = read(prefix+doc);
    if (!current() || !local?.remote) return;
    put(prefix+doc, reconcile(doc,local,local.remote,prefer));
    changed([doc]);
    notify('waiting');
    schedule(0);
  }
  function changed(list) {
    if (list.length) window.dispatchEvent(new CustomEvent('vivachange',{detail:list.map(localKey)}));
  }

  const time = t => /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
  function valid(doc, data) {
    if (!data || typeof data!=='object') return false;
    if (isDay(doc)) return Array.isArray(data) && new Set(data.map(r=>r.id)).size===data.length &&
      data.every(r => typeof r.id==='string' && time(r.at) &&
        (r.type==='water' && Number.isFinite(r.ml) && r.ml>0 && r.ml<=10000 ||
         r.type==='sleep' && r.id==='sleep' && time(r.start) && Number.isInteger(r.duration) && r.duration>0 && r.duration<1440 ||
         r.type==='meal' && typeof r.food==='string' && r.food.length<=300));
    if (Array.isArray(data)) return false;
    if (doc==='prefs') return time(data.wake) && time(data.bed) &&
      Object.keys(data).every(k=>['wake','bed','goal'].includes(k));
    if (doc==='checks') return Object.values(data).every(v=>typeof v==='boolean');
    if (doc==='profile') return typeof data.nome==='string';
    const recipe = r => typeof r?.name==='string' && r.macros && Array.isArray(r.ingredients) && Array.isArray(r.steps);
    return doc==='plan' && typeof data.profile?.nome==='string' && data.targets && data.poolsByCategory &&
      Array.isArray(data.uniqueRecipes) && data.uniqueRecipes.every(r=>recipe(r.recipe)) &&
      Array.isArray(data.days) && data.days.length===7 &&
      data.days.every(d=>typeof d.dayName==='string' && Array.isArray(d.meals) && d.meals.length &&
        d.meals.every(m=>typeof m.slotLabel==='string' && recipe(m.recipe) && (!m.options || m.options.every(recipe))));
  }

  function queue() {
    const changes = [], conflicts = [];
    for (const doc of docs()) {
      const row = read(prefix+doc);
      if (row?.remote) conflicts.push(doc);
      else if (row?.dirty) changes.push({doc,revision:row.revision,value:row.value});
    }
    return {changes,conflicts};
  }
  async function exchange(retry=true) {
    if (leaving || !current()) return;
    const {data,error} = await (await window.VivaSync.auth()).getSession();
    if (error || !data.session || data.session.user.id!==user.id) return notify('expired');
    const changes = queue().changes.slice(0,100);
    let revision = read(scope+'revision') || 0;
    const body = JSON.stringify({since_revision:revision,changes});
    const response = await fetch(config.url+'/rest/v1/rpc/viva_sync',{
      method:'POST', cache:'no-store', credentials:'omit', signal:AbortSignal.timeout(20000),
      headers:{'Content-Type':'application/json',apikey:config.key,Authorization:'Bearer '+data.session.access_token},
      body, keepalive:changes.length>0 && body.length<16000
    });
    if (response.status===401) {
      if (!retry || leaving || !current()) return notify('expired');
      const {error}=await (await window.VivaSync.auth()).refreshSession();
      return error ? notify('expired') : exchange(false);
    }
    if (!response.ok) throw Error('Sincronização indisponível');
    const rows = await response.json();
    if (!current()) return;
    const updated = [];
    for (const row of rows) {
      const doc=row.doc;
      const sent=changes.find(c=>c.doc===doc);
      const value=row.saved ? sent?.value : row.value;
      if (!Number.isSafeInteger(row.revision) || row.revision<1 || !valid(doc,value)) throw Error('Registro inválido');
      const live=read(prefix+doc);
      revision=Math.max(revision,row.revision);
      if (live && live.revision>=row.revision) continue;
      const remote={revision:row.revision,value};
      // Uma gravação local pode ter ocorrido enquanto a requisição estava em trânsito.
      const next = row.saved && live && !same(live.value,value)
        ? {...remote,dirty:true,value:live.value,base:doc==='plan' || doc==='profile' ? undefined : value}
        : reconcile(doc,live,remote);
      put(prefix+doc,next);
      if (!same(live?.value,next.value)) updated.push(doc);
    }
    put(scope+'revision',revision);
    put(scope+'last',Date.now());
    changed(updated);
    const {changes:left,conflicts}=queue();
    notify(conflicts.length ? 'conflict' : left.length ? 'waiting' : 'ok');
    if (left.length) schedule();
  }
  function sync() {
    if (leaving || !user || !current()) return;
    if (!navigator.onLine) return notify('offline');
    clearTimeout(timer);
    if (pending) return pending;
    notify('busy');
    pending=(navigator.locks ? navigator.locks.request(scope,()=>exchange()) : exchange())
      .catch(error=>notify(error.name==='QuotaExceededError' ? 'full' : navigator.onLine ? 'error' : 'offline'))
      .finally(()=>{pending=null;});
    return pending;
  }

  // Só a ação explícita em Minha conta copia registros do modo visitante.
  function guestDocs() {
    const keys = Object.keys(localStorage).filter(k=>k.startsWith('viva.') && isDay(k.slice(5)) && read(k)?.length);
    for (const key of ['viva.prefs',planKeys.plan,planKeys.profile,planKeys.checks]) if (read(key)) keys.push(key);
    return keys;
  }
  function copyGuest() {
    if (!user || !current() || state!=='ok') return;
    const hasPlan = !!get(planKeys.plan);
    for (const key of guestDocs()) {
      const value = read(key);
      if (isDay(docKey(key))) {
        const items = get(key) || [];
        const original = items.length;
        for (const item of value) {
          const {id,...record} = item;
          const duplicate = items.slice(0,original).some(({id:other,...saved}) =>
            (id && id===other) || (record.type==='sleep' && saved.type==='sleep') || same(record,saved));
          if (!duplicate) items.push(item);
        }
        if (items.length>original) save(key,items);
      } else if (key==='viva.prefs') {
        if (!get(key)?.wake) save(key,{wake:value.wake,bed:value.bed,goal:value.goal,...read(scope+'alerts')});
      } else if (!hasPlan && !get(key)) save(key,value);
    }
    put(scope+'copied',true);
    return sync();
  }
  async function logout() {
    if (!current()) return checkAccount();
    leaving=true;
    clearTimeout(timer);
    if (navigator.onLine) await window.VivaSync.auth().then(sdk=>sdk.signOut({scope:'local'})).catch(()=>{});
    if (current()) localStorage.removeItem(authKey);
    for (const key of Object.keys(localStorage)) if (key.startsWith(scope)) localStorage.removeItem(key);
    location.replace('./index.html');
  }
  function checkAccount() {
    if (current()) return true;
    document.documentElement.hidden=true;
    location.reload();
    return false;
  }
  window.VivaSync={
    auth, user, get, save, sync, resolve, describeConflict, copyGuest, logout, queue,
    get hasGuest() { return !read(scope+'copied') && guestDocs().length>0; },
    get last() { return read(scope+'last'); },
    get state() { return state; },
    get message() { return messages[state]; }
  };
  window.addEventListener('storage',e=>{
    if (!e.key || e.key===authKey) checkAccount();
    if (user && e.key?.startsWith(prefix)) {
      const doc=e.key.slice(prefix.length);
      if (!same(JSON.parse(e.oldValue)?.value,JSON.parse(e.newValue)?.value)) changed([doc]);
      if (JSON.parse(e.newValue)?.dirty) schedule();
    }
  });
  window.addEventListener('pageshow',e=>{ if (e.persisted && checkAccount() && user) schedule(0); });
  if (!user) return;
  window.addEventListener('online',()=>schedule(0));
  window.addEventListener('offline',()=>notify('offline'));
  document.addEventListener('visibilitychange',()=>{
    if (!document.hidden) schedule(0);
    else if (state==='waiting') sync();
  });
  window.addEventListener('pagehide',()=>{ if (state==='waiting') sync(); });
  document.addEventListener('DOMContentLoaded',()=>{
    notify(state);
    schedule(0);
    setInterval(()=>{ if (!document.hidden && !pending && state!=='expired') schedule(0); },30000);
  });
})();
