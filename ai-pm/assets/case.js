(function () {
  // fade-in on scroll
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, d = +el.dataset.delay || 0;
      setTimeout(function () { el.classList.add('in'); }, d);
      obs.unobserve(el);
    });
  }, { rootMargin: '40px' });
  document.querySelectorAll('.fade-in').forEach(function (el) { obs.observe(el); });

  // language switch, shared with the homepage
  function setLang(l) {
    var zh = l === 'zh';
    document.documentElement.lang = zh ? 'zh' : 'en';
    document.querySelectorAll('[data-zh]').forEach(function (el) { el.innerHTML = zh ? el.dataset.zh : el.dataset.en; });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    try { localStorage.setItem('kq-ai-lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  var saved = null; try { saved = localStorage.getItem('kq-ai-lang'); } catch (e) {}
  if (saved !== 'en') setLang('zh');
})();
