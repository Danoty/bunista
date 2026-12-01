const library = document.querySelector('main');
const downloadStatus = document.getElementById('download-status');

if (library && downloadStatus && /^https?:$/.test(location.protocol)) {
  const pending = new Set();

  library.addEventListener('click', async event => {
    const link = event.target.closest('a[download]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (pending.has(link)) return;
    pending.add(link);

    const name = link.querySelector(':scope > span')?.textContent.trim() || link.textContent.trim();
    downloadStatus.textContent = 'Preparing ' + name + '…';
    try {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error('Download request failed');

      const file = await response.blob();
      if (await file.slice(0, 5).text() !== '%PDF-') throw new Error('Unexpected download format');
      const url = URL.createObjectURL(new Blob([file], { type: 'application/pdf' }));
      const save = document.createElement('a');
      save.href = url;
      save.download = new URL(link.href).pathname.split('/').pop();
      save.target = '_blank';
      save.rel = 'noopener';
      document.body.append(save);
      save.click();
      save.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      downloadStatus.textContent = 'Download requested for ' + name + '.';
    } catch {
      downloadStatus.textContent = 'Could not download ' + name + '. Check your connection and try again.';
    } finally {
      pending.delete(link);
    }
  });
}

const filter = document.getElementById('find-form');
if (filter) {
  const groups = [...document.querySelectorAll('.download-group')];
  const categories = document.querySelector('nav[aria-label="Download categories"]');
  const result = document.getElementById('filter-result');
  const clear = document.getElementById('clear-form-filter');
  filter.closest('.download-filter').hidden = false;
  filter.value = new URLSearchParams(location.search).get('form') || '';
  function filterDocuments() {
    const terms = filter.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const group of groups) {
      const title = group.querySelector('h2').textContent.toLowerCase();
      const rows = [...group.querySelectorAll('li')];
      for (const row of rows) {
        const text = title + ' ' + row.querySelector('a > span').textContent.toLowerCase();
        row.hidden = !terms.every(term => text.includes(term));
        if (!row.hidden) count++;
      }
      group.hidden = rows.every(row => row.hidden);
    }
    categories.hidden = terms.length > 0;
    clear.hidden = filter.value.length === 0;
    result.textContent = count ? count + (count === 1 ? ' document' : ' documents') : 'No matching documents. Try a different search.';
  }
  filter.addEventListener('input', filterDocuments);
  clear.addEventListener('click', () => {
    filter.value = '';
    filterDocuments();
    filter.focus();
  });
  filterDocuments();
}

