// ===== 无锡市新安中学 · 交互 =====

// 导航：滚动后收起阴影 + 当前页高亮
(function () {
  const nav = document.querySelector('.nav');
  const links = document.querySelectorAll('.menu a');
  const here = location.pathname.split('/').pop() || 'index.html';
  const hash = location.hash;

  links.forEach(a => {
    const href = a.getAttribute('href');
    const page = href.split('#')[0] || 'index.html';
    if (page === here && (!hash || href.includes(hash))) a.classList.add('active');
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) nav.style.boxShadow = '0 4px 18px rgba(0,0,0,.14)';
    else nav.style.boxShadow = '0 2px 12px rgba(0,0,0,.08)';
  });

  // 点击菜单后自动收起（移动端）
  document.querySelector('.menu').addEventListener('click', e => {
    if (e.target.tagName === 'A') document.querySelector('.menu').classList.remove('on');
  });
})();

// 图片灯箱：点击任意内容图片放大查看
(function () {
  const box = document.createElement('div');
  box.className = 'lb';
  box.innerHTML = '<span class="close">&times;</span><img alt=""><div class="cap"></div>';
  document.body.appendChild(box);

  const img = box.querySelector('img');
  const cap = box.querySelector('.cap');

  document.querySelectorAll('.wrap img, .page-hero .ph-bg').forEach(pic => {
    if (pic.classList.contains('ph-bg')) return;
    pic.style.cursor = 'zoom-in';
    pic.addEventListener('click', () => {
      img.src = pic.currentSrc || pic.src;
      cap.textContent = pic.alt || '';
      box.classList.add('on');
    });
  });

  const close = () => box.classList.remove('on');
  box.querySelector('.close').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

// 数字卡片轻微滚动入场
(function () {
  const cards = document.querySelectorAll('.card');
  if (!cards.length || !('IntersectionObserver' in window)) return;
  cards.forEach(c => { c.style.opacity = 0; c.style.transform = 'translateY(16px)'; c.style.transition = '.5s'; });
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.style.opacity = 1;
        en.target.style.transform = 'none';
        io.unobserve(en.target);
      }
    });
  }, { threshold: .3 });
  cards.forEach(c => io.observe(c));
})();
