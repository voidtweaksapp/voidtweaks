(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const filters = [...document.querySelectorAll('.topics button')];
  const query = $('#query');
  const storageKey = 'void-guide-bookmarks-v1';
  const normalize = s => s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim();
  const guides = [...document.querySelectorAll('.entry')].map(entry => ({
    entry,
    link: entry.querySelector('h2 a').getAttribute('href'),
    title: entry.querySelector('h2').textContent,
    button: entry.querySelector('.save'),
    index: normalize([...entry.querySelectorAll('.topic,h2,p')].map(el=>el.textContent).join(' ') + ' ' + entry.dataset.tags + (entry.classList.contains('start') ? ' с чего начать' : '')),
    featured: entry.classList.contains('start')
  }));
  function readSaved() {
    try {
      const paths = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return new Set(guides.filter(g => Array.isArray(paths) && paths.includes(g.link)).map(g => g.link));
    } catch { return new Set(); }
  }
  let saved = readSaved();
  let active = 'all';
  let timer;
  function notify(message) {
    clearTimeout(timer);
    $('#notice').textContent = message;
    timer = setTimeout(() => { $('#notice').textContent = ''; }, 2300);
  }
  function refresh() {
    const words = normalize(query.value).split(' ').filter(Boolean);
    const everything = active === 'all' && !query.value.trim();
    let count = 0;
    for (const g of guides) {
      const marked = saved.has(g.link);
      const topicMatches = active === 'saved' ? marked : active === 'all' || g.entry.dataset.topic === active;
      const visible = topicMatches && words.every(word => g.index.includes(word));
      g.entry.hidden = !visible;
      g.entry.classList.toggle('start',g.featured && everything);
      g.button.setAttribute('aria-pressed',String(marked));
      g.button.title = marked ? 'Убрать из сохранённых' : 'Сохранить в этом браузере';
      g.button.setAttribute('aria-label',g.button.title + ' · ' + g.title);
      if (visible) count++;
    }
    filters.forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.topic === active)));
    $('#savedCount').textContent = saved.size;
    $('#summary').hidden = everything;
    $('#found').textContent = 'Найдено: ' + count;
    $('#empty').hidden = count !== 0;
    if (!count) {
      const noSaved = active === 'saved' && !saved.size;
      $('#empty h2').textContent = noSaved ? 'Нет сохранённых гайдов' : 'Ничего не найдено';
      $('#empty p').textContent = noSaved ? 'Нажмите на закладку в карточке, чтобы сохранить статью в этом браузере.' : 'Попробуйте другое слово или выберите все темы.';
    }
    try { history.replaceState({topic:active,query:query.value},''); } catch {}
  }
  function reset() {
    query.value = '';
    active = 'all';
    refresh();
    query.focus({preventScroll:true});
  }
  for(const g of guides) {
    g.button.hidden = false;
    g.button.addEventListener('click',() => {
      const remove = saved.has(g.link);
      if (remove) saved.delete(g.link);
      else saved.add(g.link);
      try {
        localStorage.setItem(storageKey,JSON.stringify([...saved]));
        notify(remove ? 'Гайд удалён из сохранённых' : 'Гайд сохранён в этом браузере');
      } catch { notify('Изменения закладок доступны только до перезагрузки страницы'); }
      refresh();
      if (g.entry.hidden) $('.topics [aria-pressed=true]').focus({preventScroll:true});
    });
  }
  filters.forEach(btn => btn.addEventListener('click', () => {active = btn.dataset.topic;refresh();}));
  query.addEventListener('input',refresh);
  $('#reset').onclick = reset;
  $('#empty button').onclick = reset;
  document.addEventListener('keydown',e => {
    if (e.key === '/' && e.target !== query && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      query.focus();
    }
    if (e.key === 'Escape') menu(false);
  });
  const menu = open => {
    $('#nav').classList.toggle('open',open);
    $('.menu').setAttribute('aria-expanded',String(open));
    $('.menu use').setAttribute('href',open ? '#x' : '#menu');
  };
  document.addEventListener('click',e=>menu(!!e.target.closest('.menu') && !$('#nav').classList.contains('open')));

  window.addEventListener('storage',e=>{if(e.key === storageKey || e.key === null){saved = readSaved();refresh();}});
  window.addEventListener('pageshow',e=>{if(e.persisted){saved = readSaved();refresh();}});
  if (filters.some(b=>b.dataset.topic === history.state?.topic)) active = history.state.topic;
  query.value = history.state?.query || '';
  $('.topics').hidden = $('.finder').hidden = false;
  $('#year').textContent = new Date().getFullYear();
  refresh();
})();
