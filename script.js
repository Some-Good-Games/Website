// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');
const body = document.body;

function setMobileNavState(isOpen) {
  siteNav.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  body.style.overflow = isOpen ? 'hidden' : '';
}

navToggle.addEventListener('click', () => {
  setMobileNavState(!siteNav.classList.contains('open'));
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    setMobileNavState(false);
  });
});

// Footer year
document.getElementById('year').textContent = `© ${new Date().getFullYear()} SomeGoodGames`;

// Marquee: clone the phrase group until it fills at least one full
// container-width, then duplicate that once more so the -50% loop
// animation always has a seamless, fully-covered second half.
const marqueeTrack = document.getElementById('marquee-track');

function fillMarquee() {
  if (!marqueeTrack) return;
  const originalGroup = marqueeTrack.querySelector('.marquee-group');
  if (!originalGroup) return;

  marqueeTrack.innerHTML = '';
  marqueeTrack.appendChild(originalGroup.cloneNode(true));

  const containerWidth = marqueeTrack.parentElement.clientWidth;
  while (marqueeTrack.scrollWidth < containerWidth) {
    marqueeTrack.appendChild(originalGroup.cloneNode(true));
  }

  Array.from(marqueeTrack.children).forEach((group) => {
    marqueeTrack.appendChild(group.cloneNode(true));
  });
}

fillMarquee();

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(fillMarquee, 200);
});

// Light / dark mode toggle
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function setThemePressedState() {
  const isLight = root.getAttribute('data-theme') === 'light';
  themeToggle.setAttribute('aria-pressed', String(isLight));
}

setThemePressedState();

themeToggle.addEventListener('click', () => {
  const isLight = root.getAttribute('data-theme') === 'light';

  if (isLight) {
    root.removeAttribute('data-theme');
    localStorage.setItem('theme', 'dark');
  } else {
    root.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  }

  setThemePressedState();
});

// Gallery overlay
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.getElementById('lightbox-close');

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.removeAttribute('src');
  lightboxImage.alt = '';
}

function openLightbox(image) {
  if (!lightbox || !lightboxImage || !image) return;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    const image = item.querySelector('img');
    if (!image) return;

    if (lightbox?.classList.contains('open') && lightboxImage?.src === image.src) {
      closeLightbox();
      return;
    }

    openLightbox(image);
  });
});

lightboxClose?.addEventListener('click', closeLightbox);

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox || event.target === lightboxImage) {
    closeLightbox();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLightbox();
  }
});
