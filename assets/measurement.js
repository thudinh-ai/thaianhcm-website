(() => {
  const key = 'thaian.measurement.v1';
  const panel = document.querySelector('#measurement');
  const message = panel.querySelector('[role=status]');
  const pages = ['/', '/index.html', '/thanh-lap.html', '/thay-doi.html', '/tu-van-dau-tu.html', '/von-nuoc-ngoai.html', '/dieu-chinh.html', '/chinh-sach-bao-mat.html', '/dieu-khoan-su-dung.html'];
  pages.push('/tap-chi-thai-an.html', '/thai-an-magazine.html', '/kien-thuc.html', '/thanh-lap-cong-ty-von-nuoc-ngoai-can-chuan-bi-gi.html', '/chuan-bi-thanh-lap-cong-ty.html', '/thay-doi-giay-chung-nhan-dang-ky-doanh-nghiep.html', '/dau-tu-vao-viet-nam.html', '/chuyen-cai-ten.html', '/the-story-of-a-name.html', '/mien-dat-hua.html', '/a-promised-land.html', '/investing-in-vietnam.html');
  pages.push(...["/privacy.html","/starting-a-company-in-vietnam.html","/investing-in-vietnam.html","/investment-project-amendments.html","/terms.html","/home.html","/guides.html","/foreign-investor-checklist.html","/company-formation.html","/enterprise-registration-certificate.html","/business-registration-changes.html","/investment-advisory.html","/foreign-invested-company.html"]);
  pages.push('/chuyen-doi-so-doanh-nghiep.html', '/digital-transformation.html');
  const path = location.pathname === '/index.html' ? '/' : pages.includes(location.pathname + '.html') ? location.pathname + '.html' : location.pathname;
  const en = document.documentElement.lang === 'en';
  const notice = document.createElement('section');
  notice.className = 'analytics-choice';
  notice.hidden = true;
  notice.setAttribute('aria-label', en ? 'Analytics preferences' : 'Lựa chọn đo lường');
  const copy = document.createElement('p');
  copy.textContent = en
    ? 'Allow Google Analytics cookies to count page views and contact clicks? '
    : 'Cho phép dùng cookie Google Analytics để đếm lượt xem trang và lượt bấm liên hệ? ';
  const policy = document.createElement('a');
  policy.href = en ? '/privacy.html' : '/chinh-sach-bao-mat.html';
  policy.textContent = en ? 'Privacy policy' : 'Chính sách bảo mật';
  copy.append(policy);
  const actions = document.createElement('div');
  for (const value of ['no', 'yes']) {
    const button = document.createElement('button');
    button.type = 'button';
    button.value = value;
    button.textContent = value === 'yes' ? (en ? 'Accept' : 'Đồng ý') : (en ? 'Decline' : 'Từ chối');
    actions.append(button);
  }
  notice.append(copy, actions);
  document.body.append(notice);
  function reserveSpace() {
    document.documentElement.style.setProperty('--choice-height', notice.offsetHeight + 'px');
  }
  if (window.ResizeObserver) new ResizeObserver(reserveSpace).observe(notice);
  else window.addEventListener('resize', reserveSpace);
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
    if (detail.name === 'contact_click' && ['phone','zalo','email','whatsapp','messenger','line'].includes(detail.channel))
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
    notice.hidden = !pages.includes(path) || value === 'yes' || value === 'no';
    reserveSpace();
    enabled = value === 'yes';
    window[disabled] = !enabled;
    if (!enabled && configured) {
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        for (const domain of ['', '; Domain=thaianhcm.com'])
          document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
    message.textContent = en ? (enabled ? 'Analytics is on.' : 'Analytics is off.') : enabled ? 'Quý khách đã đồng ý đo lường.' : 'Đo lường đang tắt.';
    if (enabled && !sent) { signal('page_view'); sent = true; }
  }
  try { set(localStorage.getItem(key)); } catch { set(null); }
  document.querySelectorAll('#measurement button, .analytics-choice button').forEach(button => button.onclick = () => {
    set(button.value);
    try { localStorage.setItem(key, button.value); }
    catch { message.textContent += en ? ' Your choice could not be saved.' : ' Trình duyệt không lưu được lựa chọn cho lần sau.'; }
  });
  window.addEventListener('storage', e => { if (!e.key || e.key === key) set(e.newValue); });
  window.addEventListener('pageshow', e => {
    if (e.persisted) {
      try { set(localStorage.getItem(key)); } catch { set(null); }
    }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    const channel = a.protocol === 'tel:' ? 'phone' : a.protocol === 'mailto:' ? 'email' :
      a.origin === 'https://zalo.me' ? 'zalo' : a.origin === 'https://wa.me' ? 'whatsapp' :
      (a.origin === 'https://m.me' || a.origin === 'https://www.facebook.com') ? 'messenger' : a.origin === 'https://line.me' ? 'line' : null;
    if (channel) signal('contact_click', channel);
  });
})();
