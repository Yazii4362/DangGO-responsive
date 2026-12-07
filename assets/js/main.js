// ============================================================
// DangGO Main JavaScript — minimoremax landing
// ============================================================

const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
if (hasGsap) gsap.registerPlugin(ScrollTrigger);

function initHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.kv__title-line', { y: 36, opacity: 0, duration: 0.8, stagger: 0.12, delay: 0.1 })
    .from('.kv__sub-line', { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.45')
    .from('.kv__btns .btn-store', { y: 16, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.3')
    .from('.kv__taxi', { y: 40, opacity: 0, duration: 0.9, ease: 'back.out(1.2)' }, '-=0.5')
    .from('.floating-badge', { scale: 0.85, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'back.out(1.4)' }, '-=0.4');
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
  gsap.utils.toArray('.features__card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none reverse' },
      y: 32,
      opacity: 0,
      duration: 0.55,
      delay: index * 0.05,
      ease: 'power2.out'
    });
  });

  const journeyVisual = document.querySelector('.journey-map__illust');
  if (journeyVisual) {
    gsap.from(journeyVisual, {
      scrollTrigger: { trigger: journeyVisual, start: 'top 85%', toggleActions: 'play none none reverse' },
      y: 40,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out'
    });
  }

  gsap.utils.toArray('.landing-split__copy').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none reverse' },
      x: -32,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out'
    });
  });

  gsap.utils.toArray('.landing-split__illust').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none reverse' },
      x: 32,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out'
    });
  });

  gsap.utils.toArray('.usecase-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' },
      y: 40,
      opacity: 0,
      duration: 0.6,
      delay: index * 0.08,
      ease: 'power2.out'
    });
  });

  gsap.utils.toArray('.journey-route__stop').forEach((stop, i) => {
    gsap.from(stop, {
      scrollTrigger: { trigger: '.journey-route', start: 'top 90%', toggleActions: 'play none none reverse' },
      y: 16,
      opacity: 0,
      duration: 0.45,
      delay: i * 0.08,
      ease: 'back.out(1.6)'
    });
  });

  ['.landing-closing__mockup'].forEach((sel) => {
    const el = document.querySelector(sel);
    if (!el) return;
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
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

  gsap.utils.toArray('.trip-flow__step').forEach((step) => {
    const body = step.querySelector('.trip-flow__step-body');
    if (!body) return;
    gsap.from(body, {
      scrollTrigger: { trigger: step, start: 'top 88%', toggleActions: 'play none none reverse' },
      y: 20,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out'
    });
  });

  gsap.utils.toArray('.system-dash, .system-features li').forEach((item, index) => {
    gsap.from(item, {
      scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none reverse' },
      x: -20,
      opacity: 0,
      duration: 0.5,
      delay: index * 0.06,
      ease: 'power2.out'
    });
  });
}

function initTripFlow() {
  const section = document.querySelector('.trip-flow');
  const steps = document.querySelectorAll('.trip-flow__step');
  const screens = document.querySelectorAll('.trip-flow__screens .app-screen');
  const tabs = document.querySelectorAll('.howto__tab');
  if (!section || !steps.length || !screens.length) return;

  let activeIndex = 0;

  const setActive = (index) => {
    if (index < 0 || index >= steps.length || index === activeIndex) return;
    activeIndex = index;
    steps.forEach((step, i) => step.classList.toggle('is-active', i === index));
    screens.forEach((screen, i) => screen.classList.toggle('is-active', i === index));
    // 상단 서비스 버튼: 현재 단계가 속한 그룹을 활성화
    const group = steps[index].dataset.group;
    tabs.forEach((tab) => tab.classList.toggle('howto__tab--active', tab.dataset.group === group));
  };

  // 서비스 버튼 클릭 → 해당 그룹 첫 단계로 스크롤 (기존 코드 동작)
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const first = section.querySelector(`.trip-flow__step[data-group="${tab.dataset.group}"]`);
      if (!first) return;
      const tabsBar = document.querySelector('.howto__tabs');
      const offset = 64 + (tabsBar ? tabsBar.offsetHeight : 0) + 24;
      window.scrollTo({ top: first.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      setActive(Number(first.dataset.step));
    });
  });

  // 단계를 눌러도 해당 화면으로 전환
  let autoplay = null;
  let paused = false;
  steps.forEach((step, index) => {
    step.setAttribute('tabindex', '0');
    const select = () => {
      setActive(index);
      paused = true;
      setTimeout(() => { paused = false; }, 6000);
    };
    step.addEventListener('click', select);
    step.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); }
    });
  });

  const mm = gsap.matchMedia();

  // 태블릿·데스크톱: 휴대폰이 옆에 고정되고, 스크롤 위치에 맞춰 단계 전환
  mm.add('(min-width: 768px)', () => {
    steps.forEach((step, index) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 62%',
        end: 'bottom 38%',
        onEnter: () => setActive(index),
        onEnterBack: () => setActive(index)
      });
    });
  });

  // 모바일: 휴대폰이 단계 위에 놓이므로 화면에 보일 때 자동 재생
  mm.add('(max-width: 767px)', () => {
    const tick = () => {
      if (!paused) setActive((activeIndex + 1) % steps.length);
    };
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      end: 'bottom 30%',
      onToggle: (self) => {
        clearInterval(autoplay);
        if (self.isActive) autoplay = setInterval(tick, 2800);
      }
    });
    return () => {
      clearInterval(autoplay);
      st.kill();
    };
  });
}

function initDriverSlider() {
  const track = document.querySelector('.driver__track');
  const dots = document.querySelectorAll('.driver__dot');
  const slides = document.querySelectorAll('.driver__slide-item');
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
  initSmoothScroll();

  // GSAP(CDN)이 막혀도 페이지가 깨지지 않도록 분리
  if (!hasGsap) {
    document.documentElement.classList.add('no-gsap');
    return;
  }

  initHeroAnimation();
  initScrollAnimations();
  initTripFlow();
  ScrollTrigger.refresh();
});

window.addEventListener('load', () => {
  if (hasGsap) ScrollTrigger.refresh();
});
