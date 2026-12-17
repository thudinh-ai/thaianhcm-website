(async () => {
  const path = location.pathname;
  const explicit = path.match(/^\/(en|vi)(?:\/|$)/i)?.[1]?.toLowerCase();
  const english = explicit ? explicit === 'en' : /^en\b/i.test(navigator.language);
  if (english && !/^\/404(?:\.html)?\/?$/.test(path)) {
    try {
      const response = await fetch('/not-found.html', {signal: AbortSignal.timeout(5000)});
      if (response.ok) {
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (page.documentElement.lang === 'en' && page.querySelector('main h1')) {
          page.body.querySelectorAll('script').forEach(el => el.remove());
          for (const el of page.body.querySelectorAll('[href],[src]')) {
            const attr = el.hasAttribute('href') ? 'href' : 'src';
            const value = el.getAttribute(attr);
            if (/^[\w-]+(?:\.html|\/)/.test(value)) el.setAttribute(attr, '/' + value);
          }
          document.documentElement.lang = 'en';
          document.title = page.title;
          document.body.replaceWith(page.body);
        }
      }
    } catch { /* The original Vietnamese page remains usable offline. */ }
  }
  for (const src of ['/assets/menu.js','/assets/measurement.js']) {
    const script = document.createElement('script');
    script.src = src;
    document.body.append(script);
  }
})();
