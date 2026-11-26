(() => {
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const matches = (text, query) => normalize(query).split(' ').every(term => normalize(text).includes(term));
  const query = new URLSearchParams(location.search).get('search')?.trim();
  const summary = document.querySelector('#search-summary');
  if (query && summary) {
    const cards = [...document.querySelectorAll('#all-packages .package-card, main .service-card')];
    cards.forEach(card => { card.hidden = !matches(card.textContent, query); });
    summary.textContent = cards.some(card => !card.hidden)
      ? `Showing matches for “${query}”.`
      : `No matches for “${query}”. Call 97010 55516 and our team can help.`;
  }

  const form = document.querySelector('#site-search');
  if (!form) return;
  const input = document.querySelector('#genx-search-input');
  const results = document.querySelector('#search-results');
  const keywords = name => `${name} ${diagnosticAliases.get(name) || ''}`;
  const options = [
    ...appointmentGroups.flatMap(([group, names]) => names.map(name => ({
      name, type: group, terms: keywords(name), field: 'service'
    }))),
    ...PACKAGES.map(pkg => ({
      name: pkg.name, type: 'Health package', terms: `${pkg.name} ${pkg.type} ${pkg.tests.map(keywords).join(' ')}`, field: 'package'
    }))
  ];

  function render() {
    const value = input.value.trim();
    results.replaceChildren();
    results.hidden = value.length < 2 || !normalize(value);
    if (results.hidden) return;
    const hits = options.filter(option => matches(option.terms, value));
    hits.sort((a, b) => Number(matches(b.name, value)) - Number(matches(a.name, value)));
    if (!hits.length) {
      const message = document.createElement('p');
      message.className = 'search-no-results';
      message.textContent = 'No matches. Try another term or request an appointment for an unlisted laboratory test.';
      results.append(message);
    }
    for (const option of hits) {
      const link = document.createElement('a');
      link.href = `index.html?${option.field}=${encodeURIComponent(option.name)}#appointment`;
      const title = document.createElement('b');
      title.textContent = option.name;
      const type = document.createElement('small');
      type.textContent = option.type;
      const label = document.createElement('span');
      label.append(type, title);
      link.append(label);
      results.append(link);
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    render();
  });
  input.addEventListener('input', render);
  document.querySelectorAll('[data-query]').forEach(button => button.addEventListener('click', () => {
    input.value = button.dataset.query;
    render();
    input.focus();
  }));
  document.addEventListener('click', event => {
    if (!event.target.closest('.search-workarea')) results.hidden = true;
  });
})();
