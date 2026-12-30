import { onPageLoad } from './page-lifecycle';

onPageLoad((signal) => {
  if (!navigator.clipboard?.writeText) return;

  document.querySelectorAll<HTMLButtonElement>('[data-uptime-copy]').forEach((button) => {
    const example = button.closest('.uptime-example');
    const code = example?.querySelector('code');
    const status = example?.querySelector('[role="status"]');
    if (!code || !status) return;

    button.hidden = false;
    button.addEventListener('click', async () => {
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(code.textContent ?? '');
        status.textContent = button.dataset.copied ?? '';
      } catch {
        status.textContent = button.dataset.copyFailed ?? '';
      }
    }, { signal });
  });
});
