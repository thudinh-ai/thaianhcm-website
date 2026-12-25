// Chuyển động khi cuộn, bóng thanh đầu trang, thu gọn câu chuyện trên điện thoại.
// Không có mã này trang vẫn hiện đủ nội dung.
(() => {
  const root = document.documentElement;
  const en = root.lang === 'en';
  const header = document.querySelector('body > header');

  if (header) {
    const mark = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', mark, {passive: true});
    mark();
  }

  // Câu chuyện Thái An: trên điện thoại chỉ hiện phần đầu, bấm để đọc tiếp.
  const story = document.querySelector('#ve-thai-an .about > div');
  if (story && window.matchMedia('(max-width:760px)').matches && story.scrollHeight > 900) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ta-fold-btn';
    button.textContent = en ? 'Continue reading' : 'Đọc tiếp câu chuyện';
    button.setAttribute('aria-expanded', 'false');
    // Gói phần chữ vào một khung riêng để nút nằm ngay dưới phần chữ.
    const inner = document.createElement('div');
    inner.className = 'ta-fold';
    inner.append(...story.childNodes);
    story.append(inner, button);
    const open = () => {
      inner.classList.remove('ta-fold');
      button.remove();
    };
    button.addEventListener('click', open);
    // Khách dùng bàn phím đi tới liên kết bên trong thì mở sẵn.
    inner.addEventListener('focusin', open);
  }

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) return;

  const groups = [
    '#dich-vu > .eyebrow, #dich-vu > h2',
    '#dich-vu article',
    '#dich-vu .ta-nudge',
    '#cach-lam-viec .eyebrow, #cach-lam-viec h2',
    '.ta-steps li',
    '#ve-thai-an .portrait, #ve-thai-an .about > div',
    '.glinks .eyebrow, .glinks h2',
    '.gcard',
    '.story-link',
    '.faq > div:first-child',
    '.faq details',
    '.detail .guide article > h2, .detail .guide article > ol, .detail .guide article > ul, .detail .guide article > p',
    '.scope > div',
    '.digital-grid > *, .dx-grid > *'
  ];
  const fold = window.innerHeight * 0.92;
  const items = [];
  groups.forEach(selector => {
    let index = 0;
    let lastParent;
    document.querySelectorAll(selector).forEach(element => {
      // Phần đã nằm trong màn hình đầu thì để nguyên, tránh nháy.
      if (element.getBoundingClientRect().top < fold) return;
      if (element.parentElement !== lastParent) { index = 0; lastParent = element.parentElement; }
      element.classList.add('ta-reveal');
      if (index) element.classList.add('ta-d' + Math.min(index, 4));
      index += 1;
      items.push(element);
    });
  });
  if (!items.length) return;
  root.classList.add('ta-js');
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('ta-in');
      watcher.unobserve(entry.target);
    });
  }, {rootMargin: '0px 0px -8% 0px', threshold: 0.08});
  items.forEach(element => watcher.observe(element));
  // Khách nhảy thẳng tới một mục (liên kết #) hoặc in trang: hiện hết.
  const showAll = () => items.forEach(element => element.classList.add('ta-in'));
  window.addEventListener('beforeprint', showAll);
  window.addEventListener('hashchange', () => setTimeout(showAll, 50));
})();
