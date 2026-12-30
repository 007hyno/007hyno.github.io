document.addEventListener('DOMContentLoaded', () => {
  const projects = [
    {
      url: 'https://play.google.com/store/apps/details?id=com.paras.hanumanchalisa',
      icon: './utils/hanumanChalisa.webp',
      title: 'Hanuman Chalisa Explained',
      description: 'Authentic meaning of Hanuman Chalisa with 5 types of Hanuman Chalisa🎧',
      typeIcon: './utils/android1.webp',
      type: 'Android',
      deprecated: false,
    },
    {
      url: 'https://findvalentineon.web.app/',
      icon: './utils/valantineFinder.webp',
      title: 'Valentine Finder',
      description: 'Meet people with common interests.',
      typeIcon: './utils/web.webp',
      type: 'Web',
      deprecated: false,
    },
    {
      url: 'https://play.google.com/store/apps/details?id=com.paras.aartisangrah',
      icon: './utils/AartiSangrah.webp',
      title: 'Aarti Sangrah',
      description: 'Understand aarti and Hanuman Chalisa with Hindi and English meanings.',
      typeIcon: './utils/android1.webp',
      type: 'Android',
      deprecated: false,
    },
    {
      url: 'https://github.com/007hyno/Social-Media',
      icon: './utils/SocialMedia.webp',
      title: 'Social Media',
      description: 'SPA (Single Page Application) for communities.',
      typeIcon: './utils/web.webp',
      type: 'Web',
      deprecated: false,
      invertIconDark: true,
    },
    {
      url: 'https://007hyno.github.io/find-vac.github.io/',
      icon: './utils/vaccination.webp',
      title: 'Vaccination (Deprecated)',
      description: 'Find vacant Covid Vaccination slots near you.',
      typeIcon: './utils/web.webp',
      type: 'Web',
      deprecated: true,
      invertIconDark: true,
    },
    {
      url: 'https://play.google.com/store/apps/details?id=com.paras.ssbprep',
      icon: './utils/ssb.webp',
      title: 'SSB Quest: SSB Preparation',
      description: 'Free SSB Preparation App 📚 Mock Tests, ⌛ Stopwatch, 📖 Study Material: Articles & Videos.',
      typeIcon: './utils/android1.webp',
      type: 'Android',
      deprecated: false,
    },
  ];

  function createElement(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function createProjectCard(project) {
    const article = createElement(
      'article',
      project.deprecated ? 'project-card is-deprecated' : 'project-card'
    );

    const link = createElement('a', 'card-link');
    link.href = project.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    const cardTop = createElement('div', 'card-top');
    const cardHeading = createElement('div', 'card-heading');

    const icon = createElement(
      'img',
      project.invertIconDark ? 'card-icon icon-invert-dark' : 'card-icon'
    );
    icon.src = project.icon;
    icon.alt = '';
    icon.width = 32;
    icon.height = 32;
    icon.loading = 'lazy';
    icon.decoding = 'async';
    icon.setAttribute('aria-hidden', 'true');

    const title = createElement('h3', 'card-title', project.title);
    cardHeading.append(icon, title);

    const badge = createElement('span', 'type-badge');
    const badgeLabel = createElement('span', 'type-label', project.type);
    const badgeIcon = createElement(
      'img',
      project.type === 'Web' ? 'type-icon icon-invert-dark' : 'type-icon'
    );
    badgeIcon.src = project.typeIcon;
    badgeIcon.alt = '';
    badgeIcon.width = 16;
    badgeIcon.height = 16;
    badgeIcon.loading = 'lazy';
    badgeIcon.decoding = 'async';
    badgeIcon.setAttribute('aria-hidden', 'true');
    badge.append(badgeLabel, badgeIcon);

    cardTop.append(cardHeading, badge);

    const desc = createElement('p', 'card-desc', project.description);

    const cardFooter = createElement('div', 'card-footer');
    const hint = createElement(
      'span',
      'card-cta',
      project.deprecated ? 'View archive' : 'Open project'
    );
    const arrow = createElement('span', 'card-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    cardFooter.append(hint, arrow);

    link.append(cardTop, desc, cardFooter);
    article.append(link);
    return article;
  }

  function renderProjects(items) {
    const container = document.querySelector('.projects-grid');
    if (!container) return;

    const fragment = document.createDocumentFragment();
    items.forEach((item) => fragment.append(createProjectCard(item)));
    container.replaceChildren(fragment);
  }

  renderProjects(projects);

  // Automatic time-based theme switching (Light: 6 AM - 6 PM, Dark: 6 PM - 6 AM)
  const DAY_START_HOUR = 6;
  const NIGHT_START_HOUR = 18;
  const OVERRIDE_KEY = 'portfolio-theme-override';
  const root = document.documentElement;
  const toggleBtn = document.querySelector('.theme-toggle');
  let boundaryTimerId = null;

  function getScheduledTheme(now = new Date()) {
    const hour = now.getHours();
    return hour >= DAY_START_HOUR && hour < NIGHT_START_HOUR ? 'light' : 'dark';
  }

  function getNextBoundaryTimestamp(now = new Date()) {
    const next = new Date(now);
    next.setMinutes(0, 0, 0);
    const hour = now.getHours();

    if (hour < DAY_START_HOUR) {
      next.setHours(DAY_START_HOUR);
    } else if (hour < NIGHT_START_HOUR) {
      next.setHours(NIGHT_START_HOUR);
    } else {
      next.setDate(next.getDate() + 1);
      next.setHours(DAY_START_HOUR);
    }
    return next.getTime();
  }

  function readOverride(nowMs = Date.now()) {
    try {
      const raw = localStorage.getItem(OVERRIDE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        (parsed.theme === 'light' || parsed.theme === 'dark') &&
        parsed.expiresAt > nowMs
      ) {
        return parsed.theme;
      }
      localStorage.removeItem(OVERRIDE_KEY);
    } catch {
      return null;
    }
    return null;
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (toggleBtn) {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      toggleBtn.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
      toggleBtn.setAttribute('aria-pressed', String(theme === 'dark'));
      toggleBtn.title = `Switch to ${nextTheme} mode (auto-switches at 6 AM / 6 PM)`;
    }
  }

  function syncTheme() {
    const now = new Date();
    const override = readOverride(now.getTime());
    applyTheme(override || getScheduledTheme(now));

    if (boundaryTimerId) clearTimeout(boundaryTimerId);
    const delay = Math.max(1000, getNextBoundaryTimestamp(now) - now.getTime() + 500);
    boundaryTimerId = setTimeout(syncTheme, delay);
  }

  syncTheme();
  requestAnimationFrame(() => root.classList.add('theme-ready'));

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const now = new Date();
      const current = root.dataset.theme === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(
          OVERRIDE_KEY,
          JSON.stringify({ theme: next, expiresAt: getNextBoundaryTimestamp(now) })
        );
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      applyTheme(next);
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncTheme();
  });
});
