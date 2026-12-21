/**
 * ============================================================================
 * Karunya Jayakumar — Portfolio Interactivity
 * Clean, modular vanilla JavaScript (zero external dependencies)
 * ============================================================================
 */

(function () {
  'use strict';

  const config = window.PORTFOLIO_CONFIG || {};
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3400);
  }

  async function copyToClipboard(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast(`Unable to copy ${label.toLowerCase()}. Please select it manually.`);
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Bar, Sticky Navbar & Back-to-Top Button
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');

    function update() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (progressBar) progressBar.style.width = `${pct}%`;
      if (navbar) navbar.classList.toggle('scrolled', scrollY > 24);
      if (backToTop) backToTop.classList.toggle('visible', scrollY > 420);
    }

    window.addEventListener('scroll', update, { passive: true });
    update();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Active Navigation Highlighting (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const sections = document.querySelectorAll('main section[id]');
    const desktopLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    if (!('IntersectionObserver' in window) || !sections.length) return;

    function setActive(id) {
      desktopLinks.forEach((link) => {
        const match = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', match);
        if (match) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      mobileLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     Responsive Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    function setOpen(isOpen) {
      toggle.classList.toggle('open', isOpen);
      menu.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      menu.setAttribute('aria-hidden', String(!isOpen));
      document.body.classList.toggle('no-scroll', isOpen);
    }

    toggle.addEventListener('click', () => {
      const currentlyOpen = toggle.classList.contains('open');
      setOpen(!currentlyOpen);
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && menu.classList.contains('open')) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Subtle Hero Typing Effect
     ------------------------------------------------------------------------ */
  function initTypingEffect() {
    const target = document.getElementById('typed-role');
    const phrases = config.typingPhrases || ['Engineering Student', 'Python Developer'];
    if (!target || !phrases.length) return;

    if (prefersReducedMotion) {
      target.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let deleting = false;

    function tick() {
      const current = phrases[phraseIndex];
      if (deleting) {
        charIndex -= 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tick, 340);
          return;
        }
        setTimeout(tick, 38);
      } else {
        charIndex += 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 72);
      }
    }

    setTimeout(() => {
      deleting = true;
      tick();
    }, 1800);
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Glass Card Interactive Spotlight Glow
     ------------------------------------------------------------------------ */
  function initCardSpotlight() {
    if (prefersReducedMotion || window.matchMedia('(hover: none)').matches) return;

    document.querySelectorAll('.glass-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Project Category Filter
     ------------------------------------------------------------------------ */
  function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        cards.forEach((card) => {
          const categories = (card.dataset.category || '').split(' ');
          const show = filter === 'all' || categories.includes(filter);
          card.classList.toggle('hidden-filter', !show);
          if (show) {
            card.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Modal Controller
     ------------------------------------------------------------------------ */
  let lastFocusedElement = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function initModals() {
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });

      const closeButtons = backdrop.querySelectorAll('[data-close-modal]');
      closeButtons.forEach((btn) => {
        btn.addEventListener('click', () => closeModal(backdrop));
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const open = document.querySelector('.modal-backdrop.open');
        if (open) closeModal(open);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Project Details & GitHub Placeholder Handler
     ------------------------------------------------------------------------ */
  function initProjectModals() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    const elTitle = document.getElementById('pm-title');
    const elImage = document.getElementById('pm-image');
    const elSummary = document.getElementById('pm-summary');
    const elHighlights = document.getElementById('pm-highlights');
    const elTech = document.getElementById('pm-tech');
    const elPlaceholder = document.getElementById('pm-placeholder-box');
    const elGithubBtn = document.getElementById('pm-github-btn');

    function populateAndOpen(projectKey) {
      const data = config.projects && config.projects[projectKey];
      if (!data) return;

      elTitle.textContent = data.title;
      elImage.src = data.image;
      elImage.alt = `${data.title} project preview`;
      elSummary.textContent = data.summary;

      elHighlights.innerHTML = '';
      data.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        elHighlights.appendChild(li);
      });

      elTech.innerHTML = '';
      data.technologies.forEach((tech) => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = tech;
        elTech.appendChild(span);
      });

      if (data.githubUrl && data.githubUrl.trim() !== '') {
        elPlaceholder.style.display = 'none';
        elGithubBtn.href = data.githubUrl;
        elGithubBtn.setAttribute('target', '_blank');
        elGithubBtn.setAttribute('rel', 'noopener noreferrer');
        elGithubBtn.innerHTML = 'View Repository on GitHub';
        elGithubBtn.onclick = null;
      } else {
        elPlaceholder.style.display = 'block';
        elGithubBtn.href = (config.personal && config.personal.githubProfile) || 'https://github.com/karunyajayakumar08';
        elGithubBtn.setAttribute('target', '_blank');
        elGithubBtn.setAttribute('rel', 'noopener noreferrer');
        elGithubBtn.innerHTML = 'Visit GitHub Profile (@karunyajayakumar08)';
        elGithubBtn.onclick = () => {
          showToast('Opening GitHub profile — add the exact repo URL in js/data.js');
        };
      }

      openModal(modal);
    }

    document.querySelectorAll('[data-project-detail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        populateAndOpen(btn.dataset.projectDetail);
      });
    });

    document.querySelectorAll('[data-project-github]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const key = btn.dataset.projectGithub;
        const data = config.projects && config.projects[key];
        if (data && data.githubUrl && data.githubUrl.trim() !== '') {
          window.open(data.githubUrl, '_blank', 'noopener,noreferrer');
          return;
        }
        e.preventDefault();
        populateAndOpen(key);
        showToast('GitHub repository URL is a placeholder — update js/data.js');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Resume Preview / Download Action
     ------------------------------------------------------------------------ */
  function initResumeModal() {
    const resumeModal = document.getElementById('resume-modal');
    const triggers = document.querySelectorAll('[data-open-resume]');
    const downloadBtn = document.getElementById('resume-download-btn');

    triggers.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const pdfPath = config.personal && config.personal.resumePdfPath;
        if (pdfPath && pdfPath.trim() !== '') {
          e.preventDefault();
          const link = document.createElement('a');
          link.href = pdfPath;
          link.download = 'Karunya_Jayakumar_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          showToast('Downloading resume...');
          return;
        }
        e.preventDefault();
        openModal(resumeModal);
      });
    });

    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        showToast('Resume template opened — customize fields & use Print → Save as PDF');
      });
    }
  }

  /* ------------------------------------------------------------------------
     One-Click Copy Actions (Email & Phone)
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.copy;
        const label = btn.dataset.copyLabel || 'Value';
        copyToClipboard(value, label);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation + Working Mailto Draft Launcher
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('form-status');
    if (!form || !statusBox) return;

    const emailTarget = (config.personal && config.personal.email) || 'karunyajayakumar08@gmail.com';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField(group, checkFn) {
      const valid = checkFn();
      group.classList.toggle('has-error', !valid);
      return valid;
    }

    const nameInput = form.querySelector('#name');
    const emailInput = form.querySelector('#email');
    const subjectInput = form.querySelector('#subject');
    const messageInput = form.querySelector('#message');

    // Clear errors live while typing
    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        input.closest('.form-group')?.classList.remove('has-error');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      statusBox.className = 'form-status';
      statusBox.textContent = '';

      const okName = validateField(nameInput.closest('.form-group'), () => nameInput.value.trim().length >= 2);
      const okEmail = validateField(emailInput.closest('.form-group'), () => emailPattern.test(emailInput.value.trim()));
      const okSubject = validateField(subjectInput.closest('.form-group'), () => subjectInput.value.trim().length >= 3);
      const okMessage = validateField(messageInput.closest('.form-group'), () => messageInput.value.trim().length >= 10);

      if (!okName || !okEmail || !okSubject || !okMessage) {
        statusBox.className = 'form-status error show';
        statusBox.textContent = 'Please complete all highlighted fields before sending your message.';
        return;
      }

      const name = nameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      const body = [
        `Hi Karunya,`,
        ``,
        message,
        ``,
        `—`,
        `From: ${name}`,
        `Email: ${senderEmail}`,
      ].join('\n');

      const mailtoUrl = `mailto:${emailTarget}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailTarget)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      statusBox.className = 'form-status success show';
      statusBox.innerHTML =
        `Thank you, <strong>${escapeHtml(name)}</strong>! Your email draft has been prepared for <strong>${escapeHtml(emailTarget)}</strong>. ` +
        `If your email app didn't open automatically, <a href="${escapeHtml(mailtoUrl)}" style="text-decoration:underline;color:#fff;font-weight:600;">launch email app</a> ` +
        `or <a href="${escapeHtml(gmailUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#fff;font-weight:600;">open in Gmail</a>.`;

      showToast('Opening your email client with the pre-filled message...');

      // Trigger mailto in a non-blocking way
      window.location.href = mailtoUrl;
      form.reset();
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     Footer Year
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollChrome();
    initActiveNav();
    initMobileMenu();
    initTypingEffect();
    initScrollReveal();
    initCardSpotlight();
    initProjectFilter();
    initModals();
    initProjectModals();
    initResumeModal();
    initCopyButtons();
    initContactForm();
    initFooterYear();
  });
})();
