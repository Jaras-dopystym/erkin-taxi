// ─── Настройки сайта ───
// Ссылка на Google Play уже правильная.
// App Store: впиши Apple ID приложения (App Store Connect → Информация о приложении → Apple ID)
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.dopustim.taxiapp';
const APP_STORE_ID = ''; // например '6741234567'

// ─── Язык: ?lang=kk в адресе → сохранённый выбор → язык телефона ───
(function () {
  const html = document.documentElement;
  const fromUrl = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('erkin_lang'); } catch (_) {}
  const phone = (navigator.language || '').toLowerCase().startsWith('kk') ? 'kk' : 'ru';
  let lang = ['ru', 'kk'].includes(fromUrl) ? fromUrl : saved || phone;

  function apply(l) {
    lang = l;
    html.dataset.lang = l;
    html.lang = l;
    document.querySelectorAll('.lang button').forEach(b =>
      b.setAttribute('aria-pressed', String(b.dataset.set === l)));
    const t = document.querySelector('title[data-ru]');
    if (t) document.title = t.dataset[l];
    try { localStorage.setItem('erkin_lang', l); } catch (_) {}
  }
  apply(lang);

  document.addEventListener('click', e => {
    const b = e.target.closest('.lang button');
    if (b) apply(b.dataset.set);
  });

  // Ссылки на магазины
  document.querySelectorAll('[data-store="play"]').forEach(a => { a.href = PLAY_URL; });
  document.querySelectorAll('[data-store="ios"]').forEach(a => {
    if (APP_STORE_ID) a.href = 'https://apps.apple.com/kz/app/id' + APP_STORE_ID;
    else a.classList.add('soon');
  });

  // Линия под шапкой при прокрутке
  const top = document.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
