document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-quick-add]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      fetch('/cart/add.js', { method: 'POST', body: formData, headers: { Accept: 'application/json' }})
        .then((response) => response.json())
        .then((item) => {
          const toast = document.createElement('div');
          toast.className = 'glass-panel toast-message';
          toast.textContent = `Added ${item.product_title} to cart`;
          document.body.appendChild(toast);
          setTimeout(() => toast.remove(), 3200);
        })
        .catch(() => {
          const toast = document.createElement('div');
          toast.className = 'glass-panel toast-message';
          toast.textContent = 'Unable to add item to cart';
          document.body.appendChild(toast);
          setTimeout(() => toast.remove(), 3200);
        });
    });
  });
});
