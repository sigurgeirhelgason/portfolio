/* HHGTTG DVD Menu Navigation — powered by GSAP */

let currentScreen = 'main';
let isTransitioning = false;

function getBars(screen) {
  return Array.from(screen.querySelectorAll(
    '.hhg-menu-bar, .hhg-header-bar, .hhg-skill-bar, .hhg-scene-row, .hhg-scene-media, .hhg-contact-bar'
  ));
}

function getFades(screen) {
  return Array.from(screen.querySelectorAll(
    '.hhg-skillset-title'
  ));
}

// Direction each element enters from
function startX(el) {
  if (el.classList.contains('hhg-scene-media')) {
    // Textboxes travel with their bar's direction. They sit far from
    // the screen edges, so offset by the full viewport width.
    return el.closest('.hhg-scene--even')
      ? window.innerWidth + 'px'
      : -window.innerWidth + 'px';
  }
  if (el.classList.contains('hhg-scene-row')) {
    const scene = el.closest('.hhg-scene--even');
    if (scene) return '110%';
  }
  if (el.classList.contains('hhg-skill-bar')) {
    return el.dataset.skillset === 'Good Knowledge'
      ? window.innerWidth + 'px'
      : -window.innerWidth + 'px';
  }
  return '-110%';  // menu bars, header bar, contact bars — all from left
}

function barsIn(screen) {
  const bars    = getBars(screen);
  const fades   = getFades(screen);
  const aboutBg = screen.querySelector('.hhg-about-bg');
  const tl      = gsap.timeline();

  bars.forEach(el => gsap.set(el, { x: startX(el), opacity: 1 }));
  gsap.set(fades, { opacity: 0, y: 15 });

  if (aboutBg) {
    // 1) Pink panel slides up from below
    gsap.set(aboutBg, { y: '100%' });
    tl.to(aboutBg, { y: '0%', duration: 0.55, ease: 'power3.out' });
    // 2) Header bar slides in from left
    const headerBar = screen.querySelector('.hhg-header-bar');
    if (headerBar) {
      tl.to(headerBar, { x: 0, duration: 0.4, ease: 'power2.out' }, '-=0.2');
    }
    // 3) Profile card slides up from below
    const profileCard = screen.querySelector('.hhg-profile');
    if (profileCard) {
      gsap.set(profileCard, { y: 60, opacity: 0 });
      tl.to(profileCard, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, '-=0.15');
    }
  } else {
    tl.to(bars, { x: 0, duration: 0.4, ease: 'power2.out', stagger: 0.1 });
    if (fades.length) {
      tl.to(fades, { opacity: 1, y: 0, duration: 0.3, ease: 'power1.out', stagger: 0.08 }, '-=0.1');
    }
  }

  return tl;
}

function barsOut(screen) {
  const bars    = getBars(screen);
  const fades   = getFades(screen);
  const aboutBg = screen.querySelector('.hhg-about-bg');
  const tl      = gsap.timeline();

  if (aboutBg) {
    const headerBar  = screen.querySelector('.hhg-header-bar');
    const profileCard = screen.querySelector('.hhg-profile');
    // 1) Profile card fades/slides down
    if (profileCard) tl.to(profileCard, { y: 60, opacity: 0, duration: 0.3, ease: 'power2.in' });
    // 2) Header exits
    if (headerBar) tl.to(headerBar, { x: '-110%', duration: 0.28, ease: 'power2.in' }, '<');
    // 3) Pink slides back down
    tl.to(aboutBg, { y: '100%', duration: 0.5, ease: 'power3.in' }, '-=0.1');
    return tl;
  }

  if (fades.length) {
    tl.to(fades, { opacity: 0, duration: 0.15, ease: 'power1.in' });
  }

  const skillBars = bars.filter(el => el.classList.contains('hhg-skill-bar'));
  const otherBars = bars.filter(el => !el.classList.contains('hhg-skill-bar'));

  if (skillBars.length) {
    const skillsLeft  = skillBars.filter(el => el.dataset.skillset !== 'Good Knowledge');
    const skillsRight = skillBars.filter(el => el.dataset.skillset === 'Good Knowledge');
    if (skillsLeft.length)  tl.to([...skillsLeft].reverse(),  { x: -window.innerWidth, duration: 0.28, ease: 'power2.in', stagger: 0.06 }, '<');
    if (skillsRight.length) tl.to([...skillsRight].reverse(), { x:  window.innerWidth, duration: 0.28, ease: 'power2.in', stagger: 0.06 }, '<');
  }
  const sceneMedia = otherBars.filter(el => el.classList.contains('hhg-scene-media'));
  const plainBars  = otherBars.filter(el => !el.classList.contains('hhg-scene-media'));

  const barsRight = plainBars.filter(el => el.closest('.hhg-scene--even'));
  const barsLeft  = plainBars.filter(el => !el.closest('.hhg-scene--even'));
  if (barsRight.length) {
    tl.to([...barsRight].reverse(), { x: '110%', duration: 0.28, ease: 'power2.in', stagger: 0.06 }, '<');
  }
  if (barsLeft.length) {
    tl.to([...barsLeft].reverse(), { x: '-110%', duration: 0.28, ease: 'power2.in', stagger: 0.06 }, '<');
  }

  // Textboxes exit toward their own side, full viewport width so they
  // fully clear the screen (percentages are relative to element width)
  const mediaRight = sceneMedia.filter(el => el.closest('.hhg-scene--even'));
  const mediaLeft  = sceneMedia.filter(el => !el.closest('.hhg-scene--even'));
  if (mediaRight.length) {
    tl.to([...mediaRight].reverse(), { x: window.innerWidth, duration: 0.28, ease: 'power2.in', stagger: 0.06 }, '<');
  }
  if (mediaLeft.length) {
    tl.to([...mediaLeft].reverse(), { x: -window.innerWidth, duration: 0.28, ease: 'power2.in', stagger: 0.06 }, '<');
  }

  return tl;
}

function navigateTo(sectionId) {
  if (isTransitioning || currentScreen === sectionId) return;
  isTransitioning = true;

  const fromScreen = document.getElementById(`screen-${currentScreen}`);
  const toScreen   = document.getElementById(`screen-${sectionId}`);
  if (!toScreen) { isTransitioning = false; return; }

  gsap.timeline({ onComplete: () => { isTransitioning = false; } })
    .add(barsOut(fromScreen))
    .add(() => {
      fromScreen.classList.remove('is-active');
      toScreen.classList.add('is-active');
      const inner = toScreen.querySelector('.hhg-screen-inner');
      if (inner) inner.scrollTop = 0;
      currentScreen = sectionId;
    })
    .add(barsIn(toScreen));
}

function goBack() {
  if (isTransitioning || currentScreen === 'main') return;
  isTransitioning = true;

  const fromScreen = document.getElementById(`screen-${currentScreen}`);
  const mainScreen = document.getElementById('screen-main');

  gsap.timeline({ onComplete: () => { isTransitioning = false; } })
    .add(barsOut(fromScreen))
    .add(() => {
      fromScreen.classList.remove('is-active');
      mainScreen.classList.add('is-active');
      currentScreen = 'main';
    })
    .add(barsIn(mainScreen));
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-section]').forEach(el => {
    el.addEventListener('click', () => navigateTo(el.dataset.section));
  });

  document.querySelectorAll('[data-back]').forEach(el => {
    el.addEventListener('click', goBack);
  });

  // Marvin easter egg — clicking the Improbability Drive summons him
  const marvin = document.getElementById('hhg-marvin');
  let marvinOpen = false;

  function toggleMarvin(show) {
    if (!marvin || show === marvinOpen) return;
    marvinOpen = show;
    if (show) {
      marvin.hidden = false;
      gsap.fromTo(marvin, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
    } else {
      gsap.to(marvin, { y: 40, opacity: 0, duration: 0.25, ease: 'power2.in',
        onComplete: () => { marvin.hidden = true; } });
    }
  }

  const drive = document.querySelector('.hhg-improbability');
  if (drive) drive.addEventListener('click', () => toggleMarvin(!marvinOpen));
  const marvinClose = document.querySelector('.hhg-marvin-close');
  if (marvinClose) marvinClose.addEventListener('click', () => toggleMarvin(false));

  // Clicking anywhere outside fades him away. Clicks on the drive fall through
  // to its own toggle, and clicks inside the bubble leave it be.
  document.addEventListener('click', e => {
    if (!marvinOpen) return;
    if (e.target.closest('#hhg-marvin, .hhg-improbability')) return;
    toggleMarvin(false);
  });

  document.addEventListener('keydown', e => {
    if ((e.key === 'Escape' || e.key === 'Backspace') && currentScreen !== 'main') {
      goBack();
    }
  });

  // Animate the persistent footer in once on load
  if (drive) {
    gsap.from(drive, { x: window.innerWidth, duration: 0.6, ease: 'power2.out', delay: 0.3 });
  }

  barsIn(document.getElementById('screen-main'));
});
