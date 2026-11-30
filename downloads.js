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
