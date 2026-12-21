/* Le contenu reste lisible sans script. Les fragments historiques sont conservés. */
(() => {
  'use strict';
  const root = document.documentElement;
  const tabs = [...document.querySelectorAll('.switch a')];
  const profiles = [...document.querySelectorAll('main article')];
  const perspective = document.getElementById('perspective');
  const focusText = [
    perspective.textContent,
    'En logistique, une consigne imprécise se repère à ses conséquences. En formation, je demande à chaque participant de refaire le geste et de vérifier le résultat.',
    'Mon expérience en entreprise m’a appris à travailler avec des priorités, des interlocuteurs et des délais qui évoluent en cours de projet.',
    'Le dessin précède mon activité de graphiste. En 2024, j’ai donné un espace à cette pratique avec L’Atelier de Tony.',
    'De l’industrie à la création indépendante, j’ai appris à faire circuler une idée entre les personnes qui la proposent, la réalisent et l’utilisent.'
  ];
  const printButton = document.querySelector('.print');
  const competencies = document.querySelector('a[href="#expertise"]');
  const theme = document.querySelector('meta[name="theme-color"]');
  let current = 0;
  function select(index) {
    current = index;
    const profile = profiles[index];
    root.dataset.territory = profile.id;
    profiles.forEach((p,i) => { p.hidden = i !== index; });
    tabs.forEach((link,i) => {
      if (i === index) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    perspective.textContent = focusText[index];
    competencies.hash = 'competences-' + (index + 1);
    document.title = 'Anthony Pereira — ' + profile.getAttribute('aria-label') + ' · CV 2027';
    theme.content = getComputedStyle(root).getPropertyValue('--bg').trim();
  }
  function navigate(initial) {
    const id = location.hash.slice(1);
    const index = profiles.findIndex(p => p.id === id);
    const inner = /^(?:selection|competences)-([1-5])$/.exec(id);
    if (!id || index !== -1) {
      select(Math.max(index,0));
      scrollTo(0,0);
      return;
    }
    const saved = history.state?.territory;
    const wanted = inner ? Number(inner[1])-1 : (Number.isInteger(saved) && profiles[saved] ? saved : current);
    if (initial || wanted !== current) select(wanted);
    const target = document.getElementById(id === 'expertise' ? 'competences-' + (current+1) : id);
    if (!target) return;
    if (saved !== current) {
      try { history.replaceState({territory:current},''); } catch { /* local preview */ }
    }
    target.scrollIntoView({block:'start'});
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('keydown', e => {
      const k=e.key;
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(k)) return;
      e.preventDefault();
      const next = k==='Home' ? 0 : k==='End' ? tabs.length-1 :
        (i + (k==='ArrowLeft' ? -1 : 1) + tabs.length) % tabs.length;
      tabs[next].focus();
      tabs[next].click();
    });
  });
  [...tabs,...document.querySelectorAll('.next')].forEach(tab => {
    const i = profiles.findIndex(p => '#' + p.id === tab.hash);
    tab.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      if (location.hash !== tab.hash) {
        try { history.pushState({territory:i},'',tab.hash); }
        catch { location.hash = tab.hash; return; }
      }
      navigate(false);
      tabs[i].focus({preventScroll:true});
    });
  });
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    const fallback = () => {
      const art=img.parentElement;
      art.dataset.caption=img.alt;
      art.classList.add('missing');
      img.hidden=true;
    };
    img.addEventListener('error',fallback,{once:true});
    if (img.complete && !img.naturalWidth) fallback();
  });
  addEventListener('hashchange',() => navigate(false));
  printButton.addEventListener('click',() => window.print());
  printButton.hidden=false;
  navigate(true);
})();
