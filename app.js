'use strict';

const projects = {
  retail: {
    category: 'Machine learning', title: 'Retail Inventory Demand Prediction',
    context: 'June 2026 · Python machine learning project',
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
    summary: 'A machine learning project exploring retail inventory and sales data to identify demand patterns and predict product demand.',
    points: ['Performed exploratory data analysis and visualized retail sales trends.', 'Cleaned and preprocessed data, handled missing values, and engineered features for model training.', 'Built a Random Forest regression model to predict product demand.', 'Evaluated model performance with an R² score of 0.71.'],
    result: 'Reported result: <strong>0.71 R² score</strong> for the Random Forest demand prediction model.'
  },
  roads: {
    category: 'Mobile development', title: 'Roads To Go',
    context: 'August 2025 – February 2026 · Codeedex Technologies LLP',
    tags: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore'],
    summary: 'A cross-platform mobile application developed during my internship at Codeedex Technologies LLP, with mentorship from senior developers.',
    points: ['Designed the complete application user interface.', 'Built the application using Flutter and Dart.', 'Implemented real-time data storage and retrieval with Firebase Firestore.', 'Implemented the core application features and completed the internship with this project.'],
    result: '<strong>From interface to implementation:</strong> a complete UI connected to a real-time Firebase backend.'
  },
  commerce: {
    category: 'Full-stack development', title: 'E-Commerce Web Application',
    context: 'May – June 2025 · ICT Academy of Kerala',
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript', 'HTML / CSS'],
    summary: 'A responsive full-stack e-commerce web application built with the MERN stack during my internship at ICT Academy of Kerala.',
    points: ['Developed responsive product listing pages with live API integration.', 'Built shopping cart functionality with add and remove features.', 'Integrated UPI, card, and cash-on-delivery payment methods.', 'Configured user authentication with MongoDB database connectivity.'],
    result: '<strong>A connected shopping experience:</strong> product browsing, cart management, payment methods, and user authentication.'
  }
};

const menuButton = document.querySelector('.menu-button');
const mobileNav = document.getElementById('mobile-nav');
function closeMenu() {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  menuButton.querySelector('use').setAttribute('href', '#i-menu');
}
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  mobileNav.hidden = isOpen;
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  menuButton.querySelector('use').setAttribute('href', isOpen ? '#i-menu' : '#i-close');
});
mobileNav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!mobileNav.hidden && !event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 961px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let shown = 0;
    document.querySelectorAll('.project-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
      if (!card.hidden) shown++;
    });
    document.querySelectorAll('.filter').forEach(filterButton => {
      const active = filterButton === button;
      filterButton.classList.toggle('active', active);
      filterButton.setAttribute('aria-pressed', String(active));
    });
    document.getElementById('project-count').textContent = filter === 'all' ? 'Showing all 3 projects' : `Showing ${shown} project`;
  });
});

const dialog = document.getElementById('project-dialog');
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    document.getElementById('dialog-category').textContent = project.category.toUpperCase();
    document.getElementById('dialog-title').textContent = project.title;
    document.getElementById('dialog-context').textContent = project.context;
    document.getElementById('dialog-summary').textContent = project.summary;
    const tags = document.getElementById('dialog-tags');
    tags.replaceChildren(...project.tags.map(text => { const tag = document.createElement('span'); tag.textContent = text; return tag; }));
    const points = document.getElementById('dialog-points');
    points.replaceChildren(...project.points.map(text => { const item = document.createElement('li'); item.textContent = text; return item; }));
    document.getElementById('dialog-result').innerHTML = project.result;
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });

let toastTimeout;
const resumeDialog = document.getElementById('resume-dialog');
document.querySelector('.resume-view-link').addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  resumeDialog.showModal();
  resumeDialog.scrollTop = 0;
  document.body.classList.add('dialog-open');
});
document.querySelector('.resume-close').addEventListener('click', () => resumeDialog.close());
resumeDialog.addEventListener('close', () => {
  if (!document.querySelector('dialog[open]')) document.body.classList.remove('dialog-open');
});
function outsideResume(event) {
  const rect = resumeDialog.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
}
let resumeBackdropPressed = false;
resumeDialog.addEventListener('pointerdown', event => { resumeBackdropPressed = event.target === resumeDialog && outsideResume(event); });
resumeDialog.addEventListener('pointercancel', () => { resumeBackdropPressed = false; });
resumeDialog.addEventListener('click', event => {
  if (resumeBackdropPressed && event.target === resumeDialog && outsideResume(event)) resumeDialog.close();
  resumeBackdropPressed = false;
});

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.hidden = true; }, 3500);
}
document.getElementById('copy-email').addEventListener('click', async () => {
  const email = 'rinshadmuhammed044@gmail.com';
  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(email);
    showToast('Email address copied. Let’s talk!');
  } catch {
    const field = document.createElement('textarea');
    field.value = email;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Show the address if copying is restricted. */ }
    field.remove();
    document.getElementById('copy-email').focus();
    showToast(copied ? 'Email address copied. Let’s talk!' : `Copy this address: ${email}`);
  }
});

const navLinks = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a')];
const sections = [...document.querySelectorAll('main section[id]')];
let scrollQueued = false;
function syncNavigation() {
  const marker = window.scrollY + 170;
  const active = [...sections].reverse().find(section => section.offsetTop <= marker);
  navLinks.forEach(link => {
    const selected = active && link.hash === `#${active.id}`;
    link.classList.toggle('active', Boolean(selected));
    if (selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
  });
  scrollQueued = false;
}
window.addEventListener('scroll', () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(syncNavigation); } }, { passive: true });
syncNavigation();
document.getElementById('year').textContent = new Date().getFullYear();

// Native horizontal scrolling stays available when motion is paused or reduced.
const logoViewport = document.getElementById('tool-logo-viewport');
const logoGroup = logoViewport.querySelector('.tool-logo-group');
const logoDuplicate = logoGroup.cloneNode(true);
logoDuplicate.classList.add('tool-logo-duplicate');
logoDuplicate.setAttribute('aria-hidden', 'true');
logoDuplicate.removeAttribute('aria-label');
logoGroup.after(logoDuplicate);
const logoMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let logoInteracting = false;
let logoInteractionTimer;
let logoHovered = false;
let logoFocused = false;
let logoVisible = false;
let logoFrame = 0;
let logoLastTime = 0;
let logoPosition = 0;

function logoCanMove() {
  return !logoInteracting && !logoHovered && !logoFocused && logoVisible && !document.hidden && !logoMotionPreference.matches;
}
function moveLogos(time) {
  logoFrame = 0;
  if (!logoCanMove()) { logoLastTime = 0; return; }
  const loopWidth = logoGroup.getBoundingClientRect().width;
  if (logoLastTime && loopWidth) {
    logoPosition = (logoPosition + Math.min(time - logoLastTime, 64) * .060) % loopWidth;
    logoViewport.scrollLeft = logoPosition;
  }
  logoLastTime = time;
  logoFrame = requestAnimationFrame(moveLogos);
}
function syncLogoMotion() {
  logoDuplicate.hidden = logoMotionPreference.matches;
  if (!logoCanMove()) {
    cancelAnimationFrame(logoFrame);
    logoFrame = 0;
    logoLastTime = 0;
  } else if (!logoFrame) {
    logoPosition = logoViewport.scrollLeft;
    logoLastTime = 0;
    logoFrame = requestAnimationFrame(moveLogos);
  }
}
function pauseLogoInteraction() {
  logoInteracting = true;
  clearTimeout(logoInteractionTimer);
  syncLogoMotion();
  logoInteractionTimer = setTimeout(() => {
    logoInteracting = false;
    syncLogoMotion();
  }, 1200);
}
logoViewport.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { logoHovered = true; syncLogoMotion(); } });
logoViewport.addEventListener('pointerleave', () => { logoHovered = false; syncLogoMotion(); });
logoViewport.addEventListener('pointerdown', pauseLogoInteraction, { passive: true });
logoViewport.addEventListener('wheel', pauseLogoInteraction, { passive: true });
logoViewport.addEventListener('focusin', () => { logoFocused = logoViewport.matches(':focus-visible'); syncLogoMotion(); });
logoViewport.addEventListener('focusout', () => { logoFocused = false; syncLogoMotion(); });
logoViewport.addEventListener('keydown', event => {
  if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) pauseLogoInteraction();
});
logoMotionPreference.addEventListener('change', syncLogoMotion);
document.addEventListener('visibilitychange', syncLogoMotion);
const logoObserver = new IntersectionObserver(entries => {
  logoVisible = entries[0].isIntersecting;
  syncLogoMotion();
}, { threshold: .1 });
logoObserver.observe(logoViewport);
syncLogoMotion();
