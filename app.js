/* ==========================================================================
   Dynamic Renderer & Interactive Logic — Driven 100% by data.js
   ========================================================================== */

(function () {
  "use strict";

  const data = window.SITE_DATA || { profile: {}, sections: [], publications: [] };
  const publications = Array.isArray(data.publications) ? data.publications : [];
  const sections = Array.isArray(data.sections) ? data.sections : [];
  const profile = data.profile || {};

  const state = {
    typeFilter: "all",
    topicFilter: "all",
    searchQuery: "",
    groupBy: "type", // "type" | "year"
    expandedLists: {} // sectionColId -> boolean
  };

  const TYPE_META = [
    { key: "preprint", tabLabel: "Preprints", heading: "Preprints & Submitted Manuscripts" },
    { key: "journal", tabLabel: "Journals", heading: "International Peer-Reviewed Journal Articles" },
    { key: "conference", tabLabel: "Conferences & Workshops", heading: "Refereed Conference & Workshop Proceedings" },
    { key: "thesis", tabLabel: "Thesis", heading: "Doctoral Thesis" }
  ];

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------------- Theme Management ----------------
  function initTheme() {
    const saved = localStorage.getItem("kbm-theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    updateThemeIcon();

    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("kbm-theme", next);
        updateThemeIcon();
      });
    }
  }

  function updateThemeIcon() {
    const btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    btn.innerHTML = isDark
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  }

  // ---------------- Toast & Clipboard ----------------
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("site-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function copyToClipboard(text, confirmMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(confirmMsg);
      });
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(confirmMsg);
    }
  }

  // ---------------- Dynamic Navbar, Hero & Footer ----------------
  function renderNavbar() {
    const brandEl = document.getElementById("nav-brand-link");
    if (brandEl && profile.navBrand) {
      brandEl.textContent = profile.navBrand;
    }

    const navList = document.getElementById("primary-nav-links");
    if (!navList) return;

    const items = ['<li><a href="#about" class="active" id="nav-link-about">About</a></li>'];
    sections.forEach(function (sec) {
      if (sec.enabled === false || sec.showInNav === false) return;
      const label = sec.navLabel || sec.title;
      items.push(`<li><a href="#${escapeHtml(sec.id)}" id="nav-link-${escapeHtml(sec.id)}">${escapeHtml(label)}</a></li>`);
    });

    if (data.notesPage && data.notesPage.enabled !== false) {
      const notesLabel = data.notesPage.navLabel || "Notes";
      items.push(`<li><a href="notes.html" id="nav-link-notes">${escapeHtml(notesLabel)}</a></li>`);
    }

    if (profile.showCvInNav !== false && profile.cvUrl) {
      const isExternalPdf = /\.pdf($|\?)/i.test(profile.cvUrl);
      const targetAttr = isExternalPdf ? ' target="_blank" rel="noopener noreferrer"' : "";
      items.push(`<li><a href="${escapeHtml(profile.cvUrl)}" id="nav-link-cv"${targetAttr}>CV</a></li>`);
    }

    navList.innerHTML = items.join("");
  }

  function renderHero() {
    const mount = document.getElementById("hero-mount");
    if (!mount) return;

    const showPhoto = profile.showPhoto !== false && Boolean(profile.photoUrl);
    const gridClass = showPhoto ? "container hero-grid" : "container hero-grid no-photo";

    const affiliationsHtml = (profile.affiliations || [])
      .map(function (aff) {
        if (aff.url) {
          return `<a href="${escapeHtml(aff.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(aff.label)}</a>`;
        }
        return escapeHtml(aff.label);
      })
      .join(" · ");

    const bioHtml = (profile.bioParagraphs || [])
      .map(function (p) {
        return `<p class="hero-bio">${p}</p>`;
      })
      .join("");

    const linksHtml = (profile.links || [])
      .map(function (lnk, idx) {
        const isPrimary = Boolean(lnk.primary);
        const url = isPrimary && profile.cvUrl ? profile.cvUrl : lnk.url;
        const isExternal = /^https?:\/\//i.test(url) || /\.pdf($|\?)/i.test(url);
        const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        const arrow = /^https?:\/\//i.test(url) ? " ↗" : "";
        const icon = isPrimary
          ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>'
          : "";
        return `<a href="${escapeHtml(url)}" class="profile-btn${isPrimary ? " primary" : ""}" id="hero-btn-${idx}"${targetAttr}>${icon}${escapeHtml(lnk.label)}${arrow}</a>`;
      })
      .join("");

    const contactItems = [];
    if (profile.email) {
      contactItems.push(`
        <span class="contact-item">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2"></rect>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
          </svg>
          <a href="mailto:${escapeHtml(profile.email)}" class="email-mono" id="hero-email-link">${escapeHtml(profile.email)}</a>
          <button type="button" class="copy-inline-btn" id="copy-email-btn" aria-label="Copy email address">Copy</button>
        </span>`);
    }
    if (profile.office) {
      contactItems.push(`
        <span class="contact-item">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span>${escapeHtml(profile.office)}</span>
        </span>`);
    }

    const portraitHtml = showPhoto
      ? `<div class="portrait-col">
           <div class="portrait-frame">
             <img src="${escapeHtml(profile.photoUrl)}" alt="Portrait of ${escapeHtml(profile.name)}" class="portrait-img" width="750" height="1000" />
           </div>
           ${profile.photoCaption ? `<div class="portrait-caption">${escapeHtml(profile.photoCaption)}</div>` : ""}
         </div>`
      : "";

    mount.className = gridClass;
    mount.innerHTML = `
      <div class="hero-content">
        <h1 class="hero-title">${escapeHtml(profile.name || "")}</h1>
        ${profile.roleSubtitle ? `<p class="hero-subtitle">${escapeHtml(profile.roleSubtitle)}</p>` : ""}
        ${affiliationsHtml ? `<p class="hero-affiliation">${affiliationsHtml}</p>` : ""}
        ${bioHtml}
        ${contactItems.length ? `<div class="contact-strip" aria-label="Contact information">${contactItems.join("")}</div>` : ""}
        ${linksHtml ? `<div class="profile-links">${linksHtml}</div>` : ""}
      </div>
      ${portraitHtml}`;

    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn && profile.email) {
      copyEmailBtn.addEventListener("click", function () {
        copyToClipboard(profile.email, `Copied ${profile.email} to clipboard`);
      });
    }
  }

  function renderFooter() {
    const footerEl = document.getElementById("footer-mount");
    if (!footerEl) return;
    const externalLinks = (profile.links || [])
      .filter(function (l) { return /^https?:\/\//i.test(l.url); })
      .slice(0, 4)
      .map(function (l) {
        return `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`;
      })
      .join("");

    footerEl.innerHTML = `
      <div>
        <strong>${escapeHtml(profile.name || "")}${profile.honorific ? ", " + escapeHtml(profile.honorific) : ""}</strong> · Institute of Computer Science, Czech Academy of Sciences · Prague
      </div>
      <div class="footer-links">
        ${profile.email ? `<a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>` : ""}
        ${externalLinks}
      </div>`;
  }

  // ---------------- Modular Section Renderers ----------------
  function renderColumnBlock(col, blockKey) {
    if (!col) return "";
    const headingHtml = col.heading ? `<h3 class="sub-heading">${escapeHtml(col.heading)}</h3>` : "";
    const items = Array.isArray(col.items) ? col.items : [];
    const kind = col.kind || "timeline";

    if (kind === "timeline") {
      const listHtml = items
        .map(function (it) {
          return `
            <li class="timeline-entry">
              <span class="timeline-date">${escapeHtml(it.date || "")}</span>
              <div>
                <div class="timeline-role">${escapeHtml(it.title || "")}</div>
                ${it.place ? `<p class="timeline-place">${escapeHtml(it.place)}</p>` : ""}
                ${it.detail ? `<p class="timeline-detail">${it.detail}</p>` : ""}
              </div>
            </li>`;
        })
        .join("");
      const foot = col.footnote ? `<p class="timeline-detail" style="margin-top: 0.9rem;">${col.footnote}</p>` : "";
      return `<div>${headingHtml}<ul class="timeline-list">${listHtml}</ul>${foot}</div>`;
    }

    if (kind === "talks") {
      const limit = col.initialLimit || 0;
      const isExpanded = Boolean(state.expandedLists[blockKey]);
      const visible = limit > 0 && !isExpanded ? items.slice(0, limit) : items;
      const listHtml = visible
        .map(function (t) {
          const meta = [t.venue, t.location].filter(Boolean).map(escapeHtml).join(" · ");
          return `
            <li class="talk-item">
              <span class="talk-date">${escapeHtml(t.date || "")}</span>
              <div>
                <div class="talk-title">${escapeHtml(t.title || "")}</div>
                ${meta ? `<div class="talk-venue">${meta}</div>` : ""}
              </div>
            </li>`;
        })
        .join("");
      const btnHtml =
        limit > 0 && items.length > limit
          ? `<button type="button" class="show-more-btn" data-expand-list="${escapeHtml(blockKey)}" id="expand-btn-${escapeHtml(blockKey)}">${
              isExpanded ? "Show fewer items" : `Show all ${items.length} items`
            }</button>`
          : "";
      return `<div>${headingHtml}<ul class="talks-compact-list">${listHtml}</ul>${btnHtml}</div>`;
    }

    if (kind === "cards") {
      const cardsHtml = items
        .map(function (c) {
          return `
            <div class="service-card">
              ${c.title ? `<div class="timeline-role">${escapeHtml(c.title)}</div>` : ""}
              ${c.description ? `<p>${c.description}</p>` : ""}
            </div>`;
        })
        .join("");
      return `<div>${headingHtml}${cardsHtml}</div>`;
    }

    if (kind === "bullets") {
      const bulletsHtml = items.map(function (b) { return `<li>${b}</li>`; }).join("");
      return `<div>${headingHtml}<ul class="custom-bullet-list">${bulletsHtml}</ul></div>`;
    }

    return "";
  }

  function renderCardsSection(sec) {
    const colsStyle = sec.columns === 2 ? ' style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));"' : "";
    const cards = (sec.items || [])
      .map(function (item) {
        const tagsHtml = (item.tags || [])
          .map(function (tag) { return `<span class="topic-tag">${escapeHtml(tag)}</span>`; })
          .join("");
        const titleInner = item.url
          ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>`
          : escapeHtml(item.title);
        return `
          <article class="research-pillar">
            <div>
              ${item.eyebrow ? `<div class="pillar-index">${escapeHtml(item.eyebrow)}</div>` : ""}
              <h3 class="pillar-title">${titleInner}</h3>
              ${item.description ? `<p class="pillar-desc">${item.description}</p>` : ""}
            </div>
            ${tagsHtml ? `<div class="pillar-tags">${tagsHtml}</div>` : ""}
          </article>`;
      })
      .join("");
    return `<div class="research-grid"${colsStyle}>${cards}</div>`;
  }

  function renderPublicationsShell(sec) {
    // Only render category tabs that have at least 1 entry in `publications`
    const existingTypes = new Set(publications.map(function (p) { return p.type; }));
    let tabsHtml = `<button type="button" class="filter-tab active" data-type="all" id="tab-all">All <span class="tab-count" id="count-all">${publications.length}</span></button>`;
    TYPE_META.forEach(function (tm) {
      if (!existingTypes.has(tm.key)) return;
      tabsHtml += `<button type="button" class="filter-tab" data-type="${tm.key}" id="tab-${tm.key}">${escapeHtml(tm.tabLabel)} <span class="tab-count" id="count-${tm.key}">0</span></button>`;
    });

    const topics = Array.isArray(sec.topicFilters) && sec.topicFilters.length > 0
      ? sec.topicFilters
      : [{ id: "all", label: "All Topics" }];

    const topicsHtml = topics
      .map(function (tf, i) {
        return `<button type="button" class="topic-chip${i === 0 ? " active" : ""}" data-topic="${escapeHtml(tf.id)}" id="topic-${escapeHtml(tf.id)}">${escapeHtml(tf.label)}</button>`;
      })
      .join("");

    return `
      <div class="pub-toolbar" role="region" aria-label="Filter and search publications">
        <div class="pub-toolbar-top">
          <div class="filter-tabs" role="tablist" aria-label="Publication category">
            ${tabsHtml}
          </div>
          <div class="group-toggle" role="group" aria-label="Group publications">
            <button type="button" class="group-btn active" id="group-by-type-btn">By Type</button>
            <button type="button" class="group-btn" id="group-by-year-btn">By Year</button>
          </div>
        </div>
        <div class="pub-toolbar-bottom">
          <div class="topic-filter-row" aria-label="Filter by research topic">
            ${topicsHtml}
          </div>
          <div class="search-box">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="search" class="search-input" id="pub-search-input" placeholder="Search title, co-author, venue, year…" aria-label="Search publications" />
            <button type="button" class="search-clear" id="pub-search-clear" aria-label="Clear search">×</button>
          </div>
        </div>
      </div>
      <div id="publications-container" aria-live="polite"></div>`;
  }

  function renderAllSections() {
    const mainMount = document.getElementById("sections-mount");
    if (!mainMount) return;

    const htmlParts = [];
    sections.forEach(function (sec) {
      if (sec.enabled === false) return;

      let bodyHtml = "";
      if (sec.type === "cards") {
        bodyHtml = renderCardsSection(sec);
      } else if (sec.type === "publications") {
        bodyHtml = renderPublicationsShell(sec);
      } else if (sec.type === "two-column") {
        bodyHtml = `
          <div class="two-col-grid">
            ${renderColumnBlock(sec.left, sec.id + "-left")}
            ${renderColumnBlock(sec.right, sec.id + "-right")}
          </div>`;
      } else if (sec.type === "timeline") {
        bodyHtml = renderColumnBlock({ kind: "timeline", items: sec.items, footnote: sec.footnote }, sec.id);
      } else if (sec.type === "bullets") {
        bodyHtml = renderColumnBlock({ kind: "bullets", items: sec.items }, sec.id);
      } else if (sec.type === "prose") {
        bodyHtml = (sec.paragraphs || [])
          .map(function (p) { return `<p class="hero-bio">${p}</p>`; })
          .join("");
      }

      htmlParts.push(`
        <section class="section" id="${escapeHtml(sec.id)}">
          <div class="container">
            <div class="section-header">
              <h2 class="section-title">${escapeHtml(sec.title || "")}</h2>
              ${sec.note ? `<p class="section-note">${escapeHtml(sec.note)}</p>` : ""}
            </div>
            ${bodyHtml}
          </div>
        </section>`);
    });

    mainMount.innerHTML = htmlParts.join("");

    // Bind expandable talk/item lists
    mainMount.querySelectorAll("[data-expand-list]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-expand-list");
        state.expandedLists[key] = !state.expandedLists[key];
        renderAllSections();
        bindPublicationControls();
        renderPublications();
      });
    });
  }

  // ---------------- Publications Explorer & BibTeX ----------------
  function buildBibtex(pub) {
    const authorsBib = (pub.authors || []).join(" and ");
    const key = pub.bibtexKey || ("Manoorkar" + pub.year + pub.id);
    if (pub.type === "journal") {
      const lines = [
        `@article{${key},`,
        `  author  = {${authorsBib}},`,
        `  title   = {${pub.title}},`,
        `  journal = {${pub.venue}},`,
        `  year    = {${pub.year}}${pub.doi ? "," : ""}`
      ];
      if (pub.doi) lines.push(`  doi     = {${pub.doi}}`);
      lines.push("}");
      return lines.join("\n");
    }
    if (pub.type === "conference") {
      const lines = [
        `@inproceedings{${key},`,
        `  author    = {${authorsBib}},`,
        `  title     = {${pub.title}},`,
        `  booktitle = {${pub.venue}},`,
        `  year      = {${pub.year}}${pub.venueDetails ? "," : ""}`
      ];
      if (pub.venueDetails) lines.push(`  note      = {${pub.venueDetails}}`);
      lines.push("}");
      return lines.join("\n");
    }
    if (pub.type === "thesis") {
      return [
        `@phdthesis{${key},`,
        `  author = {${authorsBib}},`,
        `  title  = {${pub.title}},`,
        `  school = {Vrije Universiteit Amsterdam},`,
        `  year   = {${pub.year}}${pub.doi ? "," : ""}`,
        ...(pub.doi ? [`  doi    = {${pub.doi}}`] : []),
        "}"
      ].join("\n");
    }
    const lines = [
      `@misc{${key},`,
      `  author        = {${authorsBib}},`,
      `  title         = {${pub.title}},`,
      `  year          = {${pub.year}}${pub.arxiv ? "," : ""}`
    ];
    if (pub.arxiv) {
      lines.push(`  eprint        = {${pub.arxiv}},`);
      lines.push(`  archivePrefix = {arXiv},`);
      lines.push(`  url           = {https://arxiv.org/abs/${pub.arxiv}}`);
    }
    lines.push("}");
    return lines.join("\n");
  }

  function matchesFilters(pub) {
    if (state.typeFilter !== "all" && pub.type !== state.typeFilter) return false;
    if (state.topicFilter !== "all" && (!pub.topics || !pub.topics.includes(state.topicFilter))) return false;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const haystack = [
        pub.id,
        pub.title,
        (pub.authors || []).join(" "),
        pub.venue,
        pub.venueDetails || "",
        String(pub.year),
        pub.arxiv || "",
        pub.doi || ""
      ].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }

  function formatAuthors(authors) {
    return (authors || [])
      .map(function (name) {
        if (name.toLowerCase().includes("manoorkar")) {
          return `<span class="me">${escapeHtml(name)}</span>`;
        }
        return escapeHtml(name);
      })
      .join(", ");
  }

  function renderPubItem(pub) {
    const primaryUrl = pub.doi
      ? `https://doi.org/${pub.doi}`
      : pub.arxiv
      ? `https://arxiv.org/abs/${pub.arxiv}`
      : pub.pdf || null;

    const codeClass = pub.type === "preprint" ? "pub-code preprint" : pub.type === "thesis" ? "pub-code thesis" : "pub-code";
    const titleHtml = primaryUrl
      ? `<a href="${escapeHtml(primaryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.title)}</a>`
      : escapeHtml(pub.title);

    const venueSuffix = pub.venueDetails ? `, ${escapeHtml(pub.venueDetails)}` : "";
    const bibtex = buildBibtex(pub);

    let badges = "";
    if (pub.doi) {
      badges += `<a class="pub-badge-link" href="https://doi.org/${escapeHtml(pub.doi)}" target="_blank" rel="noopener noreferrer" id="doi-link-${escapeHtml(pub.id)}">DOI ↗</a>`;
    }
    if (pub.arxiv) {
      badges += `<a class="pub-badge-link arxiv" href="https://arxiv.org/abs/${escapeHtml(pub.arxiv)}" target="_blank" rel="noopener noreferrer" id="arxiv-link-${escapeHtml(pub.id)}">arXiv:${escapeHtml(pub.arxiv)} ↗</a>`;
    }
    if (pub.pdf) {
      badges += `<a class="pub-badge-link" href="${escapeHtml(pub.pdf)}" target="_blank" rel="noopener noreferrer" id="pdf-link-${escapeHtml(pub.id)}">PDF ↗</a>`;
    }
    if (pub.abstract) {
      badges += `<button type="button" class="pub-toggle-btn" data-drawer="abs-${escapeHtml(pub.id)}" id="abs-btn-${escapeHtml(pub.id)}">Abstract</button>`;
    }
    badges += `<button type="button" class="pub-toggle-btn" data-drawer="bib-${escapeHtml(pub.id)}" id="bib-btn-${escapeHtml(pub.id)}">BibTeX</button>`;

    const abstractDrawer = pub.abstract
      ? `<div class="pub-drawer" id="abs-${escapeHtml(pub.id)}">${escapeHtml(pub.abstract)}</div>`
      : "";

    const bibtexDrawer = `
      <div class="pub-drawer" id="bib-${escapeHtml(pub.id)}">
        <div class="bibtex-header">
          <span>BibTeX citation</span>
          <button type="button" class="copy-inline-btn" data-copy-bib="${escapeHtml(pub.id)}" id="copy-bib-btn-${escapeHtml(pub.id)}">Copy BibTeX</button>
        </div>
        <pre class="bibtex-pre" id="bib-raw-${escapeHtml(pub.id)}">${escapeHtml(bibtex)}</pre>
      </div>`;

    return `
      <li class="pub-item" id="pub-entry-${escapeHtml(pub.id)}">
        <div class="${codeClass}">[${escapeHtml(pub.id)}]</div>
        <div class="pub-body">
          <h3 class="pub-title">${titleHtml}</h3>
          <p class="pub-authors">${formatAuthors(pub.authors)}</p>
          <p class="pub-venue"><em>${escapeHtml(pub.venue)}</em>${venueSuffix} (${escapeHtml(pub.year)})</p>
          <div class="pub-actions">${badges}</div>
          ${abstractDrawer}
          ${bibtexDrawer}
        </div>
      </li>`;
  }

  function updateTabCounts() {
    const counts = { all: 0, preprint: 0, journal: 0, conference: 0, thesis: 0 };
    publications.forEach(function (pub) {
      const topicOk = state.topicFilter === "all" || (pub.topics && pub.topics.includes(state.topicFilter));
      let searchOk = true;
      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        const haystack = [pub.id, pub.title, (pub.authors || []).join(" "), pub.venue, pub.venueDetails || "", String(pub.year)].join(" ").toLowerCase();
        searchOk = haystack.includes(q);
      }
      if (topicOk && searchOk) {
        counts.all += 1;
        if (counts[pub.type] !== undefined) counts[pub.type] += 1;
      }
    });

    Object.keys(counts).forEach(function (key) {
      const el = document.getElementById(`count-${key}`);
      if (el) el.textContent = counts[key];
    });
  }

  function renderPublications() {
    const container = document.getElementById("publications-container");
    if (!container) return;

    updateTabCounts();
    const filtered = publications.filter(matchesFilters);

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">No publications match the current filter. <button type="button" class="copy-inline-btn" id="reset-filters-btn">Reset filters</button></div>`;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          state.typeFilter = "all";
          state.topicFilter = "all";
          state.searchQuery = "";
          const input = document.getElementById("pub-search-input");
          const clearBtn = document.getElementById("pub-search-clear");
          if (input) input.value = "";
          if (clearBtn) clearBtn.classList.remove("visible");
          document.querySelectorAll(".filter-tab").forEach(function (t) {
            t.classList.toggle("active", t.getAttribute("data-type") === "all");
          });
          document.querySelectorAll(".topic-chip").forEach(function (c) {
            c.classList.toggle("active", c.getAttribute("data-topic") === "all");
          });
          renderPublications();
        });
      }
      return;
    }

    let html = "";
    if (state.groupBy === "type") {
      TYPE_META.forEach(function (tm) {
        const groupItems = filtered.filter(function (p) { return p.type === tm.key; });
        if (groupItems.length === 0) return;
        html += `
          <div class="pub-group">
            <h3 class="pub-group-heading">
              <span>${escapeHtml(tm.heading)}</span>
              <span class="pub-group-count">${groupItems.length} ${groupItems.length === 1 ? "entry" : "entries"}</span>
            </h3>
            <ol class="pub-list">
              ${groupItems.map(renderPubItem).join("")}
            </ol>
          </div>`;
      });
    } else {
      const years = Array.from(new Set(filtered.map(function (p) { return p.year; }))).sort(function (a, b) { return b - a; });
      years.forEach(function (yr) {
        const groupItems = filtered.filter(function (p) { return p.year === yr; });
        html += `
          <div class="pub-group">
            <h3 class="pub-group-heading">
              <span>${escapeHtml(yr)}</span>
              <span class="pub-group-count">${groupItems.length} ${groupItems.length === 1 ? "entry" : "entries"}</span>
            </h3>
            <ol class="pub-list">
              ${groupItems.map(renderPubItem).join("")}
            </ol>
          </div>`;
      });
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-drawer]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("data-drawer");
        const drawer = document.getElementById(targetId);
        if (!drawer) return;
        const isOpen = drawer.classList.toggle("open");
        btn.classList.toggle("open", isOpen);
      });
    });

    container.querySelectorAll("[data-copy-bib]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pubId = btn.getAttribute("data-copy-bib");
        const raw = document.getElementById(`bib-raw-${pubId}`);
        if (raw) {
          copyToClipboard(raw.textContent, `Copied BibTeX [${pubId}] to clipboard`);
        }
      });
    });
  }

  function bindPublicationControls() {
    document.querySelectorAll(".filter-tab").forEach(function (tab) {
      tab.classList.toggle("active", tab.getAttribute("data-type") === state.typeFilter);
      tab.addEventListener("click", function () {
        state.typeFilter = tab.getAttribute("data-type") || "all";
        document.querySelectorAll(".filter-tab").forEach(function (t) {
          t.classList.toggle("active", t === tab);
        });
        renderPublications();
      });
    });

    document.querySelectorAll(".topic-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-topic") === state.topicFilter);
      chip.addEventListener("click", function () {
        state.topicFilter = chip.getAttribute("data-topic") || "all";
        document.querySelectorAll(".topic-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        renderPublications();
      });
    });

    const searchInput = document.getElementById("pub-search-input");
    const clearBtn = document.getElementById("pub-search-clear");
    if (searchInput) {
      searchInput.value = state.searchQuery;
      searchInput.addEventListener("input", function () {
        state.searchQuery = searchInput.value.trim();
        if (clearBtn) clearBtn.classList.toggle("visible", state.searchQuery.length > 0);
        renderPublications();
      });
    }
    if (clearBtn && searchInput) {
      clearBtn.classList.toggle("visible", state.searchQuery.length > 0);
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        state.searchQuery = "";
        clearBtn.classList.remove("visible");
        renderPublications();
        searchInput.focus();
      });
    }

    const groupTypeBtn = document.getElementById("group-by-type-btn");
    const groupYearBtn = document.getElementById("group-by-year-btn");
    if (groupTypeBtn && groupYearBtn) {
      groupTypeBtn.classList.toggle("active", state.groupBy === "type");
      groupYearBtn.classList.toggle("active", state.groupBy === "year");
      groupTypeBtn.addEventListener("click", function () {
        state.groupBy = "type";
        groupTypeBtn.classList.add("active");
        groupYearBtn.classList.remove("active");
        renderPublications();
      });
      groupYearBtn.addEventListener("click", function () {
        state.groupBy = "year";
        groupYearBtn.classList.add("active");
        groupTypeBtn.classList.remove("active");
        renderPublications();
      });
    }
  }

  function initNavInteractions() {
    const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
    const navLinks = document.getElementById("primary-nav-links");
    if (mobileMenuBtn && navLinks) {
      mobileMenuBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          navLinks.classList.remove("open");
          mobileMenuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const secElements = document.querySelectorAll("main section[id]");
    const navAnchors = document.querySelectorAll("#primary-nav-links a[href^='#']");
    if ("IntersectionObserver" in window && secElements.length > 0) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navAnchors.forEach(function (a) {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
      );
      secElements.forEach(function (sec) {
        observer.observe(sec);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    renderNavbar();
    renderHero();
    renderAllSections();
    renderFooter();
    bindPublicationControls();
    renderPublications();
    initNavInteractions();
  });
})();
