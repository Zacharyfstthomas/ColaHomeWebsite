// Sharing helpers used by the share section and the phone call bar.
//
//  [data-share-button]  Opens the phone's share sheet (Messages, WhatsApp,
//                       Facebook…) where supported. Otherwise it behaves as a
//                       normal link (to the share section).
//  [data-share-native]  Only shown where the share sheet exists.
//  [data-copy]          Copies its value to the clipboard and confirms.

const canShare = typeof navigator.share === 'function';

document.querySelectorAll<HTMLElement>('[data-share-native]').forEach((el) => {
  el.hidden = !canShare;
});

document.querySelectorAll<HTMLElement>('[data-share-button]').forEach((el) => {
  if (!canShare) return;
  el.addEventListener('click', async (event) => {
    event.preventDefault();
    const url = el.dataset.shareUrl || location.href;
    const text = el.dataset.shareText || document.title;
    try {
      await navigator.share({ title: document.title, text, url });
    } catch {
      // Closing the share sheet rejects too; nothing to do.
    }
  });
});

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers / non-secure contexts: fall back to a temporary textarea.
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
  button.hidden = false;
  const label = button.querySelector<HTMLElement>('[data-copy-label]');
  const original = label?.textContent ?? '';
  let timer = 0;
  button.addEventListener('click', async () => {
    const ok = await copy(button.dataset.copy ?? location.href);
    if (!label) return;
    label.textContent = ok ? 'Link copied!' : 'Press and hold to copy';
    button.classList.toggle('is-copied', ok);
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      label.textContent = original;
      button.classList.remove('is-copied');
    }, 2500);
  });
});
