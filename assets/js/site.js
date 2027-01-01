const switcher = document.getElementById('theme');
switcher.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch {}
});
for (const button of document.querySelectorAll('.cite')) {
  button.addEventListener('click', () => {
    const code = document.getElementById(button.getAttribute('aria-controls'));
    code.hidden = !code.hidden;
    button.setAttribute('aria-expanded', String(!code.hidden));
  });
}
const filters = [...document.querySelectorAll('.filters a')];
if (filters.length) {
  const sections = [...document.querySelectorAll('.collection')];
  const oldCategories = {
    '#physics-graphics': '#physics-simulation',
    '#systems-parallel-computing': '#parallel-computing'
  };
  function applyFilter() {
    const hash = oldCategories[location.hash] || location.hash;
    const current = filters.some(link => link.hash === hash) ? hash : '#all';
    for (const link of filters) link.setAttribute('aria-current', String(link.hash === current));
    for (const section of sections) section.hidden = current !== '#all' && current !== '#' + section.id;
  }
  for (const link of filters) link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, '', link.hash);
    applyFilter();
  });
  addEventListener('popstate', applyFilter);
  applyFilter();
}

if (window.katex) {
  for (const el of document.querySelectorAll('.latex')) {
    katex.render(el.textContent.trim(), el, {
      displayMode: el.tagName === 'DIV',
      throwOnError: true,
      output: 'htmlAndMathml'
    });
  }
}
