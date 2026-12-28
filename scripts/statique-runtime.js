// Native menu controller for the standalone export; no React runtime required.
(() => {
  const toggle = document.getElementById('menu-toggle');
  const header = document.querySelector('.site-header');
  const desktop = document.querySelector('.desktop-nav');
  if (!toggle || !header || !desktop) return;
  const menuIcon = toggle.innerHTML;
  const closeIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const nav = document.createElement('nav');
  nav.id = 'mobile-navigation';
  nav.className = 'mobile-nav';
  nav.setAttribute('aria-label', 'Navigation mobile');
  for (const link of desktop.querySelectorAll('a')) nav.append(link.cloneNode(true));
  const contact = header.querySelector('.header-contact');
  if (contact) nav.append(contact.cloneNode(true));
  let open = false;
  function setOpen(value) {
    open = value;
    toggle.setAttribute('aria-expanded', String(value));
    toggle.setAttribute('aria-label', value ? 'Fermer le menu' : 'Ouvrir le menu');
    toggle.innerHTML = value ? closeIcon : menuIcon;
    if (value) header.append(nav); else nav.remove();
  }
  toggle.addEventListener('click', () => setOpen(!open));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.focus(); }
  });
})();
