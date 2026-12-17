// ============================================================
// DangGO Main JavaScript — landing (Figma redesign 2026-12-17)
// ============================================================

const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
if (hasGsap) gsap.registerPlugin(ScrollTrigger);

function initHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.dg-hero__badge', { y: 14, opacity: 0, duration: 0.5, delay: 0.05 })
    .from('.dg-hero__title', { y: 30, opacity: 0, duration: 0.7 }, '-=0.3')
    .from('.dg-hero__sub', { y: 18, opacity: 0, duration: 0.5 }, '-=0.4')
    .from('.dg-hero__btns .dg-store', { y: 14, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.3')
    .from('.dg-hero__taxi', { y: 36, opacity: 0, duration: 0.8, ease: 'back.out(1.2)' }, '-=0.35')
    // 말풍선은 CSS float 애니메이션(transform)을 쓰므로 opacity만
    .from('.dg-bubble', { opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.5');
}

function initHeaderScroll() {
  const header = document.querySelector('.landing-header');
  if (!header) return;

  const toggle = () => {
    header.classList.toggle('landing-header--scrolled', window.scrollY > 48);
  };

  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

function initScrollAnimations() {
  gsap.utils.toArray('.dg-fcard').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' },
      y: 28,
      opacity: 0,
      duration: 0.55,
      delay: index * 0.06,
      ease: 'power2.out'
    });
  });

  const mapFigure = document.querySelector('.dg-features__map');
  if (mapFigure) {
    gsap.from(mapFigure, {
      scrollTrigger: { trigger: mapFigure, start: 'top 88%', toggleActions: 'play none none none' },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  }

  const driverSlides = document.querySelector('.dg-driver__slides');
  if (driverSlides) {
    gsap.from(driverSlides, {
      scrollTrigger: { trigger: driverSlides, start: 'top 86%', toggleActions: 'play none none none' },
      x: -30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  }

  gsap.utils.toArray('.dg-check').forEach((item, index) => {
    gsap.from(item, {
      scrollTrigger: { trigger: item, start: 'top 90%', toggleActions: 'play none none none' },
      x: 20,
      opacity: 0,
      duration: 0.5,
      delay: index * 0.06,
      ease: 'power2.out'
    });
  });

  const reviewStats = document.querySelector('.dg-review__stats');
  if (reviewStats) {
    gsap.from(reviewStats, {
      scrollTrigger: { trigger: reviewStats, start: 'top 88%', toggleActions: 'play none none none' },
      y: 24,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    });
  }

  gsap.utils.toArray('.dg-rcard').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none none' },
      y: 32,
      opacity: 0,
      duration: 0.6,
      delay: index * 0.08,
      ease: 'power2.out'
    });
  });

  /* ---------- 유지 섹션 (기존 그대로) ---------- */
  gsap.utils.toArray('.usecase-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
      y: 40,
      opacity: 0,
      duration: 0.6,
      delay: index * 0.08,
      ease: 'power2.out'
    });
  });

  ['.landing-closing__mockup'].forEach((sel) => {
    const el = document.querySelector(sel);
    if (!el) return;
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  });

  const usecaseTaxi = document.querySelector('.usecase-stack__taxi');
  if (usecaseTaxi) {
    gsap.to(usecaseTaxi, {
      scrollTrigger: {
        trigger: '.features',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      },
      x: '+=50',
      ease: 'none'
    });
  }
}

/* How It Works — 탭 3개 전환 */
function initHowTabs() {
  const tabs = document.querySelectorAll('.dg-tab');
  const panels = document.querySelectorAll('.dg-panel');
  const wrap = document.querySelector('.dg-how__panels');
  if (!tabs.length || !panels.length) return;

  // 탭을 바꿔도 구역 높이가 튀지 않도록 가장 높은 패널 높이로 고정
  const syncHeight = () => {
    if (!wrap) return;
    wrap.style.minHeight = '';
    panels.forEach((panel) => { panel.hidden = false; panel.style.visibility = 'hidden'; });
    const max = Math.max.apply(null, Array.from(panels).map((panel) => panel.offsetHeight));
    panels.forEach((panel) => {
      panel.style.visibility = '';
      panel.hidden = !panel.classList.contains('is-active');
    });
    wrap.style.minHeight = max + 'px';
  };

  const select = (index, focusTab) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
      if (focusTab && on) tab.focus();
    });
    panels.forEach((panel, i) => {
      const on = i === index;
      panel.classList.toggle('is-active', on);
      if (on) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    });
    if (hasGsap) ScrollTrigger.refresh();
  };

  syncHeight();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { syncHeight(); if (hasGsap) ScrollTrigger.refresh(); }, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHeight);

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index, false));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        select((index + dir + tabs.length) % tabs.length, true);
      }
    });
  });
}

function initDriverSlider() {
  const track = document.querySelector('.dg-driver__track');
  const dots = document.querySelectorAll('.dg-driver__dot');
  const slides = document.querySelectorAll('.dg-driver__slide');
  if (!track || !dots.length || !slides.length) return;

  let currentIndex = 0;
  let autoplayInterval;

  function goToSlide(index) {
    currentIndex = index;
    slides.forEach((slide) => slide.classList.remove('is-active'));
    slides[index].classList.add('is-active');
    dots.forEach((dot) => dot.classList.remove('is-active'));
    dots[index].classList.add('is-active');
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
      stopAutoplay();
      startAutoplay();
    });
  });

  function startAutoplay() {
    stopAutoplay();
    autoplayInterval = setInterval(() => {
      goToSlide((currentIndex + 1) % slides.length);
    }, 4000);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  startAutoplay();
  track.addEventListener('mouseenter', stopAutoplay);
  track.addEventListener('mouseleave', startAutoplay);
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// 일러스트: 파일이 로드된 경우에만 보이게 (없거나 로딩 전엔 자리를 차지하지 않음)
function initIllustFallback() {
  document.querySelectorAll('img[data-illust]').forEach((img) => {
    const show = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth > 0) show();
    img.addEventListener('load', show);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initIllustFallback();
  // GSAP 없이도 동작해야 하는 기능
  initHeaderScroll();
  initDriverSlider();
  initHowTabs();
  initSmoothScroll();

  // GSAP(CDN)이 막혀도 페이지가 깨지지 않도록 분리
  if (!hasGsap) {
    document.documentElement.classList.add('no-gsap');
    return;
  }

  initHeroAnimation();
  initScrollAnimations();
  ScrollTrigger.refresh();
});

window.addEventListener('load', () => {
  if (hasGsap) ScrollTrigger.refresh();
});
