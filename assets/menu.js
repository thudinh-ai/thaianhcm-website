const menu = document.querySelector('.menu');
const copy = document.querySelector('#copy');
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
