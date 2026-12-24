/* ==========================================================================
   Application Controller: Bilingual EN/AR (LTR/RTL), 3D Explorer Sync,
   Specification Tabs, Blueprint Lightbox, Team Filters & Scrollspy
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PROJECT_DATA;
  let currentLang = (() => {
    try { return localStorage.getItem('cc_lang') === 'ar' ? 'ar' : 'en'; }
    catch (_) { return 'en'; }
  })();
  let currentPartId = 0;
  let currentTeamFilter = 'all';
  let viewer = null;

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderAvatar(person, accentClass) {
    if (person.photo) {
      return `<div class="avatar ${accentClass}"><img src="${escapeHtml(person.photo)}" alt="${escapeHtml(person.name)}" loading="lazy" /></div>`;
    }
    return `<div class="avatar ${accentClass}" aria-hidden="true">${escapeHtml(person.initials)}</div>`;
  }

  function renderPartInspector(partId) {
    const t = DATA.i18n[currentLang];
    const part = t.explorer.parts[partId] || t.explorer.parts[0];
    currentPartId = part.id;

    $('part-badge').textContent = part.badge;
    $('part-subsystem').textContent = part.subsystem;
    $('part-title').textContent = part.title;
    $('part-desc').textContent = part.desc;
    $('step-index-label').textContent = `${part.id} / 8`;

    $('part-specs-list').innerHTML = part.specs.map((s) => `
      <div class="part-spec-row">
        <span class="part-spec-key">${escapeHtml(s.k)}</span>
        <span class="part-spec-val mono">${escapeHtml(s.v)}</span>
      </div>
    `).join('');

    const noteEl = $('part-note');
    noteEl.className = `part-note ${part.noteType === 'warn' ? 'warn' : ''}`;
    noteEl.innerHTML = `<strong>${escapeHtml(part.noteTitle)}</strong> ${escapeHtml(part.noteBody)}`;

    // Sync horizontal tabs
    document.querySelectorAll('.part-tab').forEach((btn) => {
      const id = Number(btn.dataset.partId);
      const active = id === part.id;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function selectPart(partId, focusCamera = true) {
    const clamped = ((partId % 9) + 9) % 9;
    renderPartInspector(clamped);
    if (focusCamera && viewer) {
      viewer.focusPart(clamped);
    }
  }

  function renderTeamGrid() {
    const t = DATA.i18n[currentLang];
    const filtered = currentTeamFilter === 'all'
      ? t.team.members
      : t.team.members.filter((m) => m.category === currentTeamFilter);

    const grid = $('team-grid');
    grid.dataset.odd = filtered.length > 1 && filtered.length % 2 === 1 ? 'true' : 'false';

    grid.innerHTML = filtered.map((m) => `
      <article class="member-card">
        <div class="member-card-top">
          <div class="member-kicker">
            <span class="member-index">${escapeHtml(m.index || '')}</span>
            <span class="member-track">${escapeHtml(m.track || '')}</span>
          </div>
          <div>
            <h4 class="member-name">${escapeHtml(m.name)}</h4>
            <p class="member-major">${escapeHtml(m.major)}</p>
          </div>
          <span class="member-role">${escapeHtml(m.role)}</span>
          <p class="member-bio">${escapeHtml(m.bio)}</p>
          ${Array.isArray(m.skills) && m.skills.length ? `
            <div class="member-skills">
              ${m.skills.map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join('')}
            </div>
          ` : ''}
        </div>
        <div class="member-footer">
          <span class="member-uni">${escapeHtml(m.university || '')}</span>
          <div class="member-links">
            ${m.email ? `
              <a class="member-email" href="mailto:${escapeHtml(m.email)}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>${escapeHtml(m.email)}</span>
              </a>
            ` : ''}
            ${m.linkedin ? `
              <a class="member-social" href="${escapeHtml(m.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
              </a>
            ` : ''}
          </div>
        </div>
      </article>
    `).join('');

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === currentTeamFilter);
    });
  }

  function renderLanguage(lang) {
    currentLang = lang;
    try { localStorage.setItem('cc_lang', lang); } catch (_) {}
    const t = DATA.i18n[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.pageTitle;

    // Header & Brand
    $('brand-name').textContent = t.brandName;
    $('brand-sub').textContent = t.brandSub;
    $('footer-brand-name').textContent = t.brandName;
    $('footer-brand-sub').textContent = t.brandSub;
    $('lang-switch-label').textContent = t.langSwitchLabel;
    $('lang-switch-code').textContent = t.langSwitchCode;

    document.querySelectorAll('[data-nav]').forEach((a) => {
      const key = a.dataset.nav;
      if (t.nav[key]) a.textContent = t.nav[key];
    });

    // Hero
    $('hero-eyebrow').textContent = t.hero.eyebrow;
    $('hero-title').textContent = t.hero.title;
    $('hero-desc').textContent = t.hero.desc;
    $('cta-explore-text').textContent = t.hero.ctaExplore;
    if ($('cta-brief-text')) $('cta-brief-text').textContent = t.hero.ctaBrief;
    $('cta-pdf-text').textContent = t.hero.ctaPdf;
    $('hero-panel-label').textContent = t.hero.panelLabel;
    $('hero-panel-tag').textContent = t.hero.panelTag;

    $('hero-meta-row').innerHTML = [
      t.hero.university,
      t.hero.department,
      t.hero.academicYear
    ].map((txt) => `<span class="meta-chip"><strong>${escapeHtml(txt)}</strong></span>`).join('');

    const supEl = $('hero-supervisors');
    if (t.team.supervisors && t.team.supervisors.length) {
      const supNames = t.team.supervisors.map((s) => s.name).join(' · ');
      supEl.innerHTML = `${escapeHtml(t.hero.supervisorsPrefix)} <span>${escapeHtml(supNames)}</span>`;
      supEl.style.display = '';
    } else {
      supEl.innerHTML = '';
      supEl.style.display = 'none';
    }

    $('hero-kpi-grid').innerHTML = t.hero.kpis.map((k) => `
      <div class="kpi-item">
        <div class="kpi-value">${escapeHtml(k.value)}</div>
        <div class="kpi-label">${escapeHtml(k.label)}</div>
      </div>
    `).join('');

    // Hero SVG labels
    $('svg-clean-gas').textContent = t.hero.schematic.cleanGas;
    $('svg-spray').textContent = t.hero.schematic.spray;
    $('svg-column').textContent = t.hero.schematic.column;
    $('svg-bed').textContent = t.hero.schematic.bed;
    $('svg-gas-in').textContent = t.hero.schematic.gasIn;
    $('svg-pump').textContent = t.hero.schematic.pump;
    $('svg-solvent').textContent = t.hero.schematic.solvent;
    $('svg-esp').textContent = t.hero.schematic.esp;

    // 3D Prototype Explorer
    $('exp-eyebrow').textContent = t.explorer.eyebrow;
    $('exp-title').textContent = t.explorer.title;
    $('exp-subtitle').textContent = t.explorer.subtitle;
    $('stage-hint').textContent = t.explorer.hint;
    $('legend-gas').textContent = t.explorer.legendGas;
    $('legend-liquid').textContent = t.explorer.legendLiquid;
    $('legend-heat').textContent = t.explorer.legendHeat;
    $('btn-toggle-orbit').textContent = t.explorer.btnOrbit;
    $('btn-toggle-flow').textContent = t.explorer.btnFlow;
    $('btn-reset-view').textContent = t.explorer.btnReset;

    const prevArrow = lang === 'ar' ? '→' : '←';
    const nextArrow = lang === 'ar' ? '←' : '→';
    $('btn-prev-part').textContent = `${prevArrow} ${t.explorer.btnPrev}`;
    $('btn-next-part').textContent = `${t.explorer.btnNext} ${nextArrow}`;

    $('parts-strip').innerHTML = t.explorer.parts.map((p) => `
      <button type="button" class="part-tab ${p.id === currentPartId ? 'active' : ''}" role="tab" aria-selected="${p.id === currentPartId}" data-part-id="${p.id}">
        <span class="part-tab-num">${p.id === 0 ? '00' : '0' + p.id}</span>
        <span>${escapeHtml(p.shortTab)}</span>
      </button>
    `).join('');

    document.querySelectorAll('.part-tab').forEach((btn) => {
      btn.addEventListener('click', () => selectPart(Number(btn.dataset.partId), true));
    });

    renderPartInspector(currentPartId);

    // Blueprint & Process Flow
    $('bp-eyebrow').textContent = t.blueprint.eyebrow;
    $('bp-title').textContent = t.blueprint.title;
    $('bp-subtitle').textContent = t.blueprint.subtitle;
    $('bp-drawing-label').textContent = t.blueprint.drawingLabel;
    $('bp-scale-label').textContent = t.blueprint.scaleLabel;
    $('bp-units-label').textContent = t.blueprint.unitsLabel;
    $('bp-units-val').textContent = t.blueprint.unitsVal;
    $('bp-zoom-btn').textContent = lang === 'ar' ? 'تكبير اللوحة' : 'Full View';
    $('lightbox-close').textContent = t.blueprint.modalClose;
    $('flow-liquid-title').textContent = t.blueprint.liquidTitle;
    $('flow-gas-title').textContent = t.blueprint.gasTitle;

    $('flow-liquid-steps').innerHTML = t.blueprint.liquidSteps.map((s, idx) => `
      <li class="flow-step">
        <span class="flow-step-idx">${idx + 1}</span>
        <div><strong>${escapeHtml(s.title)}</strong> — ${escapeHtml(s.desc)}</div>
      </li>
    `).join('');

    $('flow-gas-steps').innerHTML = t.blueprint.gasSteps.map((s, idx) => `
      <li class="flow-step">
        <span class="flow-step-idx">${idx + 1}</span>
        <div><strong>${escapeHtml(s.title)}</strong> — ${escapeHtml(s.desc)}</div>
      </li>
    `).join('');

    // Real Prototype & Lab Hardware Gallery
    if (t.gallery && $('gallery-grid')) {
      $('gal-eyebrow').textContent = t.gallery.eyebrow;
      $('gal-title').textContent = t.gallery.title;
      $('gal-subtitle').textContent = t.gallery.subtitle;
      $('gallery-grid').innerHTML = t.gallery.items.map((item, idx) => `
        <article class="gallery-card" role="button" tabindex="0" data-gallery-idx="${idx}" aria-label="${escapeHtml(item.title)}">
          <div class="gallery-media ${item.fit === 'contain' ? 'contain' : ''}">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" />
            <span class="gallery-tag">${escapeHtml(item.tag)}</span>
          </div>
          <div class="gallery-body">
            <h3 class="gallery-title">${escapeHtml(item.title)}</h3>
            <p class="gallery-caption">${escapeHtml(item.caption)}</p>
          </div>
        </article>
      `).join('');

      document.querySelectorAll('.gallery-card').forEach((card) => {
        const trigger = () => {
          const item = t.gallery.items[Number(card.dataset.galleryIdx)];
          const imgEl = card.querySelector('img');
          if (item && imgEl) openImageLightbox(imgEl.src, `${item.tag} — ${item.title}`);
        };
        card.addEventListener('click', trigger);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            trigger();
          }
        });
      });
    }

    // Specifications, Cut List, Math Proofs, Safety & Roadmap
    $('specs-eyebrow').textContent = t.specs.eyebrow;
    $('specs-title').textContent = t.specs.title;
    $('specs-subtitle').textContent = t.specs.subtitle;
    $('tab-btn-components').textContent = t.specs.tabs.components;
    $('tab-btn-cutlist').textContent = t.specs.tabs.cutlist;
    $('tab-btn-math').textContent = t.specs.tabs.math;
    $('tab-btn-safety').textContent = t.specs.tabs.safety;
    if ($('tab-btn-roadmap')) $('tab-btn-roadmap').textContent = t.specs.tabs.roadmap;

    $('comp-thead').innerHTML = `<tr>${t.specs.compHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>`;
    $('comp-tbody').innerHTML = t.specs.components.map((row) => `
      <tr>
        <td>${escapeHtml(row[0])}</td>
        <td class="val-cell">${escapeHtml(row[1])}</td>
        <td>${escapeHtml(row[2])}</td>
      </tr>
    `).join('');

    $('cut-thead').innerHTML = `<tr>${t.specs.cutHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>`;
    $('cut-tbody').innerHTML = t.specs.cutList.map((row) => `
      <tr>
        <td>${escapeHtml(row[0])}</td>
        <td class="val-cell">${escapeHtml(row[1])}</td>
        <td class="mono">${escapeHtml(row[2])}</td>
        <td>${escapeHtml(row[3])}</td>
      </tr>
    `).join('');
    $('cut-footnote').innerHTML = `<strong>${escapeHtml(t.specs.cutFootnoteTitle)}</strong> ${escapeHtml(t.specs.cutFootnoteBody)}`;

    $('math-grid').innerHTML = t.specs.mathCards.map((c) => `
      <article class="math-card">
        <h3 class="math-card-title">${escapeHtml(c.title)}</h3>
        <pre class="formula-box">${escapeHtml(c.formula)}</pre>
        <p class="math-explain">${escapeHtml(c.explain)}</p>
      </article>
    `).join('');

    $('safety-grid').innerHTML = t.specs.safetyItems.map((item, i) => `
      <article class="safety-item">
        <span class="safety-icon">0${i + 1}</span>
        <div class="safety-text">
          <strong>${escapeHtml(item.title)}</strong>
          ${escapeHtml(item.body)}
        </div>
      </article>
    `).join('');

    if (t.specs.roadmapRows && $('roadmap-tbody')) {
      $('roadmap-targets').innerHTML = t.specs.roadmapTargets.map((tg) => `
        <div class="target-box">
          <div class="target-val">${escapeHtml(tg.val)}</div>
          <div class="target-lbl">${escapeHtml(tg.lbl)}</div>
        </div>
      `).join('');
      $('roadmap-thead').innerHTML = `<tr>${t.specs.roadmapHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>`;
      $('roadmap-tbody').innerHTML = t.specs.roadmapRows.map((row) => `
        <tr>
          <td>${escapeHtml(row[0])}</td>
          <td class="val-cell">${escapeHtml(row[1])}</td>
          <td>${escapeHtml(row[2])}</td>
        </tr>
      `).join('');
      $('roadmap-footnote').innerHTML = `<strong>${escapeHtml(t.specs.roadmapFootnoteTitle)}</strong> ${escapeHtml(t.specs.roadmapFootnoteBody)}`;
    }

    // Team & Supervisors
    $('team-eyebrow').textContent = t.team.eyebrow;
    $('team-title').textContent = t.team.title;
    $('team-subtitle').textContent = t.team.subtitle;
    $('supervisors-heading').textContent = t.team.supervisorsLabel;
    $('members-heading').textContent = t.team.membersLabel;

    const supBlock = document.querySelector('.supervisors-block');
    if (t.team.supervisors && t.team.supervisors.length) {
      if (supBlock) supBlock.style.display = '';
      $('supervisors-grid').innerHTML = t.team.supervisors.map((s) => `
        <article class="supervisor-card">
          <div>
            <h4 class="member-name">${escapeHtml(s.name)}</h4>
            <p class="member-major" style="color:var(--accent-emerald);font-weight:500;">${escapeHtml(s.title)}</p>
            <p class="member-bio" style="margin-top:6px;">${escapeHtml(s.bio)}</p>
          </div>
        </article>
      `).join('');
    } else {
      if (supBlock) supBlock.style.display = 'none';
      $('supervisors-grid').innerHTML = '';
    }

    $('team-filters').innerHTML = t.team.filters.map((f) => `
      <button type="button" class="filter-btn ${f.key === currentTeamFilter ? 'active' : ''}" data-filter="${f.key}">
        ${escapeHtml(f.label)}
      </button>
    `).join('');

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentTeamFilter = btn.dataset.filter;
        renderTeamGrid();
      });
    });

    renderTeamGrid();

    // Footer
    $('footer-desc').textContent = t.footer.desc;
    $('footer-nav-title').textContent = t.footer.navTitle;
    $('footer-res-title').textContent = t.footer.resTitle;
    if ($('footer-brief-link')) $('footer-brief-link').textContent = t.footer.downloadBrief;
    $('footer-pdf-link').textContent = t.footer.downloadPdf;
    $('footer-bp-link').textContent = t.footer.viewBlueprint;
    $('footer-email-link').textContent = DATA.contact.email;
    $('footer-email-link').href = `mailto:${DATA.contact.email}`;
    $('footer-copyright').textContent = t.footer.copyright;
    $('footer-status').textContent = t.footer.statusNote;

    $('footer-nav-links').innerHTML = Object.entries(t.nav).map(([key, label]) => `
      <li><a href="#${key === 'overview' ? 'overview' : key}">${escapeHtml(label)}</a></li>
    `).join('');
  }

  function openImageLightbox(src, title) {
    const lightbox = $('blueprint-lightbox');
    const lightboxImg = $('lightbox-img');
    const lightboxTitle = $('lightbox-title');
    if (lightboxImg && src) lightboxImg.src = src;
    if (lightboxTitle && title) lightboxTitle.textContent = title;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    $('lightbox-close').focus();
  }

  function initInteractions() {
    // 1. Initialize 3D Rig Viewer
    viewer = new window.CarbonCapture3DViewer(
      $('rig-canvas'),
      $('hotspot-layer'),
      (partId) => selectPart(partId, false)
    );

    // 2. Language Toggle
    $('lang-toggle').addEventListener('click', () => {
      renderLanguage(currentLang === 'en' ? 'ar' : 'en');
    });

    // 3. 3D Controls
    $('btn-toggle-orbit').addEventListener('click', (e) => {
      const active = viewer.toggleAutoOrbit();
      e.currentTarget.classList.toggle('active', active);
    });

    $('btn-toggle-flow').addEventListener('click', (e) => {
      const active = viewer.toggleFlow();
      e.currentTarget.classList.toggle('active', active);
    });

    $('btn-reset-view').addEventListener('click', () => {
      viewer.resetView();
      renderPartInspector(0);
    });

    $('btn-zoom-in').addEventListener('click', () => viewer.zoomBy(0.18));
    $('btn-zoom-out').addEventListener('click', () => viewer.zoomBy(-0.18));
    $('btn-prev-part').addEventListener('click', () => selectPart(currentPartId - 1, true));
    $('btn-next-part').addEventListener('click', () => selectPart(currentPartId + 1, true));

    // Keyboard arrow navigation when explorer is focused
    $('explorer-shell').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectPart(currentLang === 'ar' ? currentPartId - 1 : currentPartId + 1, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectPart(currentLang === 'ar' ? currentPartId + 1 : currentPartId - 1, true);
      }
    });

    // 4. Specification Tabs
    document.querySelectorAll('.spec-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.specTab;
        document.querySelectorAll('.spec-tab-btn').forEach((b) => {
          const isMatch = b.dataset.specTab === target;
          b.classList.toggle('active', isMatch);
          b.setAttribute('aria-selected', String(isMatch));
        });
        document.querySelectorAll('.spec-panel').forEach((p) => {
          p.classList.toggle('active', p.id === `panel-${target}`);
        });
      });
    });

    // 5. Blueprint & Gallery Lightbox Modal
    const lightbox = $('blueprint-lightbox');
    const bpImg = $('blueprint-img');
    const openBlueprintLightbox = () => {
      const bpTitle = currentLang === 'ar'
        ? 'وحدة امتصاص CO₂ التجريبية — المخطط الهندسي A-001 (مقياس 1:5)'
        : 'Pilot CO₂ Absorption System — CAD Drawing A-001 (Scale 1:5)';
      openImageLightbox(bpImg ? bpImg.src : '', bpTitle);
    };
    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    $('blueprint-trigger').addEventListener('click', openBlueprintLightbox);
    $('blueprint-trigger').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openBlueprintLightbox();
      }
    });
    $('btn-open-lightbox').addEventListener('click', openBlueprintLightbox);
    $('lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });

    // 6. Mobile Drawer
    const menuBtn = $('mobile-menu-btn');
    const drawer = $('mobile-drawer');
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // 7. Scrollspy active nav links
    const sections = ['overview', 'prototype', 'blueprint', 'gallery', 'specs', 'team'];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('[data-nav]').forEach((a) => {
            a.classList.toggle('active', a.dataset.nav === id);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    sections.forEach((id) => {
      const el = $(id);
      if (el) observer.observe(el);
    });
  }

  // Boot
  renderLanguage(currentLang);
  initInteractions();
})();
