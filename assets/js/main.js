/* ==========================================================================
   Virtual Science Laboratory — Progressive Enhancement Scripts
   - Accessible mobile navigation toggle
   - Category filter & search for lab hub indexes
   - Active Table of Contents tracking on practical pages
   - Simulation fullscreen & print worksheet actions
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Mobile Navigation Toggle */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 2. Lab Index Filtering & Live Search */
  const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
  const searchInput = document.querySelector('[data-lab-search]');
  const labCards = document.querySelectorAll('.lab-card[data-topic]');
  const emptyState = document.querySelector('.empty-state');
  const countEl = document.querySelector('[data-visible-count]');

  if (labCards.length > 0 && (filterPills.length > 0 || searchInput)) {
    let activeFilter = 'all';

    const applyFilters = () => {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      let visible = 0;

      labCards.forEach((card) => {
        const topic = card.getAttribute('data-topic') || '';
        const text = card.textContent.toLowerCase();
        const matchesTopic = activeFilter === 'all' || topic === activeFilter;
        const matchesQuery = !query || text.includes(query);
        const show = matchesTopic && matchesQuery;

        card.classList.toggle('is-hidden', !show);
        if (show) visible += 1;
      });

      if (emptyState) {
        emptyState.classList.toggle('visible', visible === 0);
      }
      document.querySelectorAll('.subject-group').forEach((group) => {
        const visibleInGroup = group.querySelectorAll('.lab-card:not(.is-hidden)').length;
        group.classList.toggle('is-hidden', visibleInGroup === 0);
      });
      if (countEl) {
        countEl.textContent = String(visible);
      }
    };

    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        filterPills.forEach((p) => {
          p.classList.remove('active');
          p.setAttribute('aria-pressed', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-pressed', 'true');
        activeFilter = pill.getAttribute('data-filter') || 'all';
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }
  }

  /* 3. Scroll-Spy for Lab Manual Table of Contents */
  const tocLinks = document.querySelectorAll('.lab-toc a[href^="#"]');
  if (tocLinks.length > 0 && 'IntersectionObserver' in window) {
    const sections = Array.from(tocLinks)
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            tocLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-20% 0px -68% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* 4. Simulation Fullscreen Toggle */
  document.querySelectorAll('[data-fullscreen-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-fullscreen-target');
      const target = document.getElementById(targetId);
      if (!target) return;

      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else if (target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
      }
    });
  });

  /* 5. Print Worksheet Buttons */
  document.querySelectorAll('[data-print-manual]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });
})();
