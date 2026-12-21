// Les cinq profils restent accessibles en lecture continue sans JavaScript.
(() => {
  'use strict';
  const profiles = Array.from(document.querySelectorAll('article'));
  const links = Array.from(document.querySelectorAll('.switch a'));
  const nav = document.getElementById('territoire');
  const root = document.documentElement;
  let active = 0;

  function show(index) {
    active = index;
    root.dataset.territory = profiles[index].id;
    document.querySelector('meta[name="theme-color"]').content =
      ['#0b0b0b','#0b1b18','#1c1012','#f3eee3','#121321'][index];
    profiles.forEach((profile, n) => {
      profile.hidden = n !== index;
      if (n === index) links[n].setAttribute('aria-current', 'page');
      else links[n].removeAttribute('aria-current');
    });
    document.title = 'Anthony Pereira — ' + profiles[index].getAttribute('aria-label') + ' · CV 2027';
  }

  function route(initial = false) {
    const id = location.hash.slice(1);
    const index = profiles.findIndex(p => p.id === id);
    const detail = /^(?:selection|competences)-([1-5])$/.exec(id);
    if (!id || index !== -1) {
      show(Math.max(index, 0));
      if (initial || !id) window.scrollTo(0, 0);
      else if (nav.getBoundingClientRect().top < 0) nav.scrollIntoView();
    } else {
      const saved = history.state?.profile;
      show(detail ? Number(detail[1])-1 : (Number.isInteger(saved) && profiles[saved] ? saved : active));
      if (!detail) {
        try { history.replaceState({profile:active}, ''); } catch { /* Aperçu local */ }
      }
      document.getElementById(id)?.scrollIntoView();
    }
  }

  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) {
        try { history.pushState({profile:index}, '', link.hash); }
        catch { location.hash = link.hash; }
      }
      show(index);
      if (nav.getBoundingClientRect().top < 0) nav.scrollIntoView();
    });
    link.addEventListener('keydown', event => {
      const key = event.key;
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(key)) return;
      event.preventDefault();
      const last = links.length - 1;
      const next = key === 'Home' ? 0 : key === 'End' ? last :
        (index + (key === 'ArrowLeft' ? -1 : 1) + links.length) % links.length;
      links[next].focus();
      links[next].click();
    });
  });
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    const fallback = () => {
      const holder = img.parentElement;
      holder.classList.add('alternate');
      holder.dataset.label = holder.classList.contains('frame') ? 'L’Atelier de Tony' : 'Graphikly × IACD';
      img.hidden = true;
    };
    img.addEventListener('error', fallback, {once:true});
    if (img.complete && !img.naturalWidth) fallback();
  });
  window.addEventListener('hashchange', () => route());
  route(true);
})();
