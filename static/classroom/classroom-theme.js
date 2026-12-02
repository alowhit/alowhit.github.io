(() => {
  const scheme = window.matchMedia('(prefers-color-scheme: dark)');
  function apply() {
    let saved;
    try { saved = localStorage.getItem('appearance'); } catch {}
    document.documentElement.classList.toggle('dark', saved ? saved === 'dark' : scheme.matches);
  }
  apply();
  scheme.addEventListener('change', apply);
  window.addEventListener('storage', apply);
})();