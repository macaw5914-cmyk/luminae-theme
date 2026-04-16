document.addEventListener('DOMContentLoaded', () => {
  const openButtons = document.querySelectorAll('[data-open-cart]');
  const drawer = document.querySelector('.cart-drawer');
  const closeButton = document.querySelector('[data-close-cart]');

  const toggleDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  };

  openButtons.forEach((button) => button.addEventListener('click', () => toggleDrawer(true)));
  if (closeButton) closeButton.addEventListener('click', () => toggleDrawer(false));

  document.addEventListener('keyup', (event) => {
    if (event.key === 'Escape') toggleDrawer(false);
  });
});
