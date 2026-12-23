const menu = document.querySelector('.menu');
const copy = document.querySelector('#copy');

const sectionNavLinks = [...document.querySelectorAll('.bar nav a[href^="#"]')]
  .filter(link => link.hash && document.querySelector(link.hash));
const sectionNavTargets = [...new Map(sectionNavLinks.map(link => [
  link.hash,
  document.querySelector(link.hash)
])).entries()];

const pageLinks = [...document.querySelectorAll('.bar nav a[aria-current="page"]')];
let previousSection;
const setCurrentSection = hash => {
  if (hash === previousSection) return;
  previousSection = hash;
  pageLinks.forEach(link => {
    if (hash) link.removeAttribute('aria-current');
    else link.setAttribute('aria-current','page');
  });
  sectionNavLinks.forEach(link => {
    if (link.hash === hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};

let sectionNavFrame;
const updateCurrentSection = () => {
  const marker = Math.max(108, Math.min(window.innerHeight * .3, 220));
  let current = '';
  sectionNavTargets.forEach(([hash, target]) => {
    const box = target.getBoundingClientRect();
    const atEnd = hash === '#lien-he' && window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    if (atEnd || (box.top <= marker && box.bottom > marker)) current = hash;
  });
  setCurrentSection(current);
};

if (sectionNavLinks.length) {
  sectionNavLinks.forEach(link => link.addEventListener('click', () => {
    setCurrentSection(link.hash);
  }));
  window.addEventListener('scroll', () => {
    cancelAnimationFrame(sectionNavFrame);
    sectionNavFrame = requestAnimationFrame(updateCurrentSection);
  }, {passive: true});
  window.addEventListener('resize', updateCurrentSection);
  window.addEventListener('hashchange', updateCurrentSection);
  updateCurrentSection();
}

if (copy) {
  copy.hidden = false;
  copy.onclick = async () => {
    const message = document.querySelector('#mau');
    const status = document.querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(message.textContent);
      status.textContent = document.documentElement.lang === "en" ? "Message copied. Paste it into Zalo or an email." : 'Đã sao chép nội dung. Quý khách có thể dán vào Zalo hoặc email.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(message);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = document.documentElement.lang === "en" ? "Select the message and copy it manually." : 'Hãy chọn Sao chép hoặc nhấn Ctrl+C để lưu đoạn đã chọn.';
    }
  };
}
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

document.querySelectorAll('.open-choice').forEach(link=>link.addEventListener('click',()=>{
  const box=document.getElementById('measurement');
  box.open=true;
  box.querySelector('summary').focus();
}));

document.querySelectorAll('.ta-copy').forEach(button => {
  const en = document.documentElement.lang === 'en';
  const email = button.previousElementSibling;
  const status = button.nextElementSibling;
  button.hidden = false;
  button.title = button.getAttribute('aria-label');
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = en ? 'Address copied' : 'Đã sao chép email';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = en ? 'Copy the selected address' : 'Hãy sao chép địa chỉ đã chọn';
    }
  };
});
