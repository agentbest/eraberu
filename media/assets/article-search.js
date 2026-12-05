(() => {
  const form = document.getElementById('f');
  const input = document.getElementById('q');
  const category = document.getElementById('search-category');
  const status = document.getElementById('status');
  const list = document.getElementById('results');
  const more = document.getElementById('more');
  const categories = Array.from(category.options).slice(1).map(option => option.value);
  const pageSize = 30;
  const japanese = new Intl.Collator('ja');
  let pendingIndex;
  let timer;
  let request = 0;
  let hits = [];
  let shown = 0;
  let resultLabel = '';

  function normalize(value = '') {
    return (value || '').normalize('NFKC').toLowerCase()
      .replace(/[ァ-ヶ]/g, char => String.fromCharCode(char.charCodeAt(0) - 0x60))
      .replace(/[・\s.,_‐‑‒–—―ー-]/g, '');
  }

  function loadIndex() {
    if (!pendingIndex) {
      pendingIndex = fetch('/media/search.json').then(response => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      }).then(raw => raw.i.map(([slug, title, description, pillar, hub, topic, tags, cover]) => {
        const pillarName = raw.p[pillar];
        const hubName = raw.h[hub];
        return {
          slug, title, description, pillar, pillarName, hubName, cover,
          fields: [title, topic, hubName + pillarName, (tags || []).map(i => raw.g[i]).join(' '), description + slug].map(normalize),
        };
      })).catch(error => {
        pendingIndex = undefined;
        throw error;
      });
    }
    return pendingIndex;
  }

  function card(article) {
    const li = document.createElement('li');
    function element(parent, tag, className, value) {
      const node = document.createElement(tag);
      node.className = className;
      if (value) node.textContent = value;
      parent.append(node);
      return node;
    }
    const link = element(li, 'a', '');
    link.href = '/media/' + encodeURIComponent(article.slug) + '/';
    const thumb = element(link, 'span', 'th th--image th--search');
    thumb.setAttribute('aria-hidden', 'true');
    const image = element(thumb, 'img', 'th__image');
    image.src = article.cover;
    image.alt = '';
    image.width = 1536;
    image.height = 1024;
    image.loading = 'lazy';
    image.decoding = 'async';
    const copy = element(link, 'span', 'art__copy');
    element(copy, 'span', 'art__t', article.title);
    element(copy, 'span', 'art__d', article.description);
    const meta = element(copy, 'span', 'art__m');
    element(meta, 'span', 'chip chip--p', article.pillarName);
    element(meta, 'span', 'chip', article.hubName);
    return li;
  }

  function appendPage(moveFocus) {
    const cards = hits.slice(shown, shown + pageSize).map(card);
    list.append(...cards);
    shown += cards.length;
    more.hidden = shown >= hits.length;
    status.textContent = resultLabel + '：' + hits.length + '件（' + shown + '件を表示）';
    if (moveFocus && cards.length) cards[0].querySelector('a').focus();
  }

  async function search() {
    const id = ++request;
    const query = input.value.trim();
    const scope = category.value;
    const terms = [...new Set(query.normalize('NFKC').split(/[\s,、]+/).map(normalize).filter(Boolean))];
    const url = new URL(location.href);
    for (const [key, value] of [['q', query], ['category', scope]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(null, '', url);
    list.replaceChildren();
    hits = [];
    shown = 0;
    more.hidden = true;
    if (!terms.length && !scope) {
      status.textContent = '検索語を入力するか、カテゴリを選んでください。';
      return;
    }
    status.textContent = '検索中…';
    try {
      const articles = await loadIndex();
      if (id !== request) return;
      const weights = [30, 24, 20, 14, 8];
      const matches = [];
      for (const article of articles) {
        if (scope && categories[article.pillar] !== scope) continue;
        const strengths = terms.map(term => article.fields.findIndex(field => field.includes(term)));
        if (strengths.includes(-1)) continue;
        matches.push({article, score: strengths.reduce((sum, index) => sum + weights[index], 0)});
      }
      matches.sort((a,b) => b.score - a.score || japanese.compare(a.article.title,b.article.title));
      hits = matches.map(match => match.article);
      const label = scope ? category.selectedOptions[0].textContent : '';
      resultLabel = query ? '「' + query + '」の検索結果' + (label ? '（' + label + '）' : '') : label + 'の記事';
      if (hits.length) appendPage(false);
      else status.textContent = resultLabel + '：0件。検索語を短くするか、カテゴリを変更してください。';
    } catch {
      if (id === request) status.textContent = '検索データを読み込めませんでした。「検索」を押して再試行できます。';
    }
  }

  function scheduleSearch() {
    clearTimeout(timer);
    ++request;
    timer = setTimeout(search, 180);
  }
  input.addEventListener('input', event => { if (!event.isComposing) scheduleSearch(); });
  input.addEventListener('compositionend', scheduleSearch);
  category.addEventListener('change', () => { clearTimeout(timer); search(); });
  form.addEventListener('submit', event => { event.preventDefault(); clearTimeout(timer); search(); });
  more.addEventListener('click', () => appendPage(true));
  window.addEventListener('pageshow', () => {
    const params = new URLSearchParams(location.search);
    input.value = params.get('q') || '';
    const scope = params.get('category');
    category.value = categories.includes(scope) ? scope : '';
    if (input.value || category.value) search();
  });
})();
