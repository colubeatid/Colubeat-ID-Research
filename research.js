/* ═══ SHARED RESEARCH BLOCKS (research.js) ═══
   The company catalogue and the article feeds, written once and used by the homepage
   archive, companies.html and insights.html. All data comes from data.js.
   Load it after data.js:  <script src="research.js"></script> */
window.ColubeatResearch = (function () {
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const aj = (o) => esc(JSON.stringify(o));
  const shortDate = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

  /* ── analytics: fires gtag / plausible / dataLayer if present, otherwise does nothing ── */
  function track(event, props) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", event, props || {});
      else if (typeof window.plausible === "function") window.plausible(event, { props: props || {} });
      else if (window.dataLayer) window.dataLayer.push(Object.assign({ event: event }, props || {}));
    } catch (e) { /* analytics must never break the page */ }
  }
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-analytics]");
    if (!el) return;
    let props = {};
    try { props = JSON.parse(el.dataset.analyticsProps || "{}"); } catch (err) { }
    track(el.dataset.analytics, props);
  });

  /* ── reveal on scroll ── */
  let io = null;
  function revealNow() {
    const els = document.querySelectorAll(".rv:not(.in)");
    if (REDUCED || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    io = io || new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
  }

  /* ── cursor spotlight on cards (mouse only) ── */
  if (matchMedia("(hover: hover)").matches && !REDUCED) {
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest(".start-card, .cover, .latest");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + 18 + "px");
      c.style.setProperty("--my", e.clientY - r.top + 18 + "px");
    }, { passive: true });
  }

  /* ── COMPANY CATALOGUE: status / sector / region filters + covers ── */
  function catalog(filtersEl, listEl) {
    const state = { status: "All", sector: "All", geo: "All" };

    function renderFilters() {
      const used = (key, list) => list.filter((v) => v === "All" || publishedTheses.some((t) => t[key] === v));
      const group = (label, key, values, current, names) => `<div class="fg"><span class="fg-l">${label}</span>${values.map((v) => `<button class="chip" data-filter="${key}:${esc(v)}" aria-pressed="${current === v}">${esc(names ? names[v] : v)}</button>`).join("")}</div>`;
      filtersEl.innerHTML =
        group("Status", "status", STATUSES, state.status, STATUS_LABELS) +
        group("Sector", "sector", used("sector", SECTORS), state.sector) +
        group("Region", "geo", used("geo", GEOS), state.geo);
    }

    function renderList() {
      const list = publishedTheses
        .filter((t) => (state.status === "All" || t.status === state.status) && (state.sector === "All" || t.sector === state.sector) && (state.geo === "All" || t.geo === state.geo))
        .sort((a, b) => new Date(lastActivity(b)) - new Date(lastActivity(a)));
      if (!list.length) { listEl.innerHTML = `<p class="empty">No companies match these filters.</p>`; return; }
      listEl.innerHTML = `<div class="grid">${list.map((t) => {
        const p = t.position;
        const showPos = posVisible(t) && p.status !== "no_position";
        const count = publicationCount(t);
        const props = { ticker: t.ticker, company_slug: t.ticker, position_status: posVisible(t) ? p.status : "private", publication_count: count };
        return `<article class="rv">
          <a class="cover ${t.status === "closed" ? "closed" : ""}" href="${companyUrl(t)}"
             data-analytics="company_research_card_click" data-analytics-props="${aj(props)}">
            <span class="cover-media">
              ${t.image ? `<img ${imgAttrs(t.image, "(max-width: 760px) 100vw, (max-width: 980px) 50vw, 380px", 1200)} alt="${esc(t.company)}" loading="lazy" decoding="async" data-rm>` : ""}
              ${showPos ? `<span class="cover-pos">${posBadge(p)}</span>` : ""}
            </span>
            <span class="cover-head">
              <span class="cover-tk">${isNew(t) ? '<span class="new">New</span>' : ""}${t.ticker}</span>
              <span class="status s-${t.status}"><i aria-hidden="true"></i>${STATUS_LABELS[t.status] || t.status}</span>
            </span>
            <span class="cover-name">${esc(t.company)}</span>
            <span class="cover-desc">${esc(t.cardDescription ?? t.summary)}</span>
            <span class="cover-foot">
              <span class="cover-meta"><span>${esc(t.sector)} · ${esc(t.geo)}</span><span>Updated ${shortDate(lastActivity(t))}</span></span>
              <span class="more">${publicationCta(count)} <i aria-hidden="true">→</i></span>
            </span>
          </a>
        </article>`;
      }).join("")}</div>`;
      revealNow();
    }

    // filter clicks only affect this catalogue
    filtersEl.addEventListener("click", (e) => {
      const f = e.target.closest("[data-filter]");
      if (!f) return;
      const [k, v] = f.dataset.filter.split(":");
      state[k] = v;
      renderFilters();
      renderList();
    });
    renderFilters();
    renderList();
  }

  /* ── ARTICLE FEED: one featured piece + rows (Insights, Accounting Required) ── */
  function feed(box, items, opts) {
    const now = new Date();
    if (!items.length) { box.innerHTML = `<p class="empty">Nothing here yet.</p>`; return; }
    const sorted = [...items].sort((a, b) => new Date(b.date) - new Date(a.date));
    // a piece marked featured: true leads the feed; otherwise the newest one does
    const pick = opts.useFeatured ? sorted.find((i) => i.featured) : null;
    const f = pick || sorted[0];
    const rest = sorted.filter((i) => i !== f);
    const tag = (i) => (opts.issue ? `#${i.issue} · ` : "") + (i.tag || "");
    const recent = (d) => (now - new Date(d)) / 864e5 <= NEW_DAYS;
    box.innerHTML = `
      ${opts.intro ? `<p class="feed-intro">${esc(opts.intro)}</p>` : ""}
      <a class="feat rv${opts.square ? " sq" : ""}" href="${esc(f.url)}" target="_blank" rel="noopener" data-analytics="${opts.event}" data-analytics-props="${aj({ article_slug: f.url, position: 1 })}">
        ${f.image ? `<span class="feat-media"><img ${imgAttrs(f.image, "(max-width: 760px) 100vw, 620px", 1600)} alt="" loading="lazy" decoding="async"></span>` : ""}
        <div>
          <p class="eyebrow">${recent(f.date) ? '<span class="new">New</span>' : ""}${esc(tag(f))} · ${fmt(f.date)}</p>
          <h3 class="feat-title display">${esc(f.title)}</h3>
          <p class="feat-ex">${esc(f.excerpt)}</p>
          <span class="more">Read on Substack <i aria-hidden="true">→</i></span>
        </div>
      </a>
      ${rest.map((i, k) => `
      <a class="row rv${opts.square ? " sq" : ""}" href="${esc(i.url)}" target="_blank" rel="noopener" data-analytics="${opts.event}" data-analytics-props="${aj({ article_slug: i.url, position: k + 2 })}">
        <span class="row-date">${fmt(i.date)}</span>
        <div>
          <span class="row-tag">${esc(tag(i))}</span>
          <h3 class="row-title">${esc(i.title)}</h3>
          <p class="row-ex">${esc(i.excerpt)}</p>
        </div>
        ${i.image ? `<span class="row-media"><img ${imgAttrs(i.image, "180px", 480)} alt="" loading="lazy" decoding="async"></span>` : "<span></span>"}
      </a>`).join("")}`;
    revealNow();
  }

  return { esc, aj, shortDate, REDUCED, track, revealNow, catalog, feed };
})();
