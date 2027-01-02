(function(){
'use strict';
let lang='ru',plan=2;
try{ if(localStorage.getItem('vt-lang')==='en')lang='en' }catch{}
const D={
 'nav.profile':['Профиль','Profile'],'nav.signin':['Войти','Sign in'],'dl.close':['Закрыть','Close'],
 'acct.title':['Вход в аккаунт','Sign in'],'ord.title':['Проверяем оплату…','Checking payment…'],
 'ord.sub':['Обычно это занимает несколько секунд. Не закрывайте страницу.','This usually takes a few seconds. Keep this page open.']
};
function t(key){return D[key]?.[lang==='en'?1:0]||key}
const labels={
  "Возможности": "Features",
  "Замеры": "Benchmarks",
  "Тарифы": "Pricing",
  "Отзывы": "Reviews",
  "Войти": "Sign in",
  "Скачать": "Download",
  "настроенная": "optimized",
  "под игры.": "for gaming.",
  "Управляйте автозагрузкой, обновляйте драйверы и настраивайте игры в одном приложении.": "Manage startup apps, update drivers and configure games in one place.",
  "Скачать бесплатно": "Free download",
  "Без регистрации и подписки": "No account or subscription required",
  "Главная": "Home",
  "Оптимизация": "Optimization",
  "Инструменты": "Tools",
  "До и после оптимизации": "Before and after",
  "Методика замера": "Test methodology",
  "Процессы": "Processes",
  "Службы": "Services",
  "Занято ОЗУ": "RAM in use",
  "МБ": "MB",
  "3 646 → 3 244 МБ": "3,646 → 3,244 MB",
  "FPS в CS2": "CS2 FPS",
  "В пределах погрешности": "Within the margin of error",
  "На тестовом ПК стало меньше фоновых процессов. Заметного прироста FPS в CS2 замеры не показали.": "The test PC ran fewer background processes. We saw no significant FPS increase in CS2.",
  "Возможности VOIDTWEAKS": "VOIDTWEAKS features",
  "От быстрой настройки Windows до профилей для отдельных игр.": "From quick Windows settings to individual game profiles.",
  "Скриншот инструментов": "View tools screenshot",
  "Настройка Windows": "Windows settings",
  "Более 180 твиков реестра и служб. Выберите нужные настройки вручную или начните с готового набора.": "Choose from over 180 registry and service tweaks or start with a preset.",
  "Профили для игр": "Game profiles",
  "Настройте параметры запуска и конфиги CS2, Dota 2 и других игр. Перед применением проверьте выбранные команды.": "Adjust launch options and configs for CS2, Dota 2 and other games. Review the selected commands before applying them.",
  "Диагностика ПК": "PC diagnostics",
  "Проверьте состояние SSD, режим UEFI, Secure Boot и TPM 2.0 перед обновлением системы.": "Check SSD health, UEFI mode, Secure Boot and TPM 2.0 before upgrading your system.",
  "Автозагрузка": "Startup apps",
  "Посмотрите, какие приложения запускаются вместе с Windows, и отключите лишние.": "See what starts with Windows and disable apps you don’t need.",
  "Видеокарта": "Graphics",
  "Настройте параметры NVIDIA и AMD. Для NVIDIA доступна автоматическая установка драйвера.": "Configure NVIDIA and AMD settings. Automatic driver installation is available for NVIDIA.",
  "Прерывания устройств": "Device interrupts",
  "Управляйте режимом MSI и распределением прерываний по ядрам процессора. Для опытных пользователей.": "Manage MSI mode and assign interrupts to CPU cores. For advanced users.",
  "FREE и PRO": "FREE and PRO",
  "Базовые функции бесплатны. PRO оплачивается один раз за выбранный срок.": "Core features are free. Pay once for the selected PRO term.",
  "Месяц": "Month",
  "Полгода": "6 months",
  "Навсегда": "Lifetime",
  "навсегда": "lifetime",
  "Для повседневной настройки системы": "For everyday system settings",
  "180+ твиков Windows": "180+ Windows tweaks",
  "Мониторинг CPU, GPU, памяти и пинга": "CPU, GPU, RAM and ping monitoring",
  "Автозагрузка и очистка системы": "Startup manager and system cleanup",
  "Игровые профили и параметры запуска": "Game profiles and launch options",
  "Все возможности FREE и расширенные настройки": "Everything in FREE plus advanced settings",
  "Управление прерываниями MSI и IRQ": "MSI and IRQ management",
  "Настройки NVIDIA и AMD": "NVIDIA and AMD settings",
  "Дополнительные твики системы": "Extra system tweaks",
  "Бета-версии и приоритетные обновления": "Beta releases and priority updates",
  "Купить PRO": "Get PRO",
  "Без автопродления. Ключ привязывается к аккаунту и одному ПК.": "No automatic renewal. Each key is linked to your account and one PC.",
  "Как активировать": "Activation guide",
  "Частые вопросы": "Common questions",
  "Написать в поддержку": "Contact support",
  "Нужна ли регистрация?": "Do I need an account?",
  "Для FREE достаточно выбрать «Как гость» при запуске. Аккаунт понадобится для покупки PRO и хранения ключа.": "Choose guest mode to use FREE. You need an account to purchase PRO and store your key.",
  "Как вернуть прежние настройки?": "How do I undo changes?",
  "Для поддерживаемых твиков выключите переключатель и нажмите «Применить». Для ряда параметров это вернёт стандартные значения Windows. Перед первой оптимизацией программа предложит создать точку восстановления. Очистку файлов таким способом отменить нельзя.": "For supported tweaks, turn off the switch and click Apply. Some settings revert to Windows defaults. Before the first optimization the app offers to create a restore point. This cannot undo file cleanup.",
  "Что меняется в файлах игр?": "Does the app change game files?",
  "При применении игрового профиля Game Configs может записать выбранные команды в конфигурационный файл игры, например autoexec.cfg для CS2. Перед изменениями сохраните копию своего конфига.": "Game Configs can write selected commands to a configuration file such as autoexec.cfg for CS2. Back up your config before applying a profile.",
  "Что делать, если SmartScreen показал предупреждение?": "What if SmartScreen displays a warning?",
  "Убедитесь, что скачали установщик из GitHub Releases, и сверьте контрольную сумму SHA-256 с опубликованной на сайте. Если есть сомнения, отложите запуск и обратитесь в поддержку.": "Check that the installer came from GitHub Releases and verify its SHA-256 checksum. If in doubt, contact support before running it.",
  "Как перенести PRO на другой компьютер?": "Can I transfer PRO to another computer?",
  "Ключ привязан к оборудованию. Для переноса напишите на": "The license is tied to your hardware. To transfer it, contact",
  "с адреса, указанного в аккаунте.": "from your registered email address.",
  "Контакты": "Contacts",
  "Гайды": "Guides",
  "Обновления": "Releases",
  "Оферта": "Terms",
  "Возврат": "Refunds",
  "Конфиденциальность": "Privacy",
  "Оба замера сделаны на одной установке Windows 11 с Ryzen 5 5600 и GTX 1650. На ПК уже были настроены BIOS и разгон видеокарты в MSI Afterburner.": "We ran both tests on the same Windows 11 installation with a Ryzen 5 5600 and GTX 1650. The PC already had custom BIOS settings and a GPU overclock via MSI Afterburner.",
  "Количество процессов, служб и занятую память измеряли через три минуты после загрузки Windows.": "We measured processes, services and RAM usage three minutes after boot.",
  "В CS2 провели три прогона FPS Benchmark на Dust2 при разрешении 1280 × 960 с PresentMon. Разница в среднем FPS и 1% low укладывается в погрешность.": "We ran three CS2 FPS Benchmark passes on Dust2 at 1280 × 960 using PresentMon. Differences in average FPS and 1% lows were within the margin of error.",
  "Результат зависит от оборудования и исходных настроек.": "Results depend on your hardware and initial settings.",
  "Для установки нужны права администратора и около 250 МБ на диске. В комплект входят .NET 10 и драйвер PawnIO.": "Installation requires administrator privileges and about 250 MB of disk space. Includes .NET 10 and the PawnIO driver.",
  "Перед запуском сверьте контрольную сумму файла.": "Verify the file checksum before running the installer.",
  "Копировать": "Copy",
  "Скачать установщик": "Download installer",
  "Загрузка с GitHub Releases": "Hosted on GitHub Releases",
  "Меню": "Menu",
  "Увеличить скриншот": "Enlarge screenshot",
  "Раздел приложения": "App section",
  "Срок действия PRO": "PRO duration",
  "Закрыть": "Close",
  "Скачать VOIDTWEAKS": "Download VOIDTWEAKS",
  "Галерея VOIDTWEAKS": "VOIDTWEAKS gallery",
  "VOIDTWEAKS — главная": "VOIDTWEAKS — Home",
  "VOIDTWEAKS — оптимизация": "VOIDTWEAKS — Optimization",
  "VOIDTWEAKS — инструменты": "VOIDTWEAKS — Tools"
};

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
all('a[href^="https"]:not(#dlDownload)').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
$('#viewer .row').prepend($('.gallery').cloneNode(true));
let current=0;const shots=all('.screen img');
function show(n){
 current=(n+shots.length)%shots.length;
 shots.forEach((s,i)=>s.classList.toggle('active',i===current));
 all('.gallery').forEach(t=>[...t.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===current)));
 $('#viewer img').src=shots[current].src;$('#viewer img').alt=shots[current].alt;
}
show(0);
all('.gallery').forEach(t=>[...t.children].forEach((b,i)=>b.onclick=()=>show(i)));
document.addEventListener('keydown',e=>{
 if($('#viewer').open||document.activeElement.closest('.gallery,.screen')){
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1))}
 }
 if(e.key==='Escape')menu(false);
});
all('[data-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal());
$('#seeTools').onclick=()=>{show(2);$('#viewer').showModal()};
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}
});
const periods=all('.periods button');
function menu(on){$('#nav').classList.toggle('open',on);$('.menu').setAttribute('aria-expanded',on);$('.menu use').setAttribute('href',on?'#x':'#menu')}
document.addEventListener('click',e=>menu(!!e.target.closest('.menu')&&!$('#nav').classList.contains('open')));

const $$=all;
function closeMenu(){menu(false)}
function updPricing(){
 periods.forEach((b,i)=>b.setAttribute('aria-pressed',plan===i));
 $('#price').textContent=[99,299,499][plan]+' ₽';
 $('#term').textContent=(lang==='ru'?['на месяц','на полгода','навсегда']:['for one month','for six months','lifetime'])[plan];
 $('#buyPro').href='account.html?buy='+PAY_PLANS[plan];
}
periods.forEach((b,i)=>b.onclick=()=>{plan=i;updPricing()});
const translatedNodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){
 const n=walker.currentNode,ru=n.data,k=ru.trim();
 if(Object.hasOwn(labels,k)&&!n.parentElement.closest('.overlay,[data-i18n]')){
   translatedNodes.push([n,ru,ru.replace(k,labels[k])]);
 }
}
const translatedAttrs=[];
for(const attr of ['aria-label','alt']){
 for(const node of all('['+attr+']')){
   const ru=node.getAttribute(attr);
   if(labels[ru])translatedAttrs.push([node,attr,ru,labels[ru]]);
 }
}
function setLang(l){
 lang=l;
 document.documentElement.lang=l;
 const en=l==='en';
 $('#language').textContent=en?'RU':'EN';
 $('#language').ariaLabel=en?'Русский':'English';
 for(const [node,ru,eng] of translatedNodes)node.data=en?eng:ru;
 for(const [node,attr,ru,eng] of translatedAttrs)node.setAttribute(attr,en?eng:ru);
 for(const s of shots)s.src=s.getAttribute('src').replace(/-(ru|en)\.jpg$/,'-'+l+'.jpg');
 show(current);
 all('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
 all('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
 all('[data-i18n-ph]').forEach(el=>el.placeholder=t(el.dataset.i18nPh));
 all('[data-i18n-html]').forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));
 updPricing();
 payPaintAccount();
}
$('#language').onclick=()=>{
 setLang(lang==='ru'?'en':'ru');
 try{localStorage.setItem('vt-lang',lang)}catch{}
};
$('#shaCopy').onclick=async function(){
 const hash=$('#shaVal').textContent;
 try{
  await navigator.clipboard.writeText(hash);
  this.firstChild.data=lang==='ru'?'Скопировано':'Copied';
  setTimeout(()=>this.firstChild.data=lang==='ru'?'Копировать':'Copy',1600);
 }catch{
  const range=document.createRange();
  range.selectNodeContents($('#shaVal'));
  window.getSelection().removeAllRanges();
  window.getSelection().addRange(range);
 }
};
/* ================= toasts ================= */
var toastsEl=$('#toasts');
var TICONS={
 success:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/></svg>',
 info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/></svg>',
 warning:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 21h20L12 3Zm0 7v4m0 3h.01"/></svg>',
 danger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>'
};
function toast(type,msg){
  while(toastsEl.children.length>=4)toastsEl.removeChild(toastsEl.firstChild);
  var el=document.createElement('div');
  el.className='toast '+type;el.setAttribute('role','status');
  el.innerHTML=TICONS[type]+'<span></span>';
  el.lastChild.textContent=msg;
  var kill=function(){if(!el.parentNode)return;el.classList.add('out');setTimeout(function(){el.remove()},260)};
  el.addEventListener('click',kill);
  toastsEl.appendChild(el);
  setTimeout(kill,3600);
}

function trap(e,container){
  var f=container.querySelectorAll('a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])');
  var list=Array.prototype.filter.call(f,function(el){return el.offsetParent!==null});
  if(!list.length)return;
  var first=list[0],last=list[list.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
}
/* ================= account / payments ================= */
var PAY_SB='https://mzkvqlbcrxaibpizuuuk.supabase.co';
var PAY_KEY='sb_publishable_ONhVp8Za-zzwpE7FMp7Nyg_ntPLMYp7';
var PAY_API='https://api.voidtweaks.ru';
var PAY_PLANS=['month','half','forever'];
var PAY_STORE='void-auth-v1';
var PAY_ALT='sb-mzkvqlbcrxaibpizuuuk-auth-token';
var PAY_ORDER='void-order';
var paySession=null,payPendingPlan='',payOrderToken='',payPollTimer=0,payAcctOpener=null,payOrdOpener=null,payIsAdmin=false;

Object.assign(D,{
  "acct.login":["Войти","Sign in"],"acct.register":["Создать аккаунт","Create account"],
  "acct.email":["Почта","Email"],"acct.password":["Пароль","Password"],"acct.password2":["Повторите пароль","Repeat password"],
  "acct.google":["Продолжить с Google","Continue with Google"],
  "acct.or":["или по почте","or use email"],
  "acct.oauthWait":["Переходим к входу…","Redirecting…"],
  "acct.oauthOff":["Этот способ входа пока не подключён. Войдите по email.","This sign-in method is not configured yet. Use email."],
  "acct.oauthErr":["Не удалось открыть вход через соцсеть. Попробуйте ещё раз или войдите по email.","Could not open social sign-in. Try again or use email."],
  "acct.emailPh":["you@voidtweaks.app","you@voidtweaks.app"],"acct.passPh":["••••••••","••••••••"],
  "acct.forgot":["Забыли пароль?","Forgot password?"],"acct.logout":["Выйти","Sign out"],
  "acct.showPass":["Показать пароль","Show password"],"acct.hidePass":["Скрыть пароль","Hide password"],
  "acct.loggingIn":["Входим…","Signing in…"],"acct.creating":["Создаём…","Creating…"],"acct.sending":["Отправляем…","Sending…"],
  "acct.resend":["Не пришло письмо? Отправить ещё раз","Didn't get the email? Send again"],
  "acct.resendWait":["Отправить повторно через {s} с","Send again in {s}s"],
  "acct.terms":["Создавая аккаунт, вы принимаете <a href='offer.html'>оферту</a> и <a href='privacy.html'>политику конфиденциальности</a>.","By creating an account you accept the <a href='offer.html'>offer</a> and <a href='privacy.html'>privacy policy</a>."],
  "acct.bound":["Ключи привязаны к аккаунту","Keys are linked to your account"],
  "acct.myKeys":["Мои ключи","My keys"],"acct.orders":["Заказы","Orders"],
  "acct.admin":["Панель управления","Admin panel"],
  "acct.adminSub":["Пользователи, ключи и заказы","Users, keys and orders"],
  "acct.note":["При активации ключ привязывается к вашему ПК по HWID.","On activation the key is bound to your PC by HWID."],
  "acct.titleLogin":["Вход в аккаунт","Sign in"],"acct.titleReg":["Создать аккаунт","Create account"],
  "acct.sub":["Ключи привязаны к аккаунту и ПК по HWID.","Keys are linked to your account and PC by HWID."],
  "acct.needLogin":["Войдите, чтобы продолжить покупку.","Sign in to continue your purchase."],
  "acct.checkEmail":["Аккаунт создан. Подтвердите email по ссылке из письма, затем войдите.","Account created. Confirm your email, then sign in."],
  "acct.resetSent":["Письмо для сброса отправлено. Проверьте «Входящие» и «Спам».","Password reset email sent. Check your inbox and spam folder."],
  "acct.errEmail":["Введите корректный email.","Enter a valid email."],
  "acct.errCred":["Неверный email или пароль.","Wrong email or password."],
  "acct.errConfirm":["Email ещё не подтверждён. Проверьте почту.","Email is not confirmed yet. Check your inbox."],
  "acct.errExists":["Аккаунт с таким email уже существует.","An account with this email already exists."],
  "acct.errPass":["Пароль слишком короткий — минимум 8 символов.","Password is too short — at least 8 characters."],
  "acct.errMatch":["Пароли не совпадают.","Passwords do not match."],
  "acct.errRate":["Слишком много попыток. Подождите минуту.","Too many attempts. Wait a minute."],
  "acct.errNet":["Не удалось связаться с сервером. Проверьте интернет.","Cannot reach the server. Check your connection."],
  "acct.errLoad":["Не удалось загрузить ключи. Попробуйте ещё раз.","Could not load keys. Try again."],
  "acct.loading":["Загружаем ключи…","Loading keys…"],
  "acct.emptyTitle":["Пока нет ключей","No keys yet"],
  "acct.empty":["Купите PRO — ключ появится здесь и привяжется к аккаунту.","Buy PRO — your key will appear here and bind to your account."],
  "acct.addKey":["Добавить существующий ключ","Add an existing key"],
  "acct.addKeyBtn":["Добавить","Add"],
  "acct.addKeyWait":["Добавляем…","Adding…"],
  "acct.addKeyOk":["Ключ добавлен в профиль.","Key added to your account."],
  "acct.addKeyFormat":["Ключ должен быть в формате XXXX-XXXX-XXXX-XXXX.","Key must be in XXXX-XXXX-XXXX-XXXX format."],
  "acct.addKeyNotFound":["Ключ не найден. Проверьте раскладку и символы.","Key not found. Check the characters."],
  "acct.addKeyClaimed":["Этот ключ уже привязан к другому аккаунту.","This key is already linked to another account."],
  "acct.addKeyBad":["Неверный формат ключа.","Invalid key format."],
  "acct.addKeyErr":["Не удалось добавить ключ. Попробуйте ещё раз.","Could not add the key. Try again."],
  "acct.ordersEmpty":["Заказов пока нет.","No orders yet."],
  "acct.copy":["Скопировать","Copy"],"acct.copied":["Скопировано ✓","Copied ✓"],
  "acct.active":["активен","active"],"acct.inactive":["неактивен","inactive"],
  "acct.expires":["до","until"],"acct.noExpire":["без срока","lifetime"],
  "acct.hwid":["HWID","HWID"],"acct.created":["создан","created"],
  "acct.orderPending":["ожидает","pending"],"acct.orderOk":["оплачен","paid"],"acct.orderBad":["отменён","canceled"],
  "ord.wait":["Проверяем оплату…","Checking payment…"],
  "ord.waitSub":["Обычно это занимает несколько секунд. Не закрывайте страницу.","Usually takes a few seconds. Keep this page open."],
  "ord.done":["Оплата получена","Payment received"],
  "ord.doneSub":["Ключ готов и привязан к аккаунту. Скопируйте его и активируйте в приложении.","Your key is ready and linked to the account. Copy it and activate it in the app."],
  "ord.slow":["Платёж ещё обрабатывается","Payment is still processing"],
  "ord.slowSub":["Если вы уже оплатили, подождите минуту и нажмите «Проверить снова». Ключ не потеряется.","If you already paid, wait a minute and press “Check again”. Your key is safe."],
  "ord.canceled":["Оплата не прошла","Payment did not go through"],
  "ord.canceledSub":["Платёж отменён или истёк, деньги не списаны. Выберите тариф и попробуйте снова.","Payment was canceled or expired and nothing was charged. Pick a plan and try again."],
  "ord.error":["Не удалось подтвердить оплату","Could not confirm payment"],
  "ord.errorSub":["Если деньги списались, напишите в поддержку — ключ выдадут вручную.","If you were charged, contact support and we will issue the key manually."],
  "ord.notFound":["Заказ не найден. Проверьте ссылку или напишите в поддержку.","Order not found. Check the link or contact support."],
  "ord.support":["Оплата прошла, но заказ не подтвердился. Напишите в поддержку.","Payment went through but the order was not confirmed. Contact support."],
  "ord.createErr":["Не удалось создать оплату. Попробуйте через минуту.","Could not create the payment. Try again in a minute."],
  "ord.netErr":["Не удалось связаться с сервером оплаты. Проверьте интернет.","Cannot reach the payment server. Check your connection."],
  "ord.key":["Ваш ключ","Your key"],"ord.copy":["Скопировать ключ","Copy key"],
  "ord.copied":["Скопировано ✓","Copied ✓"],"ord.account":["Мои ключи","My keys"],
  "ord.retry":["Проверить снова","Check again"],"ord.close":["Закрыть","Close"],
  "ab.kicker":["О проекте","About"],
  "ab.title":["Один разработчик.<br><span class='grad'>Без подписок и телеметрии.</span>","One developer.<br><span class='grad'>No subscriptions, no telemetry.</span>"],
  "ab.p1":["VOIDTWEAKS — независимый проект одного разработчика. Приложение отключает телеметрию и лишние службы, применяет безопасные твики для фона и задержек и откатывает любое изменение в один клик. Написано на C# и работает локально: настройки применяются на вашем ПК, а не на сервере.","VOIDTWEAKS is an independent one-developer project. The app disables telemetry and unnecessary services, applies safe background and latency tweaks, and reverts any change in one click. It is written in C# and runs locally: tweaks are applied on your PC, not on a server."],
  "ab.p2":["Сайт открыт без регистрации. Вход нужен только для лицензии PRO: ключ хранится в профиле и привязывается к ПК по HWID. Вход через Google используется только для аутентификации — мы получаем email, имя и фото профиля.","The site is open without registration. Sign-in is only needed for a PRO license: the key is stored in your profile and bound to your PC by HWID. Google Sign-In is used solely for authentication — we receive your email, name and profile picture."],
  "ab.dev":["Разработчик","Developer"],"ab.platform":["Платформа","Platform"],
  "ab.stack":["Стек","Stack"],"ab.support":["Поддержка","Support"],"ab.author":["Виктор Рой","Viktor Roy"],
  "pay.yk":["ЮKassa","YooKassa"],"pay.mir":["МИР","MIR"],"pay.sbp":["СБП","SBP"]
});

function payEsc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function payError(data,fallback){return (data&&(data.error_description||data.msg||data.message||data.error))||fallback||'Ошибка'}
function payJson(res){return res.text().then(function(txt){if(!txt)return null;try{return JSON.parse(txt)}catch(e){return {raw:txt}}})}
function payFetch(url,opts,ms){
  opts=opts||{};
  var ctrl=new AbortController();var timer=setTimeout(function(){ctrl.abort()},ms||20000);
  opts.signal=ctrl.signal;
  return fetch(url,opts).finally(function(){clearTimeout(timer)});
}
function payNormalize(s){
  if(!s||!s.access_token)return null;
  return {access_token:s.access_token,refresh_token:s.refresh_token||'',expires_at:s.expires_at||(Math.floor(Date.now()/1000)+Number(s.expires_in||3600)),user:s.user||null};
}
function payReadKey(key){
  try{var raw=localStorage.getItem(key);if(!raw)return null;return payNormalize(JSON.parse(raw))}catch(e){return null}
}
function payReadSession(){
  var own=payReadKey(PAY_STORE),shared=payReadKey(PAY_ALT);
  if(own&&shared)return (shared.expires_at||0)>(own.expires_at||0)?shared:own;
  return own||shared;
}
function paySaveSession(data){
  var s=payNormalize(data);
  if(!s)return null;
  paySession=s;
  try{localStorage.setItem(PAY_STORE,JSON.stringify(s))}catch(e){}
  // Тот же формат, что у supabase-js на account.html, чтобы вход был общим.
  try{
    localStorage.setItem(PAY_ALT,JSON.stringify({
      access_token:s.access_token,
      token_type:'bearer',
      expires_in:Math.max(60,(s.expires_at||0)-Math.floor(Date.now()/1000)),
      expires_at:s.expires_at,
      refresh_token:s.refresh_token,
      user:s.user
    }));
  }catch(e){}
  return s;
}
function payClearSession(){
  paySession=null;
  try{localStorage.removeItem(PAY_STORE)}catch(e){}
  try{localStorage.removeItem(PAY_ALT)}catch(e){}
  payPaintAccount();
}
function payPaintAccount(){
  var signed=!!(paySession&&paySession.access_token);
  var key=signed?'nav.profile':'nav.signin';
  $$('[data-account-label]').forEach(function(el){
    el.setAttribute('data-i18n',key);
    el.textContent=t(key);
  });
  var btn=$('#navAccountBtn');
  if(btn){
    btn.setAttribute('data-i18n-aria',key);
    btn.setAttribute('aria-label',t(key));
  }
}
function payStoreOrder(token){payOrderToken=token||'';try{if(token)localStorage.setItem(PAY_ORDER,token);else localStorage.removeItem(PAY_ORDER)}catch(e){}}
function payReadOrder(){try{return localStorage.getItem(PAY_ORDER)||''}catch(e){return ''}}

async function paySb(path,body,method,extraHeaders){
  var headers={'apikey':PAY_KEY,'Content-Type':'application/json'};
  if(extraHeaders)Object.assign(headers,extraHeaders);
  var res=await payFetch(PAY_SB+path,{method:method||'POST',headers:headers,body:body?JSON.stringify(body):undefined},30000);
  var data=await payJson(res);
  if(!res.ok)throw new Error(payError(data,'HTTP '+res.status));
  return data;
}
async function payRefreshSession(){
  var cur=payReadSession()||paySession;
  if(!cur||!cur.refresh_token)return null;
  try{
    var data=await paySb('/auth/v1/token?grant_type=refresh_token',{refresh_token:cur.refresh_token});
    return paySaveSession(data);
  }catch(e){payClearSession();return null}
}
async function payGetSession(){
  if(paySession&&paySession.access_token&&paySession.expires_at>Math.floor(Date.now()/1000)+30)return paySession;
  var s=payReadSession();
  if(!s)return null;
  if(s.expires_at>Math.floor(Date.now()/1000)+30){paySession=s;return s}
  paySession=s;
  return await payRefreshSession();
}
async function payLoadUser(){
  var s=await payGetSession();
  if(!s)return null;
  if(s.user&&s.user.email)return s.user;
  try{
    var res=await payFetch(PAY_SB+'/auth/v1/user',{headers:{'apikey':PAY_KEY,'Authorization':'Bearer '+s.access_token}},20000);
    var data=await payJson(res);
    if(!res.ok)throw new Error(payError(data,'HTTP '+res.status));
    s.user={id:data.id,email:data.email};paySaveSession(s);
    return s.user;
  }catch(e){return null}
}
async function payApi(path,opts,ms){
  opts=opts||{};
  var s=await payGetSession();
  if(!s)throw {payAuth:true};
  async function run(token){
    var headers={'Authorization':'Bearer '+token};
    var o={method:opts.method||'GET',headers:headers};
    if(opts.body){headers['Content-Type']='application/json';o.body=typeof opts.body==='string'?opts.body:JSON.stringify(opts.body)}
    var res=await payFetch(PAY_API+path,o,ms||60000);
    return {r:res,d:await payJson(res)};
  }
  var out=await run(s.access_token);
  if(out.r.status===401){
    var fresh=await payRefreshSession();
    if(fresh)out=await run(fresh.access_token);
    else{payClearSession();throw {payAuth:true}}
  }
  return out;
}

function payCleanHash(){
  if(!location.hash||location.hash.length<2)return;
  try{history.replaceState(null,'',location.pathname+(location.search||''))}catch(e){}
}

function paySetMsg(text,kind){
  var box=$('#acctMsg');if(!box)return;
  box.className='acct-msg'+(text?' show '+(kind||'info'):'');
  box.textContent=text||'';
}
function payAddKeyMsg(text,kind){
  var box=$('#acctAddKeyMsg');if(!box)return;
  box.className='acct-msg'+(text?' show '+(kind||'info'):'');
  box.textContent=text||'';
}
function payFormatKeyInput(el){
  var raw=(el.value||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,16);
  var out=raw.replace(/(.{4})(?=.)/g,'$1-');
  if(el.value===out)return;
  var caret=el.selectionStart||0;
  var before=(el.value.slice(0,caret).toUpperCase().match(/[A-Z0-9]/g)||[]).length;
  el.value=out;
  var pos=before+Math.floor(Math.max(0,before-1)/4);
  try{el.setSelectionRange(pos,pos)}catch(e){}
}
function paySetTab(login){
  var lf=$('#acctLoginForm'),rf=$('#acctRegForm'),tl=$('#acctTabLogin'),tr=$('#acctTabReg');
  if(!lf||!rf)return;
  lf.hidden=!login;rf.hidden=login;
  tl.setAttribute('aria-selected',login?'true':'false');
  tr.setAttribute('aria-selected',login?'false':'true');
  $('#acctTitle').textContent=t(login?'acct.titleLogin':'acct.titleReg');
  $('#acctSub').textContent=t('acct.sub');
  paySetMsg('');
}
function payShowAuth(){
  $('#acctAuthView').hidden=false;$('#acctDashView').hidden=true;
  paySetTab(true);
}
function payPlanName(id){
  var ru={month:'1 месяц',half:'6 месяцев',forever:'Навсегда'};
  var en={month:'1 month',half:'6 months',forever:'Lifetime'};
  return (lang==='ru'?ru:en)[id]||id||'—';
}
function payDate(iso){
  if(!iso)return '—';
  try{return new Date(iso).toLocaleDateString(lang==='ru'?'ru-RU':'en-GB')}catch(e){return '—'}
}
function payShowDash(user){
  $('#acctAuthView').hidden=true;$('#acctDashView').hidden=false;
  $('#acctTitle').textContent=t('acct.myKeys');
  $('#acctSub').textContent=t('acct.sub');
  payIsAdmin=false;
  var adminLink=$('#acctAdminLink');if(adminLink)adminLink.hidden=true;
  var email=(user&&user.email)||'—';
  $('#acctEmail').textContent=email;
  $('#acctAvatar').textContent=(email[0]||'V').toUpperCase();
  payAddKeyMsg('');
  payLoadKeys();
}
async function payLoadKeys(){
  var host=$('#acctKeys');if(!host)return;
  host.innerHTML='<div class="acct-empty">'+payEsc(t('acct.loading'))+'</div>';
  try{
    var out=await payApi('/api/account/keys');
    if(!out.r.ok)throw new Error(payError(out.d,t('acct.errLoad')));
    var d=out.d||{};
    var keys=d.licenses||d.keys||[];
    var orders=d.orders||[];
    payIsAdmin=!!d.is_admin;
    var adminLink=$('#acctAdminLink');if(adminLink)adminLink.hidden=!payIsAdmin;
    if(!keys.length){
      host.innerHTML='<div class="acct-empty"><b>'+payEsc(t('acct.emptyTitle'))+'</b>'+payEsc(t('acct.empty'))+'</div>';
    }else{
      host.innerHTML=keys.map(function(k){
        var active=k.is_active!==false&&k.is_active!==0&&k.is_active!=='0';
        var exp=k.expires_at?t('acct.expires')+' '+payDate(k.expires_at):t('acct.noExpire');
        return '<div class="acct-key"><div class="acct-key-top"><div><div class="acct-key-val">'+payEsc(k.license_key||k.key||'—')+'</div><div class="acct-key-plan">'+payEsc(payPlanName(k.plan))+' · '+payEsc(exp)+'</div></div><span class="acct-key-badge '+(active?'ok':'bad')+'">'+payEsc(t(active?'acct.active':'acct.inactive'))+'</span></div><div class="acct-key-meta"><span>'+payEsc(t('acct.hwid'))+'<b title="'+payEsc(k.hwid||'')+'">'+payEsc(k.hwid||'—')+'</b></span><span>'+payEsc(t('acct.created'))+'<b>'+payEsc(payDate(k.created_at))+'</b></span></div><div class="acct-key-foot"><button type="button" data-copy-key="'+payEsc(k.license_key||k.key||'')+'">'+payEsc(t('acct.copy'))+'</button></div></div>';
      }).join('');
    }
    var wrap=$('#acctOrdersWrap');wrap.hidden=!orders.length;
    var addBox=$('#acctAddKeyBox');
    if(addBox&&!keys.length)addBox.open=true;
    if(orders.length){
      $('#acctOrders').innerHTML=orders.slice(0,8).map(function(o){
        var st=o.status||'pending';
        var cls=st==='succeeded'?'ok':st==='pending'?'pending':'';
        var label=st==='succeeded'?t('acct.orderOk'):st==='pending'?t('acct.orderPending'):t('acct.orderBad');
        return '<div class="acct-order"><div><div class="p">'+payEsc(payPlanName(o.plan))+'</div><div class="d">'+payEsc(payDate(o.created_at))+'</div></div><span class="s '+cls+'">'+payEsc(label)+'</span></div>';
      }).join('');
    }
  }catch(e){
    if(e&&e.payAuth){payClearSession();payShowAuth();paySetMsg(t('acct.needLogin'),'info');return}
    host.innerHTML='<div class="acct-empty">'+payEsc(t('acct.errLoad'))+'</div>';
  }
}
async function payOpenAccount(){
  payAcctOpener=document.activeElement;
  $('#acctModal').classList.add('open');document.body.classList.add('locked');
  var s=await payGetSession();
  if(s){
    var u=await payLoadUser();
    payShowDash(u);
  }else{
    payShowAuth();
    if(payPendingPlan)paySetMsg(t('acct.needLogin'),'info');
  }
  setTimeout(function(){var f=$('#acctLoginEmail');if(f&&!$('#acctAuthView').hidden)f.focus()},80);
}
function payOAuth(provider){
  if(!provider)return;
  paySetMsg(t('acct.oauthWait'),'info');
  var base=location.origin+location.pathname;
  if(payPendingPlan)base+='?buy='+encodeURIComponent(payPendingPlan);
  window.vtPkce.start(PAY_SB,provider,base).then(function(url){
    return payFetch(url,{method:'GET',redirect:'manual',cache:'no-store'},15000).then(function(res){
      if(res.type==='opaqueredirect'||res.status===0){location.href=url;return null}
      return payJson(res).then(function(d){throw new Error(payError(d))});
    });
  }).catch(function(e){
    var m=String(e&&e.message||e||'');
    paySetMsg(/not enabled|not found|unsupported provider/i.test(m)?t('acct.oauthOff'):t('acct.oauthErr'),'err');
  });
}
function payCloseAccount(){
  $('#acctModal').classList.remove('open');
  if(!$('#ordModal').classList.contains('open'))document.body.classList.remove('locked');
  if(payAcctOpener&&payAcctOpener.focus)try{payAcctOpener.focus()}catch(e){}
}
function payAfterAuth(){
  payPaintAccount();
  var pendingOrder=payReadOrder();
  if(pendingOrder){
    payCloseAccount();
    payPollOrder(pendingOrder,false);
    return;
  }
  if(payPendingPlan){
    var p=payPendingPlan;payPendingPlan='';
    payCloseAccount();
    payStartCheckout(p);
    return;
  }
  payShowDash(paySession&&paySession.user);
  toast('success',t('acct.bound'));
}

async function payStartCheckout(planId){
  var s=await payGetSession();
  if(!s){
    payPendingPlan=planId;
    await payOpenAccount();
    paySetMsg(t('acct.needLogin'),'info');
    return;
  }
  var btn=$('#buyPro');
  if(btn){btn.dataset.label=btn.innerHTML;btn.innerHTML='<span>…</span>';btn.style.pointerEvents='none'}
  try{
    var out=await payApi('/api/checkout',{method:'POST',body:{plan:planId}},60000);
    if(out.r.status===401){payClearSession();payPendingPlan=planId;await payOpenAccount();paySetMsg(t('acct.needLogin'),'info');return}
    if(!out.r.ok||!out.d||!out.d.url)throw new Error(payError(out.d,t('ord.createErr')));
    if(out.d.token)payStoreOrder(out.d.token);
    location.href=out.d.url;
  }catch(e){
    if(e&&e.payAuth){payPendingPlan=planId;await payOpenAccount();paySetMsg(t('acct.needLogin'),'info');return}
    toast('danger',/abort/i.test(String(e&&e.message))?t('ord.netErr'):t('ord.createErr'));
  }finally{
    if(btn){btn.innerHTML=btn.dataset.label||btn.innerHTML;btn.style.pointerEvents=''}
  }
}

function payOrderIcon(kind){
  var el=$('#ordIcon');if(!el)return;
  el.classList.remove('spin');
  if(kind==='wait'){
    el.classList.add('spin');
    el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.2-8.6"/></svg>';
  }else if(kind==='done'){
    el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12.5 5 5L20 6.5"/></svg>';
  }else{
    el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v5m0 4h.01"/><circle cx="12" cy="12" r="9"/></svg>';
  }
}
function payShowOrder(){
  $('#ordModal').classList.add('open');document.body.classList.add('locked');
  $('#ordKeyWrap').hidden=true;$('#ordErrorWrap').hidden=true;
}
function payOrderWait(){
  payShowOrder();payOrderIcon('wait');
  $('#ordTitle').textContent=t('ord.wait');$('#ordSub').textContent=t('ord.waitSub');
}
function payOrderDone(d){
  payOrderIcon('done');
  $('#ordTitle').textContent=t('ord.done');
  var sub=t('ord.doneSub');
  if(d&&d.plan)sub=payPlanName(d.plan)+' · '+(d.expires_at?t('acct.expires')+' '+payDate(d.expires_at):t('acct.noExpire'))+'. '+sub;
  $('#ordSub').textContent=sub;
  $('#ordKey').textContent=(d&&(d.key||d.license_key))||'—';
  $('#ordKeyWrap').hidden=false;$('#ordErrorWrap').hidden=true;
  payStoreOrder('');
  if($('#acctDashView')&&!$('#acctDashView').hidden)payLoadKeys();
}
function payOrderError(msg,sub){
  payOrderIcon('error');
  $('#ordTitle').textContent=msg||t('ord.error');
  $('#ordSub').textContent=sub||t('ord.errorSub');
  $('#ordKeyWrap').hidden=true;$('#ordErrorWrap').hidden=false;
  $('#ordError').textContent='';
}
async function payPollOrder(token,silent){
  if(!token)return;
  payStoreOrder(token);
  clearTimeout(payPollTimer);
  if(!silent){
    var s=await payGetSession();
    if(!s){
      await payOpenAccount();
      paySetMsg(t('acct.needLogin'),'info');
      return;
    }
    payOrderWait();
  }
  var deadline=Date.now()+30000,netFail=0;
  async function tick(){
    if(Date.now()>deadline){
      if(!silent){payOrderError(t('ord.slow'),t('ord.slowSub'));}
      return;
    }
    try{
      // Ключ по заказу отдаёт только сервер после проверки Supabase-сессии
      // и владельца заказа. Токен из URL сам по себе больше не достаточно.
      var out=await payApi('/api/order?token='+encodeURIComponent(token),{},20000);
      var res=out.r,d=out.d;
      if(res.status===404){if(!silent)payOrderError(t('ord.error'),t('ord.notFound'));return}
      if(res.status===409){if(!silent)payOrderError(t('ord.error'),t('ord.support'));return}
      if(res.status===429||res.status>=500){netFail++;if(netFail>=3){if(!silent)payOrderError(t('ord.slow'),t('ord.slowSub'));return}payPollTimer=setTimeout(tick,3000);return}
      if(d&&d.status==='succeeded'){payOrderDone(d);return}
      if(d&&d.status==='canceled'){if(!silent)payOrderError(t('ord.canceled'),t('ord.canceledSub'));return}
      if(d&&d.status==='error'){if(!silent)payOrderError(t('ord.error'),t('ord.support'));return}
      netFail=0;payPollTimer=setTimeout(tick,3000);
    }catch(e){
      if(e&&e.payAuth){
        if(!silent){payCloseOrder();await payOpenAccount();paySetMsg(t('acct.needLogin'),'info')}
        return;
      }
      netFail++;
      if(netFail>=3){if(!silent)payOrderError(t('ord.error'),t('ord.netErr'));return}
      payPollTimer=setTimeout(tick,3000);
    }
  }
  tick();
}
function payCloseOrder(){
  clearTimeout(payPollTimer);
  $('#ordModal').classList.remove('open');
  if(!$('#acctModal').classList.contains('open'))document.body.classList.remove('locked');
}
function payAuthError(e){
  var m=String(e&&e.message||e||'');
  if(/invalid login credentials/i.test(m))return t('acct.errCred');
  if(/email not confirmed/i.test(m))return t('acct.errConfirm');
  if(/user already registered/i.test(m))return t('acct.errExists');
  if(/password should be/i.test(m))return t('acct.errPass');
  if(/rate limit/i.test(m))return t('acct.errRate');
  if(/failed to fetch|network/i.test(m))return t('acct.errNet');
  return m||t('acct.errNet');
}
function payBtnBusy(btn,busy,label){
  if(!btn)return;
  btn.disabled=!!busy;
  btn.classList.toggle('is-busy',!!busy);
  btn.setAttribute('aria-busy',busy?'true':'false');
  var lab=btn.querySelector('[data-btn-label]');
  if(!lab)return;
  if(busy){btn._idleLabel=lab.textContent;if(label)lab.textContent=label}
  else if(btn._idleLabel){lab.textContent=btn._idleLabel;btn._idleLabel=''}
}
async function payLogin(email,password,btn){
  paySetMsg('');
  payBtnBusy(btn,true,t('acct.loggingIn'));
  try{
    var data=await paySb('/auth/v1/token?grant_type=password',{email:email,password:password});
    paySaveSession(data);await payLoadUser();payAfterAuth();
  }catch(e){paySetMsg(payAuthError(e),'err')}finally{payBtnBusy(btn,false)}
}
async function payRegister(email,password,password2,btn){
  paySetMsg('');
  if(password!==password2){paySetMsg(t('acct.errMatch'),'err');return}
  if(password.length<8){paySetMsg(t('acct.errPass'),'err');return}
  payBtnBusy(btn,true,t('acct.creating'));
  try{
    var dir=location.origin+location.pathname.replace(/[^/]*$/,'');
    var pkce=await window.vtPkce.prepare('signup');
    var data=await paySb('/auth/v1/signup?redirect_to='+encodeURIComponent(dir),{email:email,password:password,code_challenge:pkce.challenge,code_challenge_method:pkce.method});
    if(data&&data.access_token){
      window.vtPkce.clear();
      paySaveSession(data);await payLoadUser();payAfterAuth();
    }else{
      paySetTab(true);
      paySetMsg(t('acct.checkEmail'),'ok');
      var le=$('#acctLoginEmail');if(le)le.value=email;
    }
  }catch(e){paySetMsg(payAuthError(e),'err')}finally{payBtnBusy(btn,false)}
}
var payResetEmail='',payResendTimer=0;
function payArmResend(email){
  payResetEmail=email;
  var b=$('#acctResend');if(!b)return;
  b.hidden=false;
  var left=30;
  clearInterval(payResendTimer);
  function paint(){
    if(left>0){b.textContent=t('acct.resendWait').replace('{s}',left);b.disabled=true}
    else{b.textContent=t('acct.resend');b.disabled=false}
  }
  paint();
  payResendTimer=setInterval(function(){left--;if(left<=0){clearInterval(payResendTimer);payResendTimer=0}paint()},1000);
}
async function payForgot(email,btn){
  email=String(email||'').trim();
  if(!email){paySetMsg(t('acct.errEmail'),'err');var f=$('#acctLoginEmail');if(f)f.focus();return false}
  var forgot=btn?null:$('#acctForgot');
  if(forgot){forgot.disabled=true;forgot.textContent=t('acct.sending')}
  if(btn){btn.disabled=true;btn.textContent=t('acct.sending')}
  try{
    var dir=location.origin+location.pathname.replace(/[^/]*$/,'');
    var pkce=await window.vtPkce.prepare('recovery');
    await paySb('/auth/v1/recover?redirect_to='+encodeURIComponent(dir),{email:email,code_challenge:pkce.challenge,code_challenge_method:pkce.method});
    paySetMsg(t('acct.resetSent'),'ok');
    payArmResend(email);
    return true;
  }catch(e){
    paySetMsg(payAuthError(e),'err');
    if(btn){btn.disabled=false;btn.textContent=t('acct.resend')}
    return false;
  }finally{
    if(forgot){forgot.disabled=false;forgot.textContent=t('acct.forgot')}
  }
}
async function payLogout(){
  var s=await payGetSession();
  if(s&&s.access_token){
    try{await payFetch(PAY_SB+'/auth/v1/logout',{method:'POST',headers:{'apikey':PAY_KEY,'Authorization':'Bearer '+s.access_token}},10000)}catch(e){}
  }
  payClearSession();if($('#acctModal').classList.contains('open'))payCloseAccount();toast('info',t('acct.signedOut'));
}
async function payBoot(){
  payCleanHash();
  var pkce=null;
  try{pkce=await window.vtPkce.callback(PAY_SB,PAY_KEY)}catch(e){}
  if(pkce&&pkce.session)paySaveSession(pkce.session);
  if(pkce&&pkce.kind==='recovery'&&pkce.session){
    location.replace('account.html?recovery=1');
    return;
  }
  await payGetSession();
  payPaintAccount();
  var params=new URLSearchParams(location.search);
  var qOrder=params.get('order');
  if(qOrder){
    payStoreOrder(qOrder);
    // Токен заказа больше не должен оставаться в истории/Referer.
    try{
      var clean=new URL(location.href);
      clean.searchParams.delete('order');
      history.replaceState(null,'',clean.pathname+(clean.search||'')+clean.hash);
    }catch(e){}
    payPollOrder(qOrder);
    return;
  }
  var savedOrder=payReadOrder();
  if(savedOrder)payPollOrder(savedOrder,true);
  var buy=params.get('buy');
  if(buy&&PAY_PLANS.indexOf(buy)>=0){
    plan=PAY_PLANS.indexOf(buy);updPricing();
    if(await payGetSession()){payStartCheckout(buy)}
    else{payPendingPlan=buy;await payOpenAccount();paySetMsg(t('acct.needLogin'),'info')}
    return;
  }
  if(paySession&&paySession.access_token){await payLoadUser()}
  if(pkce&&pkce.session){await payOpenAccount()}
  else if(pkce&&pkce.hadCode&&!pkce.session){toast('danger',t('acct.oauthErr'))}
}

/* account listeners */
$$('[data-open-account]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();closeMenu();payOpenAccount()})});
$$('[data-close-acct]').forEach(function(b){b.addEventListener('click',payCloseAccount)});
$$('[data-close-ord]').forEach(function(b){b.addEventListener('click',payCloseOrder)});
$('#acctModal').addEventListener('click',function(e){if(e.target===$('#acctModal'))payCloseAccount()});
$('#ordModal').addEventListener('click',function(e){if(e.target===$('#ordModal'))payCloseOrder()});
$('#acctTabLogin').addEventListener('click',function(){paySetTab(true)});
$('#acctTabReg').addEventListener('click',function(){paySetTab(false)});
$$('[data-oauth]').forEach(function(b){b.addEventListener('click',function(){payOAuth(b.getAttribute('data-oauth'))})});
$('#acctLoginForm').addEventListener('submit',function(e){
  e.preventDefault();
  payLogin($('#acctLoginEmail').value.trim(),$('#acctLoginPass').value,$('#acctLoginBtn'));
});
$('#acctRegForm').addEventListener('submit',function(e){
  e.preventDefault();
  payRegister($('#acctRegEmail').value.trim(),$('#acctRegPass').value,$('#acctRegPass2').value,$('#acctRegBtn'));
});
$('#acctForgot').addEventListener('click',function(){payForgot($('#acctLoginEmail').value.trim())});
$('#acctResend').addEventListener('click',function(){payForgot(payResetEmail||$('#acctLoginEmail').value.trim(),this)});
$$('[data-eye]').forEach(function(b){b.addEventListener('click',function(){
  var input=$('#'+b.getAttribute('data-eye'));if(!input)return;
  var show=input.type==='password';
  input.type=show?'text':'password';
  b.classList.toggle('is-on',show);
  b.setAttribute('aria-pressed',show?'true':'false');
  b.setAttribute('aria-label',t(show?'acct.hidePass':'acct.showPass'));
  input.focus();
})});
$('#acctLogout').addEventListener('click',payLogout);
$('#acctKeys').addEventListener('click',function(e){
  var b=e.target.closest('[data-copy-key]');if(!b)return;
  var txt=b.getAttribute('data-copy-key')||'';
  var old=b.textContent;
  function ok(){b.textContent=t('acct.copied');setTimeout(function(){b.textContent=old},1600)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok).catch(function(){fallbackCopy(txt);ok()})}
  else{fallbackCopy(txt);ok()}
});
function fallbackCopy(txt){
  try{var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta)}catch(e){}
}
var acctAddKeyInput=$('#acctAddKeyInput');
if(acctAddKeyInput)acctAddKeyInput.addEventListener('input',function(){payFormatKeyInput(this)});
var acctAddKeyForm=$('#acctAddKeyForm');
if(acctAddKeyForm){
  acctAddKeyForm.addEventListener('submit',async function(e){
    e.preventDefault();
    var input=$('#acctAddKeyInput'),btn=$('#acctAddKeyBtn');
    var key=(input.value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
    if(!/^[A-Z0-9]{16}$/.test(key)){
      payAddKeyMsg(t('acct.addKeyFormat'),'err');
      input.focus();
      return;
    }
    key=key.replace(/(.{4})(?=.)/g,'$1-');
    input.value=key;
    btn.disabled=true;
    payAddKeyMsg(t('acct.addKeyWait'),'info');
    try{
      var out=await payApi('/api/account/claim',{method:'POST',body:JSON.stringify({key:key})});
      if(!out.r.ok){
        var code=String((out.d&&(out.d.error||out.d.message))||'');
        var map={not_found:t('acct.addKeyNotFound'),already_claimed:t('acct.addKeyClaimed'),bad_key:t('acct.addKeyBad')};
        throw new Error(map[code]||t('acct.addKeyErr'));
      }
      input.value='';
      payAddKeyMsg(t('acct.addKeyOk'),'ok');
      await payLoadKeys();
    }catch(err){
      if(err&&err.payAuth){payClearSession();payShowAuth();paySetMsg(t('acct.needLogin'),'info');return}
      payAddKeyMsg(String((err&&err.message)||t('acct.addKeyErr')),'err');
    }finally{
      btn.disabled=false;
    }
  });
}
$('#buyPro').addEventListener('click',function(e){e.preventDefault();payStartCheckout(PAY_PLANS[plan])});
$('#ordRetry').addEventListener('click',function(){if(payOrderToken)payPollOrder(payOrderToken)});
$('#ordCopy').addEventListener('click',function(){
  var key=$('#ordKey').textContent||'';var b=this;
  function ok(){b.textContent=t('ord.copied');setTimeout(function(){b.textContent=t('ord.copy')},1600)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(key).then(ok).catch(function(){fallbackCopy(key);ok()})}
  else{fallbackCopy(key);ok()}
});
$('#ordAccount').addEventListener('click',function(){payCloseOrder();payOpenAccount()});
document.addEventListener('keydown',function(e){
  var acct=$('#acctModal').classList.contains('open'),ord=$('#ordModal').classList.contains('open');
  if(e.key==='Escape'){if(ord)payCloseOrder();else if(acct)payCloseAccount();return}
  if(e.key==='Tab'){if(acct)trap(e,$('#acctModal'));else if(ord)trap(e,$('#ordModal'))}
});

/* ================= init ================= */
setLang(lang);
payBoot();

// Keep the installer, version and checksum together if GitHub is unavailable.
async function updateRelease(){
 try{
  const repo='voidtweaksapp/voidtweaks';
  const res=await fetch('https://api.github.com/repos/'+repo+'/releases/latest',{headers:{Accept:'application/vnd.github+json'}});
  if(!res.ok)return;
  const r=await res.json();
  if(!/^v?\d+\.\d+\.\d+$/i.test(r.tag_name)||r.draft||r.prerelease)return;
  const file=r.assets.find(a=>a.name==='VOIDTWEAKSInstaller.exe');
  if(!file||!/^sha256:[a-f0-9]{64}$/i.test(file.digest)||!file.size)return;
  const url='https://github.com/'+repo+'/releases/download/'+r.tag_name+'/'+file.name;
  if(file.browser_download_url!==url)return;
  const v=r.tag_name.replace(/^v/i,'');
  if(v.localeCompare($('[data-ver]').textContent.slice(1),'en',{numeric:true})<0)return;
  $('[data-ver]').textContent='v'+v;
  $('#dlSize').textContent=Math.round(file.size/1048576);
  $('#dlDownload').href=url;
  $('#shaVal').textContent=file.digest.slice(7);
  const ld=$('script[type="application/ld+json"]');
  const data=JSON.parse(ld.textContent);
  data['@graph'][0].softwareVersion=v;
  ld.textContent=JSON.stringify(data);
 }catch{}
}
updateRelease();
})();
