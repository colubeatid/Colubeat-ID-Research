// Colubeat static build: run on every Vercel deploy (see vercel.json).
// Creates companies/<slug>.html (one per thesis, with its own title, description,
// canonical, social tags and readable fallback text), sitemap.xml and llms.txt, and writes
// a plain-text version of the homepage, Skin in the game and Notebook into their HTML, so
// search engines and AI tools that don't run JavaScript can read everything.
// Local test: node scripts/build.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

const ctx = { console, URLSearchParams };
vm.createContext(ctx);
vm.runInContext(
  read("data.js") +
    "\n;globalThis.__d = { publishedTheses, companyMeta, slugOf, SITE_URL, insights: typeof insights !== 'undefined' ? insights : [], relatesTo, companyPages: typeof companyPages !== 'undefined' ? companyPages : {}, behindTheNumber: typeof behindTheNumber !== 'undefined' ? behindTheNumber : [], notebook: typeof notebook !== 'undefined' ? notebook : [], portfolio: typeof portfolio !== 'undefined' ? portfolio : [], portfolioTiers: typeof portfolioTiers !== 'undefined' ? portfolioTiers : {}, homeResearch: typeof homeResearch !== 'undefined' ? homeResearch : null };",
  ctx
);
const { publishedTheses, companyMeta, slugOf, SITE_URL, insights, relatesTo, companyPages, behindTheNumber, notebook, portfolio, portfolioTiers, homeResearch } = ctx.__d;

// Every published piece about one company, oldest first (future-dated items skipped).
const publications = (t) => {
  const now = new Date();
  const list = [{ title: `${t.company}: original thesis`, url: t.url, date: t.datePublished }];
  (t.updates || []).forEach((u) => list.push({ title: u.label, url: u.url, date: u.date }));
  insights.filter((i) => relatesTo(i, t.ticker)).forEach((i) => list.push({ title: i.title, url: i.url, date: i.date }));
  return list.filter((x) => x.date && new Date(x.date) <= now).sort((a, b) => new Date(a.date) - new Date(b.date));
};

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const abs = (u) => (!u ? "" : /^https?:/.test(u) ? u : SITE_URL + "/" + String(u).replace(/^\//, ""));
const iso = (d) => { const x = new Date(d); return isNaN(x) ? null : x.toISOString().slice(0, 10); };

const template = read("company.html");
const outDir = path.join(root, "companies");
fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (f.endsWith(".html")) fs.unlinkSync(path.join(outDir, f));

const urls = [
  { loc: SITE_URL + "/", lastmod: null },
  { loc: SITE_URL + "/companies", lastmod: null },
  { loc: SITE_URL + "/insights", lastmod: null },
  { loc: SITE_URL + "/about", lastmod: null },
  { loc: SITE_URL + "/notebook", lastmod: null },
  { loc: SITE_URL + "/skin-in-the-game", lastmod: null },
];
const PAGES = urls.length;

for (const t of publishedTheses) {
  const m = companyMeta(t);
  const url = SITE_URL + m.path;
  const img = abs(m.image);
  const items = publications(t);
  const dates = [t.datePublished, t.lastActivity, ...items.map((i) => i.date)].map(iso).filter(Boolean).sort();
  const lastmod = dates[dates.length - 1] || null;

  const ld = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: m.title,
    description: m.description,
    url,
    ...(img && { image: img }),
    ...(lastmod && { dateModified: lastmod }),
    ...(iso(t.datePublished) && { datePublished: iso(t.datePublished) }),
    about: { "@type": "Corporation", name: t.company, tickerSymbol: t.ticker },
    publisher: { "@type": "Organization", name: "Colubeat", url: SITE_URL },
    ...(items.length && {
      mainEntity: {
        "@type": "ItemList",
        itemListElement: items.filter((i) => i.url).map((i, k) => ({
          "@type": "ListItem", position: k + 1, url: i.url, name: i.title,
        })),
      },
    }),
  };

  const head = `
  <title>${esc(m.title)}</title>
  <meta name="description" content="${esc(m.description)}" />
  <link rel="canonical" href="${url}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Colubeat" />
  <meta property="og:title" content="${esc(m.title)}" />
  <meta property="og:description" content="${esc(m.description)}" />
  <meta property="og:url" content="${url}" />
  ${img ? `<meta property="og:image" content="${esc(img)}" />` : ""}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@colubeatid" />
  <meta name="twitter:title" content="${esc(m.title)}" />
  <meta name="twitter:description" content="${esc(m.description)}" />
  ${img ? `<meta name="twitter:image" content="${esc(img)}" />` : ""}
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
  <script>window.__TICKER = ${JSON.stringify(t.ticker)};</script>
  <!-- the plain-text version below is for search engines and visitors without JavaScript.
       With JavaScript it stays hidden while the page builds, so it never flashes on screen;
       if the page hasn't replaced it after 4 seconds, it shows as a fallback -->
  <style>.js .seo-fallback{visibility:hidden}</style>
  <script>document.documentElement.classList.add("js");setTimeout(function(){document.documentElement.classList.remove("js")},4000);</script>`;

  // Readable text for crawlers and no-JS visitors; the app replaces it on load.
  const about = (companyPages[t.ticker] || {}).about;
  const aboutHtml = about && !/^\s*lorem ipsum/i.test(about) ? `<p>${esc(about)}</p>` : "";
  const fallback = `
      <article class="seo-fallback">
        <h1>${esc(t.company)} (${esc(t.ticker)})</h1>
        <p>${esc(m.description)}</p>
        ${aboutHtml}
        ${items.length ? `<ol>${items.map((i) => `<li>${i.url ? `<a href="${esc(i.url)}">${esc(i.title)}</a>` : esc(i.title)}${iso(i.date) ? ` · <time datetime="${iso(i.date)}">${iso(i.date)}</time>` : ""}</li>`).join("")}</ol>` : ""}
        <p><a href="/">Colubeat home</a></p>
      </article>`;

  let html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/, "")
    .replace(/<meta\s+name="robots"[^>]*>\s*/, "")
    // pages live in /companies/, so <base> makes images/, data.js… resolve from the site root
    .replace(/(<meta\s+name="viewport"[^>]*>)/, (v) => v + '\n  <base href="/">' + head);
  if (!html.includes("window.__TICKER")) throw new Error("company.html: viewport <meta> not found");
  const appRe = /(<(\w+)[^>]*\bid="app"[^>]*>)/;
  if (appRe.test(html)) html = html.replace(appRe, `$1${fallback}`);
  else console.warn("No #app container found, fallback text skipped for", t.ticker);

  fs.writeFileSync(path.join(outDir, `${slugOf(t.ticker)}.html`), html);
  urls.push({ loc: url, lastmod });
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);

/* ── Plain-text versions of the pages drawn with JavaScript ──
   Written between two markers just before </main>, and replaced on every build. The browser
   hides them (the page draws the real design), but crawlers and AI tools read them. */
const now = new Date();
const published = (d) => d && new Date(d) <= now;
const coUrl = (t) => SITE_URL + companyMeta(t).path;
const byTicker = (tk) => publishedTheses.find((t) => t.ticker === tk);
const fmtD = (d) => iso(d) || "";
const HIDE = `<style>.js .seo-fallback{display:none}</style><script>document.documentElement.classList.add("js")</script>`;

function prerender(file, body) {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) return console.warn("Skipped plain-text version:", file, "not found");
  let html = fs.readFileSync(p, "utf8");
  const block = `<!-- prerender:start -->\n  <section class="seo-fallback" aria-hidden="true">${body}\n  </section>\n  <!-- prerender:end -->`;
  const headBlock = `<!-- prerender-head:start -->${HIDE}<!-- prerender-head:end -->`;
  html = /<!-- prerender:start -->[\s\S]*?<!-- prerender:end -->/.test(html)
    ? html.replace(/<!-- prerender:start -->[\s\S]*?<!-- prerender:end -->/, block)
    : html.replace("</main>", `  ${block}\n  </main>`);
  html = /<!-- prerender-head:start -->[\s\S]*?<!-- prerender-head:end -->/.test(html)
    ? html.replace(/<!-- prerender-head:start -->[\s\S]*?<!-- prerender-head:end -->/, headBlock)
    : html.replace("</head>", `  ${headBlock}\n</head>`);
  fs.writeFileSync(p, html);
}

const theses = publishedTheses.filter((t) => published(t.datePublished));
const ins = [...insights].filter((i) => published(i.date)).sort((a, b) => new Date(b.date) - new Date(a.date));
const acc = [...behindTheNumber].filter((b) => published(b.date)).sort((a, b) => new Date(b.date) - new Date(a.date));
const notes = [...notebook].filter((n) => published(n.date)).sort((a, b) => new Date(b.date) - new Date(a.date));

// the same pieces the homepage shows first (homeResearch in data.js)
const home = typeof homeResearch === "function" ? homeResearch(3) : { lead: null, rest: [] };
const homeList = [...new Map([home.lead, ...home.rest].filter(Boolean).map((p) => [p.id, p])).values()];

prerender("index.html", `
    <p>Understanding the business behind the numbers.</p>
    ${homeList.length ? `<h2>Latest research</h2>
    <ul>${homeList.map((p) => `<li><a href="${esc(p.url)}">${esc(p.title)}</a> (${fmtD(p.date)}). ${esc(p.description || "")}</li>`).join("")}</ul>` : ""}
    <h2>Companies I research</h2>
    <ul>${theses.map((t) => `<li><a href="${coUrl(t)}">${esc(t.company)} (${esc(t.ticker)})</a>: ${esc(t.sector)}, ${esc(t.geo)}, coverage ${esc(t.status)}. ${esc(t.cardDescription || t.summary)}</li>`).join("")}</ul>
    <h2>Insights</h2>
    <ul>${ins.map((i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a> (${fmtD(i.date)}). ${esc(i.excerpt)}</li>`).join("")}</ul>
    <h2>Accounting Required</h2>
    <ul>${acc.map((b) => `<li><a href="${esc(b.url)}">#${esc(b.issue)} ${esc(b.title)}</a> (${fmtD(b.date)}). ${esc(b.excerpt)}</li>`).join("")}</ul>
    <p><a href="${SITE_URL}/skin-in-the-game">Skin in the game</a> · <a href="${SITE_URL}/notebook">Notebook</a> · <a href="${SITE_URL}/about">About</a></p>`);

prerender("companies.html", `
    <h2>Companies I research</h2>
    <ul>${theses.map((t) => `<li><a href="${coUrl(t)}">${esc(t.company)} (${esc(t.ticker)})</a>: ${esc(t.sector)}, ${esc(t.geo)}, coverage ${esc(t.status)}. ${esc(t.cardDescription || t.summary)}</li>`).join("")}</ul>`);

prerender("insights.html", `
    <h2>Insights</h2>
    <ul>${ins.map((i) => `<li><a href="${esc(i.url)}">${esc(i.title)}</a> (${fmtD(i.date)}). ${esc(i.excerpt)}</li>`).join("")}</ul>`);

const snap = [...portfolio].filter((s) => s.asOf).sort((a, b) => new Date(b.asOf) - new Date(a.asOf))[0];
if (snap) {
  const tiers = ["biggest", "solid", "small"].map((k) => {
    const list = (snap.holdings || []).filter((h) => h.tier === k && byTicker(h.ticker));
    const info = portfolioTiers[k] || { label: k };
    return list.length ? `<h3>${esc(info.label)}${info.range ? ` (${esc(info.range)})` : ""}</h3><ul>${list.map((h) => { const t = byTicker(h.ticker); return `<li><a href="${coUrl(t)}">${esc(t.company)} (${esc(t.ticker)})</a></li>`; }).join("")}</ul>` : "";
  }).join("");
  const moves = (snap.moves || []).map((m) => `<li>${fmtD(m.date)} ${esc(m.action)} ${esc(m.ticker)}${m.price != null ? ` at ${esc(m.price)}` : ""}${m.note ? `. ${esc(m.note)}` : ""}</li>`).join("");
  prerender("skin-in-the-game.html", `
    <h2>My positions among the companies I write about, as of ${fmtD(snap.asOf)}</h2>
    <p>Sizes are ranges of my whole portfolio, not exact weights. Size isn't a ranking of how much I like a business.</p>
    ${tiers}
    ${moves ? `<h3>Moves in this period</h3><ul>${moves}</ul>` : ""}`);
}

if (notes.length) prerender("notebook.html", `
    <h2>Notes</h2>
    <ul>${notes.map((n) => `<li><a href="${esc(n.url)}">${esc(n.title)}</a> (${fmtD(n.date)}). ${esc(n.subtitle || "")}</li>`).join("")}</ul>`);

/* ── llms.txt: a short map of the site for AI tools (llmstxt.org) ── */
const llms = `# Colubeat Investment Desk

> Independent equity research by one investor who invests his own money: long-form theses on companies where you need to understand the assets, markets and customers to understand the numbers, followed by updates as results come in. Published on Substack (https://colubeatid.substack.com). Nothing here is investment advice.

## Pages

- [Home](${SITE_URL}/): the newest piece, the latest research, a hand-picked selection to start with, the companies I follow and the Accounting Required series
- [Companies](${SITE_URL}/companies): every company with a thesis on Colubeat, with status, sector and region
- [Insights](${SITE_URL}/insights): research into businesses and the economics behind them
- [Skin in the game](${SITE_URL}/skin-in-the-game): which of the companies covered I own, by size range, updated every quarter
- [Notebook](${SITE_URL}/notebook): notes on how I research and think about investing
- [About](${SITE_URL}/about): who writes Colubeat and how the research works

## Companies

${theses.map((t) => `- [${t.company} (${t.ticker})](${coUrl(t)}): ${String(t.cardDescription || t.summary || "").replace(/\s+/g, " ")}`).join("\n")}

## Insights

${ins.map((i) => `- [${i.title}](${i.url}): ${fmtD(i.date)}`).join("\n")}

## Accounting Required

${acc.map((b) => `- [#${b.issue} ${b.title}](${b.url}): ${fmtD(b.date)}`).join("\n")}
${notes.length ? `\n## Notebook\n\n${notes.map((n) => `- [${n.title}](${n.url}): ${fmtD(n.date)}`).join("\n")}\n` : ""}`;
fs.writeFileSync(path.join(root, "llms.txt"), llms);

console.log(`Built ${urls.length - PAGES} company pages, sitemap.xml, llms.txt and plain-text versions of 5 pages`);
