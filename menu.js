/* ═══ SITE MENU (menu.js) ═══
   One menu for every page: a "Menu" button next to Subscribe that opens a full-screen panel.
   It shows on phones and tablets, where the top links don't fit, and always on company pages,
   whose bar is taken by the timeline. Every page loads this file; to change the sections or
   their one-line descriptions, edit SECTIONS below. */
(function () {
  const SECTIONS = [
    { href: "companies.html", label: "Companies", line: "Every thesis, and every update after it.", match: /\/companies(\.html)?$|\/companies\/|company\.html/ },
    { href: "insights.html", label: "Insights", line: "Research into businesses and the economics behind them.", match: /\/insights(\.html)?$/ },
    { href: "skin-in-the-game.html", label: "Skin in the game", line: "Where my money is among the companies I write about.", match: /skin-in-the-game/ },
    { href: "notebook.html", label: "Notebook", line: "How I research, and what I'm still figuring out.", match: /notebook/ },
    { href: "about.html", label: "About", line: "Who writes Colubeat, and why.", match: /about/ },
  ];
  const EXTRA = [{ href: "index.html#accounting", label: "Accounting Required" }, { href: "index.html", label: "Home" }];
  const SUB = "https://colubeatid.substack.com/subscribe";

  const css = `
    .nav-end{justify-self:end;display:flex;align-items:center;gap:10px}
    .nav-end .cta{justify-self:auto}
    .menu-btn{display:none;align-items:center;gap:9px;padding:8px 12px;border:1px solid var(--line-strong);border-radius:var(--r,3px);
      background:rgba(13,9,7,.45);color:var(--text);font:inherit;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;
      -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:border-color .2s}
    .menu-btn:hover{border-color:var(--ember)}
    .menu-btn .bars{position:relative;width:16px;height:10px}
    .menu-btn .bars i{position:absolute;left:0;right:0;height:1.5px;background:currentColor;transition:transform .3s,opacity .2s,top .3s}
    .menu-btn .bars i:nth-child(1){top:0}.menu-btn .bars i:nth-child(2){top:4.25px}.menu-btn .bars i:nth-child(3){top:8.5px}
    @media (max-width:1360px){.has-links .menu-btn{display:inline-flex}}
    .menu-always .menu-btn{display:inline-flex}

    .menu{position:fixed;inset:0;z-index:95;display:flex;flex-direction:column;overflow-y:auto;
      background:radial-gradient(70% 50% at 15% 0%,rgba(224,176,92,.1),transparent 70%),var(--bg-0,#0d0907);
      opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s}
    .menu.open{opacity:1;visibility:visible;transition:opacity .3s}
    .menu-top{display:flex;justify-content:space-between;align-items:center;gap:12px;height:60px;padding:0 var(--gutter,20px);border-bottom:1px solid var(--line)}
    .menu-top .brand{justify-self:auto}
    .menu-close{display:inline-flex;align-items:center;gap:9px;padding:8px 12px;border:1px solid var(--line-strong);border-radius:var(--r,3px);
      background:none;color:var(--text);font:inherit;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}
    .menu-close span{font-size:16px;line-height:1;letter-spacing:0}
    .menu-list{list-style:none;width:100%;max-width:720px;margin:0 auto;padding:18px var(--gutter,20px) 0}
    .menu-list li{border-bottom:1px solid var(--line)}
    .menu-list a{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 16px;padding:20px 0;color:var(--text)}
    .menu-list b{font-family:var(--serif);font-weight:300;font-size:clamp(30px,7vw,44px);line-height:1.05;letter-spacing:.01em}
    .menu-list small{grid-column:1;font-size:14px;line-height:1.45;color:var(--muted)}
    .menu-list i{grid-row:1/span 2;grid-column:2;font-style:normal;color:var(--ember);font-size:20px;transition:transform .25s}
    .menu-list a:hover i{transform:translateX(4px)}
    .menu-list a[aria-current="page"] b{color:var(--ember)}
    .menu-list a[aria-current="page"] i{visibility:hidden}
    .menu-extra{width:100%;max-width:720px;margin:0 auto;padding:18px var(--gutter,20px) 0;display:flex;flex-wrap:wrap;gap:10px 26px;font-size:14px}
    .menu-extra a{color:var(--text-2);border-bottom:1px solid rgba(224,176,92,.5);padding-bottom:2px}
    .menu-foot{width:100%;max-width:720px;margin:auto auto 0;padding:34px var(--gutter,20px) calc(30px + env(safe-area-inset-bottom,0px))}
    .menu-foot .cta{width:100%;justify-content:space-between}
    .menu-social{display:flex;gap:24px;margin-top:20px;font-size:13px;color:var(--muted)}
    .menu-social a:hover{color:var(--ember)}
    .menu-open-lock{overflow:hidden}

    /* small phones: Subscribe drops its arrow so the logo, Menu and Subscribe fit on one line */
    @media (max-width:430px){
      .nav-end{gap:8px}
      .nav-end .cta .cta-arrow{display:none}
      .nav-end .cta{padding:7px 11px!important}
      .menu-btn{padding:7px 10px}
    }
    /* the smallest phones: the icon alone */
    @media (max-width:360px){.mb-word{display:none}.menu-btn{padding:9px 10px}}
    @media (prefers-reduced-motion:reduce){.menu,.menu-btn .bars i{transition:none}}`;

  function build(nav) {
    if (nav.querySelector(".menu-btn")) return;
    const row = nav.querySelector(".wrap");
    const cta = row && row.querySelector(".cta");
    if (!cta) return;

    if (!document.getElementById("menu-css")) {
      const st = document.createElement("style");
      st.id = "menu-css";
      st.textContent = css;
      document.head.appendChild(st);
    }
    nav.classList.add(nav.querySelector(".nav-links") ? "has-links" : "menu-always");

    // Subscribe and Menu sit together at the right end of the bar
    const end = document.createElement("div");
    end.className = "nav-end";
    cta.replaceWith(end);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "menu-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "site-menu");
    btn.innerHTML = `<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="mb-word">Menu</span>`;
    btn.setAttribute("aria-label", "Menu");
    end.append(btn, cta);

    const path = location.pathname;
    const items = SECTIONS.map((s) => {
      const cur = s.match && s.match.test(path);
      return `<li><a href="${s.href}"${cur ? ' aria-current="page"' : ""}><b>${s.label}</b><small>${s.line}</small><i aria-hidden="true">→</i></a></li>`;
    }).join("");
    const panel = document.createElement("div");
    panel.className = "menu";
    panel.id = "site-menu";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", "Site menu");
    panel.innerHTML = `
      <div class="menu-top">
        <a class="brand" href="index.html"><img src="brand/icon-light.svg" alt="" width="30" height="30"><span>Colubeat</span></a>
        <button type="button" class="menu-close"><span aria-hidden="true">✕</span>Close</button>
      </div>
      <nav aria-label="Sections"><ul class="menu-list">${items}</ul></nav>
      <div class="menu-extra">${EXTRA.map((e) => `<a href="${e.href}">${e.label}</a>`).join("")}</div>
      <div class="menu-foot">
        <a class="cta" href="${SUB}" target="_blank" rel="noopener" data-analytics="menu_subscribe_click"><span class="cta-main">Subscribe</span><span class="cta-arrow" aria-hidden="true">→</span></a>
        <div class="menu-social"><a href="https://colubeatid.substack.com/" target="_blank" rel="noopener">Substack</a><a href="https://x.com/colubeatid" target="_blank" rel="noopener">X / Twitter</a></div>
      </div>`;
    document.body.appendChild(panel);

    const close = panel.querySelector(".menu-close");
    function open() {
      panel.classList.add("open");
      document.documentElement.classList.add("menu-open-lock");
      btn.setAttribute("aria-expanded", "true");
      close.focus();
    }
    function shut(back) {
      panel.classList.remove("open");
      document.documentElement.classList.remove("menu-open-lock");
      btn.setAttribute("aria-expanded", "false");
      if (back) btn.focus();
    }
    btn.addEventListener("click", open);
    close.addEventListener("click", () => shut(true));
    panel.addEventListener("click", (e) => { if (e.target.closest("a")) shut(false); });
    document.addEventListener("keydown", (e) => {
      if (!panel.classList.contains("open")) return;
      if (e.key === "Escape") shut(true);
      // keep the keyboard inside the open menu
      if (e.key === "Tab") {
        const f = [...panel.querySelectorAll("a, button")];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  // most pages have their bar in the HTML; company pages draw it with JavaScript, so wait for it
  function find() {
    const nav = document.querySelector("header.nav");
    if (nav && nav.querySelector(".cta")) { build(nav); return true; }
    return false;
  }
  if (!find()) {
    const mo = new MutationObserver(() => { if (find()) mo.disconnect(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
