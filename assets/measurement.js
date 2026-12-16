(() => {
  const key = 'thaian.measurement.v1';
  const panel = document.querySelector('#measurement');
  const message = panel.querySelector('[role=status]');
  const pages = ['/', '/index.html', '/thanh-lap.html', '/thay-doi.html', '/tu-van-dau-tu.html', '/von-nuoc-ngoai.html', '/dieu-chinh.html', '/chinh-sach-bao-mat.html', '/dieu-khoan-su-dung.html'];
  pages.push('/kien-thuc.html', '/thanh-lap-cong-ty-von-nuoc-ngoai-can-chuan-bi-gi.html', '/chuan-bi-thanh-lap-cong-ty.html', '/thay-doi-giay-chung-nhan-dang-ky-doanh-nghiep.html', '/dau-tu-vao-viet-nam.html', '/investing-in-vietnam.html');
  const path = location.pathname === '/index.html' ? '/' : pages.includes(location.pathname + '.html') ? location.pathname + '.html' : location.pathname;
  let enabled = false, sent = false;
  const id = 'G-QV5BRPTD34';
  const disabled = 'ga-disable-' + id;
  let configured = false;
  function tag() { window.dataLayer.push(arguments); }
  function report({detail}) {
    if (!enabled || location.origin !== 'https://thaianhcm.com') return;
    if (!configured) {
      configured = true;
      window.dataLayer = window.dataLayer || [];
      tag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied',
        ad_personalization:'denied', ad_user_data:'denied'});
      tag('js', new Date());
      let source = '';
      try { source = new URL(document.referrer).origin; } catch {}
      tag('config', id, {send_page_view:true, page_location:location.origin + path,
        page_referrer:source, allow_google_signals:false, allow_ad_personalization_signals:false});
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.appendChild(script);
    }
    if (detail.name === 'contact_click' && ['phone','zalo','email'].includes(detail.channel))
      tag('event','contact_click',{send_to:id,method:detail.channel});
  }
  document.addEventListener('thaian:measure',report);
  function signal(name, channel) {
    if (!enabled || !pages.includes(path)) return;
    const detail = { name, page: path };
    if (channel) detail.channel = channel;
    document.dispatchEvent(new CustomEvent('thaian:measure', { detail }));
  }
  function set(value) {
    enabled = value === 'yes';
    window[disabled] = !enabled;
    if (!enabled && configured) {
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        for (const domain of ['', '; Domain=thaianhcm.com'])
          document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
    message.textContent = enabled ? 'Quý khách đã đồng ý đo lường.' : 'Đo lường đang tắt.';
    if (enabled && !sent) { signal('page_view'); sent = true; }
  }
  try { set(localStorage.getItem(key)); } catch { set('no'); }
  panel.querySelectorAll('button').forEach(button => button.onclick = () => {
    set(button.value);
    try { localStorage.setItem(key, button.value); }
    catch { message.textContent += ' Trình duyệt không lưu được lựa chọn cho lần sau.'; }
  });
  window.addEventListener('storage', e => { if (!e.key || e.key === key) set(e.newValue); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    const channel = a.protocol === 'tel:' ? 'phone' : a.protocol === 'mailto:' ? 'email' :
      a.origin === 'https://zalo.me' ? 'zalo' : null;
    if (channel) signal('contact_click', channel);
  });
})();
