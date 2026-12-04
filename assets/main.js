(function(){
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];

  // header shadow + top button
  const hd = $('.hd'), topBtn = $('.fl-top');
  const onScroll = () => {
    const y = window.scrollY;
    hd && hd.classList.toggle('scrolled', y > 10);
    topBtn && topBtn.classList.toggle('show', y > 500);
  };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  topBtn && topBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  // mobile nav
  const burger = $('.burger'), mnav = $('.mnav');
  burger && burger.addEventListener('click', () => { burger.classList.toggle('open'); mnav.classList.toggle('open'); document.body.style.overflow = mnav.classList.contains('open') ? 'hidden' : ''; });
  $$('.mnav a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); mnav.classList.remove('open'); document.body.style.overflow=''; }));

  // hero slider
  const slides = $$('.hero .slide');
  if (slides.length) {
    let i = 0, timer;
    const num = $('.hero-ctrl .num'), bar = $('.hero-ctrl .bar i');
    const go = (n) => {
      slides[i].classList.remove('on');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('on');
      if (num) num.textContent = String(i+1).padStart(2,'0') + ' / ' + String(slides.length).padStart(2,'0');
      if (bar) { bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run'); }
      clearTimeout(timer); timer = setTimeout(() => go(i+1), 6000);
    };
    $('.hero-ctrl .prev')?.addEventListener('click', () => go(i-1));
    $('.hero-ctrl .next')?.addEventListener('click', () => go(i+1));
    go(0);
  }

  // carousels
  $$('[data-carousel]').forEach(wrap => {
    const track = $('.carousel', wrap);
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 26;
    $('.c-prev', wrap)?.addEventListener('click', () => track.scrollBy({left:-step(), behavior:'smooth'}));
    $('.c-next', wrap)?.addEventListener('click', () => {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) track.scrollTo({left:0, behavior:'smooth'});
      else track.scrollBy({left:step(), behavior:'smooth'});
    });
  });

  // reveal + counters
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).concat(e.target.matches('[data-count]') ? [e.target] : []).forEach(el => {
      if (el.dataset.done) return; el.dataset.done = 1;
      const end = +el.dataset.count, dur = 1400, t0 = performance.now();
      const tick = t => { const p = Math.min(1,(t-t0)/dur); el.textContent = Math.round(end * (1 - Math.pow(1-p,3))); if (p<1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io.unobserve(e.target);
  }), {threshold:.15});
  $$('.rv, .counters').forEach(el => io.observe(el));

  // before / after
  $$('.ba').forEach(ba => {
    const input = $('input', ba), after = $('.after', ba), handle = $('.handle', ba);
    const set = v => { after.style.clipPath = `inset(0 0 0 ${v}%)`; handle.style.left = v + '%'; };
    input.addEventListener('input', () => set(input.value)); set(input.value);
  });

  // gallery filter + lightbox
  const fbtns = $$('.filters button');
  fbtns.forEach(b => b.addEventListener('click', () => {
    fbtns.forEach(x => x.classList.remove('on')); b.classList.add('on');
    const f = b.dataset.f;
    $$('.gallery figure').forEach(fig => fig.classList.toggle('hide', f !== 'all' && fig.dataset.cat !== f));
  }));
  const lb = $('.lb');
  if (lb) {
    $$('.gallery figure').forEach(fig => fig.addEventListener('click', () => {
      $('img', lb).src = $('img', fig).src; $('.cap', lb).textContent = $('figcaption', fig)?.innerText.replace(/\n/g,' · ') || '';
      lb.classList.add('open');
    }));
    lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'BUTTON') lb.classList.remove('open'); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });
  }

  // accordion
  $$('.acc-q').forEach(q => q.addEventListener('click', () => q.parentElement.classList.toggle('open')));
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t && t.classList.contains('acc-item')) t.classList.add('open'); }

  // lnb scrollspy
  const lnbLinks = $$('.lnb a[href^="#"]');
  if (lnbLinks.length) {
    const secs = lnbLinks.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
    const spy = () => {
      let cur = secs[0];
      secs.forEach(s => { if (s.getBoundingClientRect().top < 220) cur = s; });
      lnbLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur.id));
    };
    window.addEventListener('scroll', spy, {passive:true}); spy();
  }

  // estimator (price page)
  const est = $('#estimator');
  if (est) {
    const calc = () => {
      const base = $('input[name=type]:checked', est);
      const opts = $$('input[name=opt]:checked', est);
      let sum = +base.value; const lines = [`${base.dataset.label} 정기청소 월 ${base.value}만원~`];
      opts.forEach(o => { sum += +o.value; lines.push(`${o.dataset.label} 월 ${o.value}만원~`); });
      $('#est-sum').textContent = sum;
      $('#est-lines').innerHTML = lines.map(l => `<li>· ${l}</li>`).join('');
    };
    est.addEventListener('change', calc); calc();
  }

  // contact form → SMS / copy
  const form = $('#inquiry');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    if (!d.get('agree')) { alert('개인정보 수집·이용에 동의해 주세요.'); return; }
    const body = `[현룡 견적문의]\n성함: ${d.get('name')}\n연락처: ${d.get('phone')}\n지역: ${d.get('area')}\n건물유형: ${d.get('type')}\n서비스: ${d.get('svc')}\n내용: ${d.get('memo')}`;
    const msg = $('.msg', form);
    if (/Android|iPhone|iPad/i.test(navigator.userAgent)) {
      location.href = 'sms:01097318000' + (/iPhone|iPad/i.test(navigator.userAgent) ? '&' : '?') + 'body=' + encodeURIComponent(body);
    } else {
      navigator.clipboard?.writeText(body).catch(()=>{});
      msg.style.display = 'block';
      msg.innerHTML = '문의 내용이 복사되었습니다. 대표전화 <b>1600-3161</b> 또는 문자 <b>010-9731-8000</b>으로 보내주시면 빠르게 연락드리겠습니다.';
    }
  });

  // current year
  $$('.yr').forEach(el => el.textContent = new Date().getFullYear());
})();
