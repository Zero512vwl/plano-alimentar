(() => {
  const $ = id => document.getElementById(id);
  const cloud = window.VivaSync;
  const email = $('email'), password = $('password');
  const redirect = 'https://zero512vwl.github.io/plano-alimentar/viva/conta.html';
  const hash = new URLSearchParams(location.hash.slice(1));
  if (location.hash) history.replaceState(null,'',location.pathname);
  let mode='login', recovery, busy=false;
  const modes = {
    login:['Entrar no Viva','Acesse seu diário e seu plano alimentar.','Entrar'],
    create:['Criar conta','Use o mesmo e-mail no celular e no computador.','Criar conta'],
    forgot:['Recuperar senha','Enviaremos um código para você escolher uma nova senha.','Enviar código'],
    confirm:['Confirmar e-mail','Digite o código de 8 dígitos que enviamos para ativar sua conta. Confira também a pasta de spam.','Confirmar e entrar'],
    recover:['Verificar código','Se houver uma conta com esse e-mail, você receberá um código de 8 dígitos.','Verificar código'],
    reset:['Criar nova senha','Escolha uma nova senha para sua conta.','Salvar nova senha']
  };
  function feedback(message='',error=false) {
    const el = $($('member').hidden ? 'auth-feedback' : 'account-feedback');
    el.textContent=message;
    el.dataset.error=String(error);
  }
  function describe(error) {
    if (!navigator.onLine || error?.name==='AuthRetryableFetchError') return 'Confira sua conexão e tente novamente.';
    if (error?.status===429) return 'Muitas tentativas. Aguarde alguns minutos e tente de novo.';
    return ({
      invalid_credentials:'Confira o e-mail e a senha e tente novamente.',
      email_not_confirmed:'Confirme o código enviado ao seu e-mail antes de entrar.',
      email_address_invalid:'Confira seu endereço de e-mail.',
      email_address_not_authorized:'Este e-mail ainda não pode receber mensagens do Viva.',
      signup_disabled:'Novas contas estão temporariamente indisponíveis.',
      weak_password:'Escolha uma senha mais longa e difícil de adivinhar.',
      same_password:'Escolha uma senha diferente da anterior.',
      otp_expired:'O código está incorreto ou expirou. Confira o e-mail ou peça outro código.'
    })[error?.code] || 'Não foi possível concluir. Tente novamente em alguns instantes.';
  }
  function reveal(show) {
    password.type=show ? 'text' : 'password';
    $('reveal').innerHTML=vivaIcon(show?'eyeOff':'eye');
    $('reveal').setAttribute('aria-label',show?'Ocultar senha':'Mostrar senha');
  }
  function display(next) {
    mode=next;
    const [title,description,button]=modes[mode];
    const isLogin=mode==='login', create=mode==='create', reset=mode==='reset';
    document.title='Viva · '+title;
    $('title').textContent=title;
    $('description').textContent=description;
    $('submit').querySelector('span').textContent=button;
    $('email-field').hidden=email.disabled=reset;
    const needsCode=mode==='confirm' || mode==='recover';
    $('password-field').hidden=password.disabled=mode==='forgot' || needsCode;
    $('code-field').hidden=$('code').disabled=!needsCode;
    $('code').value='';
    $('has-code').hidden=!create && mode!=='forgot';
    $('resend').hidden=!needsCode;
    $('password-hint').hidden=!(create || reset);
    $('forgot').hidden=!isLogin;
    $('consent').hidden=!create;
    $('accept').required=create;
    $('accept').checked=false;
    $('question').textContent=isLogin?'Primeira vez aqui?':'';
    $('switch').textContent=isLogin?'Criar conta':'Voltar para entrar';
    password.value='';
    password.autocomplete=isLogin?'current-password':'new-password';
    password.minLength=isLogin?1:10;
    password.placeholder=isLogin?'Sua senha':'Pelo menos 10 caracteres';
    reveal(false);
    feedback();
    $('title').focus({preventScroll:true});
  }
  function lock(value) {
    busy=value;
    $('login').setAttribute('aria-busy',String(value));
    for (const id of ['submit','switch','forgot','resend','has-code']) $(id).disabled=value;
  }
  $('switch').onclick=()=>display(mode==='login'?'create':'login');
  $('forgot').onclick=()=>display('forgot');
  $('has-code').onclick=()=>display(mode==='create'?'confirm':'recover');
  $('resend').onclick=async()=>{
    if (!email.reportValidity() || busy) return;
    lock(true);
    try {
      const sdk=await cloud.auth();
      const {error}=mode==='confirm'
        ? await sdk.resend({type:'signup',email:email.value.trim(),options:{emailRedirectTo:redirect}})
        : await sdk.resetPasswordForEmail(email.value.trim(),{redirectTo:redirect});
      if (error) throw error;
      feedback('Confira o código mais recente no seu e-mail.');
    } catch (error) { feedback(describe(error),true); }
    finally { lock(false); }
  };
  $('reveal').onclick=()=>reveal(password.type==='password');
  $('login').onsubmit=async event=>{
    event.preventDefault();
    if (busy || !window.VIVA_CLOUD) return;
    if (!navigator.onLine) return feedback('Conecte-se à internet para usar a conta.',true);
    const address=email.value.trim();
    const credentials={email:address,password:password.value};
    lock(true);
    feedback('Aguarde…');
    try {
      if (mode==='reset') {
        const {error}=await recovery.updateUser({password:password.value});
        if (error) throw error;
        await recovery.signOut({scope:'local'}).catch(()=>{});
        display('login');
        feedback('Senha atualizada. Entre com sua nova senha.');
        return;
      }
      if (mode==='recover') {
        await resetPassword({email:address,token:$('code').value,type:'recovery'});
        return;
      }
      const sdk=await cloud.auth();
      if (mode==='forgot') {
        const {error}=await sdk.resetPasswordForEmail(address,{redirectTo:redirect});
        if (error) throw error;
        display('recover');
        return;
      }
      const {data,error}=mode==='confirm'
        ? await sdk.verifyOtp({email:address,token:$('code').value,type:'email'})
        : mode==='create' ? await sdk.signUp({...credentials,options:{emailRedirectTo:redirect}})
        : await sdk.signInWithPassword(credentials);
      if (error?.code==='email_not_confirmed') display('confirm');
      if (error) throw error;
      if (!data.session) {
        display('confirm');
        return;
      }
      if (!localStorage.getItem('viva.auth')) throw Error('Armazenamento indisponível');
      password.value='';
      location.replace('./conta.html');
    } catch (error) { feedback(describe(error),true); }
    finally { lock(false); }
  };
  async function resetPassword(otp) {
    lock(true);
    try {
      const {default:Auth}=await import('./auth.js');
      const config=window.VIVA_CLOUD;
      // O link de recuperação não troca a conta aberta nem transfere dados do visitante.
      recovery ||= new Auth({url:config.url+'/auth/v1', headers:{apikey:config.key},storageKey:'viva.reset',
        persistSession:false,autoRefreshToken:false,detectSessionInUrl:false});
      const {data,error}=otp ? await recovery.verifyOtp(otp) : await recovery.setSession({
        access_token:hash.get('access_token'),refresh_token:hash.get('refresh_token')
      });
      if (error || !data.user) throw error;
      display('reset');
      $('description').textContent='Nova senha para '+data.user.email;
    } catch (error) { feedback(otp ? describe(error) : 'Este link não é mais válido. Solicite a recuperação de senha novamente.',true); }
    finally { lock(false); }
  }
  let conflict;
  function memberStatus() {
    $('sync-message').textContent=cloud.message;
    document.querySelector('.status-box').dataset.warn=String(!['ok','busy','waiting'].includes(cloud.state));
    $('last-sync').textContent=cloud.last?'Última sincronização em '+new Date(cloud.last).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'';
    const syncButton=$('sync-now');
    syncButton.disabled=cloud.state==='busy' || !navigator.onLine;
    syncButton.lastChild.textContent=cloud.state==='expired'?'Entrar novamente':'Sincronizar agora';
    $('copy').hidden=!cloud.hasGuest || cloud.state!=='ok';
    conflict=cloud.queue().conflicts[0];
    $('conflict').hidden=!conflict;
    if (conflict) $('conflict-name').textContent=cloud.describeConflict(conflict);
  }
  async function copyGuest() {
    if (!confirm('Copiar os registros de visitante deste aparelho para '+cloud.user.email+'? A cópia ficará na nuvem.')) return;
    try {
      await cloud.copyGuest();
      feedback(cloud.state==='ok'?'Cópia concluída.':'Cópia local concluída. Confira o estado da sincronização.');
    } catch { feedback('Não foi possível terminar a cópia. Os originais permanecem no modo visitante.',true); }
  }
  function member() {
    $('sign-in').hidden=true;
    $('member').hidden=false;
    document.querySelector('.account-panel').setAttribute('aria-labelledby','account-title');
    $('avatar').textContent=cloud.user.email.charAt(0).toUpperCase();
    $('address').textContent=cloud.user.email;
    $('sync-now').onclick=()=>{
      if (cloud.state==='expired') {
        $('member').hidden=true;
        $('sign-in').hidden=false;
        document.querySelector('.account-panel').setAttribute('aria-labelledby','title');
        display('login');
        email.value=cloud.user.email;
        email.readOnly=true;
        $('switch').parentElement.hidden=true;
        feedback('Entre na mesma conta para sincronizar os registros pendentes.');
        return;
      }
      feedback();
      cloud.sync();
    };
    $('keep-local').onclick=()=>cloud.resolve(conflict,'local');
    $('keep-remote').onclick=()=>cloud.resolve(conflict,'remote');
    $('copy-guest').onclick=copyGuest;
    $('logout').onclick=async()=>{
      const {changes,conflicts}=cloud.queue();
      const warning=changes.length || conflicts.length
        ? 'Existem alterações que ainda não chegaram à nuvem. Sair agora vai apagá-las deste aparelho. Sair mesmo assim?'
        : 'Sair e remover a cópia da conta deste aparelho? Os registros na nuvem e os de visitante serão mantidos.';
      if (!confirm(warning)) return;
      $('logout').disabled=true;
      try { await cloud.logout(); }
      catch { $('logout').disabled=false; feedback('Não foi possível sair. Tente novamente.',true); }
    };
    window.addEventListener('syncstatus',memberStatus);
    memberStatus();
  }
  document.addEventListener('DOMContentLoaded',()=>{
    if (!window.VIVA_CLOUD) {
      lock(true);
      email.disabled=password.disabled=$('reveal').disabled=true;
      return feedback('A sincronização ainda não está disponível nesta versão. Você pode continuar sem conta.',true);
    }
    lock(false);
    if (hash.get('type')==='recovery') resetPassword();
    else if (cloud.user) member();
    else if (hash.has('error')) feedback('O link expirou ou já foi usado. Tente entrar ou solicite outro link.',true);
    else if (hash.get('type')==='signup') feedback('E-mail confirmado. Entre com sua senha.');
    else {
      const action=new URLSearchParams(location.search).get('acao');
      if (action==='entrar') feedback('Sua sessão expirou. Entre na mesma conta para sincronizar os registros pendentes.',true);
      if (action==='confirmar') display('confirm');
      if (action==='recuperar') display('recover');
    }
  });
})();
