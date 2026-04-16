document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('input[name="q"]');
  const results = document.querySelector('.predictive-results');

  if (!input || !results) return;

  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      const query = input.value.trim();
      if (!query) {
        results.innerHTML = '';
        return;
      }
      fetch(`/search/suggest.json?q=${encodeURIComponent(query)}&resources[type]=product,article,page`)
        .then((response) => response.json())
        .then((data) => {
          const suggestions = data.resources.results.products.concat(data.resources.results.articles || []);
          results.innerHTML = suggestions.slice(0, 5).map((item) => `<li><a href="${item.url}">${item.title}</a></li>`).join('');
        });
    }, 250);
  });
});
