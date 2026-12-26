/* ═══════════════════════════════════════════════════════════
   COLUBEAT — SHARED DATA FILE
   Edit this single file. Both index.html and company.html read from it.
   ═══════════════════════════════════════════════════════════ */

const SUBSTACK = "https://colubeatid.substack.com/";
const NEW_DAYS = 14;

/* ── TWO INDEPENDENT CONCEPTS — never infer one from the other ──
   `status`   = COVERAGE status. Am I still following this company?
                "active" | "watching" | "closed"
   `position` = MY POSITION. Do I personally own the stock?
                {
                  visible: true|false   // false → nothing is rendered anywhere
                  status: "holding" | "watching" | "sold" | "no_position"
                  currency: "USD"|"EUR"|"GBP"|"CHF"|"CAD"|"HKD"...
                  averagePrice?: 42.5    // holding or sold, OPTIONAL. Omit to keep private.
                  soldPrice?: 27.9       // sold only: price I sold at
                  soldDate?: "2026-07-29" // sold only: day I sold
                     → with both averagePrice and soldPrice the page shows the result in %,
                       always derived, never stored.
                  trims?: [{ date: "2026-05-12", price: 281 }] // holding only: partial sales.
                     Shown as "Trimmed · date · price". Never write how much was sold.
                  interestedBelow?: 42   // watching only, OPTIONAL.
                  referencePrice?: 39.16      // OPTIONAL, manually refreshed. NOT live.
                  referencePriceDate?: "2026-08-28" // date of that reference price
                  note?: "Sold for tax reasons…" // OPTIONAL: one line shown under the position,
                       for moves that need a word of context but not a whole article
                  updatedAt: "2026-08-28" // REQUIRED whenever visible is true
                }
   To refresh the displayed performance you only ever edit referencePrice
   and referencePriceDate — the percentage is always derived, never stored.
   Prices are stored as numbers; the UI formats them by currency.
   Never add portfolio weight, size, shares or P&L here. The size ranges live only in
   the Skin in the game snapshots below.
   ─────────────────────────────────────────────────────────────── */

/* Optional per-company `cardDescription`: short homepage-only research angle.
   Falls back to `summary` when absent. The research page always uses `summary`. */
/* Optional per-company `ownerView`: one or two sentences, in my words, on what interests me
   about the business as a shareholder and where the deciding point of the thesis is.
   Not a summary of what the company does. Shown on the Skin in the game page; until it's
   written, the page falls back to cardDescription. Example (format only):
     ownerView: "What I own is X. The thesis stands or falls on Y.", */
const publishedTheses = [
  {
    ticker: "AMRZ",
    company: "Amrize Ltd",
    sector: "Industrials",
    geo: "US",
    datePublished: "2026-09-03",
    image: "images/AMRZ.webp",
    summary:
      "Amrize has a strong Building Materials network and some very good local positions, but Building Envelope still needs to prove more.",
    url: "https://colubeatid.substack.com/p/amrize-ltd-nyse-amrz-building-materials?r=392fuc",
    tags: ["Industrials", "Materials"],
    isPaid: false,
    status: "active",
    updates: [
      {
        label: "I Expected More from Amrize, but I'm Still Holding",
        url: "https://colubeatid.substack.com/p/i-expected-more-from-amrize-but-im?r=392fuc",
        date: "2026-11-02",
        excerpt:
          "Quick update. Building Materials still supports my thesis, but roofing margins and cash generation are falling behind what I expected in September.",
      },
    ],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "holding",
      currency: "USD",
      averagePrice: 41.71,
      // interestedBelow: 00,   // ← add when you have a level in mind
      updatedAt: "2026-10-23",
      referencePrice: 39,
    },
  },
  {
    ticker: "HOM.U",
    company: "BSR Real Estate Investment Trust",
    sector: "REIT",
    geo: "Canada",
    datePublished: "2026-07-16",
    image: "images/BSR.webp",
    summary:
      "Small Toronto-listed REIT that owns zero property in Canada. Just apts across TX, OK & AR, managed by people who've leased those submarkets for years. A strategic buyer paid almost book value for part of this REIT. The rest still trades nearly 30% below NAV.",
    url: "https://colubeatid.substack.com/p/bsr-reit-tsx-homu-the-29-gap-avalonbay?r=392fuc",
    tags: ["REIT"],
    isPaid: true,
    status: "watching",
    updates: [],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "watching",
      currency: "CAD",
      // interestedBelow: 00,   // ← add when you have a level in mind
      updatedAt: "2026-08-28",
    },
  },
  {
    ticker: "RYN",
    company: "Rayonier Inc",
    sector: "REIT",
    geo: "US",
    datePublished: "2026-06-16",
    image: "images/RYN.webp",
    summary:
      "Four Million Acres at the Bottom of the Cycle. Rayonier trades at a steep discount to private timberland value.",
    url: "https://colubeatid.substack.com/p/rayonier-inc-nyse-ryn",
    tags: ["REIT"],
    isPaid: true,
    status: "active",
    updates: [
      {
        label: "Let's talk about Rayonier",
        url: "https://colubeatid.substack.com/p/lets-talk-about-rayonier",
        date: "2026-10-06",
        excerpt:
          "I published my Rayonier thesis at about $21. The stock is now $18, so I went back through the thesis to see what the private-market NAV means for shareholders and what return I can get from here.",
      },
      {
        label: "Rayonier Inc: I Gave the Buyback Too Much Credit",
        url: "https://colubeatid.substack.com/p/update-rayonier-inc-ryn-q2-2026-results?r=392fuc",
        date: "2026-08-17",
        excerpt:
          "Q2 2026. The land side still works for me, but there's more debt and less room for buybacks than I expected.",
      },
      {
        label: "Rayonier Q3: More Land Sales, More Buybacks?",
        url: "https://colubeatid.substack.com/p/rayonier-q3-more-land-sales-more?r=392fuc",
        date: "2026-11-14",
        excerpt:
          "I still like Rayonier at $21, but I want to see more of its land value reach shareholders.",
      },
    ],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "sold",
      currency: "USD",
      averagePrice: 21.1, // ← add only when you want to disclose it
      soldPrice: null, // ✎ the price you sold at
      soldDate: null, // ✎ "2026-MM-DD"
      note: "Sold for tax reasons, not because the thesis changed. I expect to buy back.", // ✎
      updatedAt: "2026-12-07",
    },
  },
  {
    ticker: "USLM",
    company: "United States Lime & Minerals",
    sector: "Materials",
    geo: "US",
    datePublished: "2026-05-28",
    image: "images/uslm/uslm.webp",
    summary:
      "How limestone reserves, transport costs and permitting barriers give USLM strong pricing power in Texas.",
    url: "https://colubeatid.substack.com/p/united-states-lime-and-minerals-inc",
    tags: ["Industrials"],
    isPaid: true,
    status: "watching",
    updates: [],
    earningsIntegrated: false,
    closedReason: "Bought $98.25 sold at $118",
    position: {
      visible: true,
      status: "sold",
      currency: "USD",
      averagePrice: 99,
      soldPrice: 111.63,
      soldDate: null, // ✎ day you sold, e.g. "2026-05-20" (adds the SOLD mark to the timeline)
      interestedBelow: 100, // still shown: the price where I'd look again
      updatedAt: "2026-08-28",
    },
  },
  {
    ticker: "BQE",
    company: "BQE Waters",
    sector: "Industrials",
    geo: "Canada",
    datePublished: "2026-05-06",
    image: "images/bqe.webp",
    summary:
      "The core of the business is currently transitioning from a project-based consulting model into a long-term operator of water treatment plants.",
    url: "https://colubeatid.substack.com/p/bqe-water-inc-tsx-v-bqe",
    tags: ["Industrials"],
    isPaid: false,
    status: "watching",
    updates: [],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "watching",
      currency: "CAD",
      interestedBelow: 60, // ← add when you have a level in mind
      updatedAt: "2026-08-28",
    },
  },
  {
    ticker: "HAE",
    company: "HAEMONETICS Corp",
    sector: "Healthcare",
    geo: "US",
    datePublished: "2026-04-22",
    image: "images/HAE.webp",
    summary:
      "A medical technology leader with high software-driven switching costs. It's trading at 12x because the market's mistaking reported revenue declines for actual organic growth.",
    url: "https://colubeatid.substack.com/p/haemonetics-nyse-hae",
    tags: ["Medtech"],
    isPaid: false,
    status: "watching",
    updates: [],
    earningsIntegrated: false,
    closedReason: "Bought $55.67 sold at $88",
    position: {
      visible: true,
      status: "sold",
      currency: "USD",
      averagePrice: 53.4,
      soldPrice: 88,
      soldDate: null, // ✎ day you sold, e.g. "2026-05-20"
      interestedBelow: 55, // still shown: the price where I'd look again
      updatedAt: "2026-08-28",
    },
  },
  {
    ticker: "CHE",
    company: "CHEMED Corporation",
    sector: "Healthcare",
    geo: "US",
    datePublished: "2026-03-23",
    image: "images/CHE.webp",
    summary:
      "A debt-free holding company that leverages dominant, route-based market positions in hospice and plumbing to generate high-margin free cash flow for aggressive share repurchases",
    url: "https://colubeatid.substack.com/p/chemed-corporation-nyse-che-163",
    tags: [
      "Healthcare Services",
      "Industrial",
      "Compounder",
      "Business Services",
    ],
    isPaid: false,
    status: "watching",
    updates: [],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "watching",
      currency: "USD",
      // interestedBelow: 00,   // ← add when you have a level in mind
      updatedAt: "2026-08-28",
    },
  },
  {
    ticker: "TIC",
    company: "TIC Solutions",
    sector: "Industrials",
    geo: "US",
    datePublished: "2026-02-20",
    image: "images/tic/TICQ1.webp",
    summary:
      "Co-investing with Martin Franklin in an asymmetric bet. How to buy a Data Center infrastructure play at industrial distress prices. A 3-5 year roadmap.",
    url: "https://colubeatid.substack.com/p/tic-solutions-nyse-tic",
    tags: ["Industrials"],
    isPaid: false,
    status: "active",
    updates: [
      {
        label: "FY 2025 Results",
        url: "https://colubeatid.substack.com/p/update-tic-solutions-tic-fy-2025?r=392fuc",
        date: "2026-04-08",
      },
      {
        label: "Q1 2026 Results",
        url: "https://colubeatid.substack.com/p/update-tic-solutions-tic-q1-2026",
        date: "2026-05-07",
      },
      {
        label: "Investor Day 2026",
        url: "https://colubeatid.substack.com/p/tics-new-31885-framework-growth-over",
        date: "2026-05-20",
      },
      {
        label: "TIC Solutions: Slower, but I Still See 18% Margins",
        url: "https://colubeatid.substack.com/p/update-tic-solutions-tic-q2-2026",
        date: "2026-08-10",
        excerpt:
          "Q2 2026. The gross margin was better. Organic growth was still 2.5%, and debt went up again.",
      },
      {
        label: "Q3 2026 Results",
        url: "https://colubeatid.substack.com/p/update-tic?r=392fuc",
        date: "2026-11-07",
        excerpt:
          "TIC is growing at a good pace, but cash flow is still lagging. I look at the Q3 results and what I think the business could be worth by 2029.",
      },
    ],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "holding",
      currency: "USD",
      averagePrice: 8.32, // ← add only when you want to disclose it
      updatedAt: "2026-08-28",
      referencePrice: 9.85,
    },
  },
  {
    ticker: "ALX",
    company: "Alexander's",
    sector: "REIT",
    geo: "US",
    datePublished: "2025-12-29",
    image: "images/ALX.webp",
    summary:
      "The Rego Park Sale Changes Everything: Updated NAV, A Likely Special Dividend, and Why the Bear Case Just Collapsed",
    url: "https://colubeatid.substack.com/p/alexanders-inc-nyse-alx",
    tags: ["REIT"],
    isPaid: false,
    status: "active",
    updates: [
      {
        label: "FY 2025 Results",
        url: "https://colubeatid.substack.com/p/update-alexanders-alx-fy-2025-results?r=392fuc",
        date: "2026-02-09",
      },
      {
        label: "Alexander's: The Discount Is Mostly Gone",
        url: "https://colubeatid.substack.com/p/update-alexanders-alx-q2-2026?r=392fuc",
        date: "2026-08-04",
        excerpt:
          "Q2 2026. The stock is much closer to my NAV now, so I'm paying more attention to the distributions and what gets sold next.",
      },
    ],
    earningsIntegrated: true,
    closedReason: "Sold 60% position at $281",
    position: {
      visible: true,
      status: "holding",
      currency: "USD",
      averagePrice: 221.02, // ← add only when you want to disclose it
      updatedAt: "2026-08-28",
      referencePrice: 270,
      trims: [{ date: "2026-08-05", price: 274 }], // ✎ add the date: "2026-MM-DD"
    },
  },
  {
    ticker: "BZU",
    company: "Buzzi SpA",
    sector: "Materials",
    geo: "Europe",
    datePublished: "2026-02-18",
    image: "images/bzu/BZU.webp",
    summary:
      "Highly cash-generative cement producer controlled by the founding family, and right now they're using their strong balance sheet to buy back their own shares.",
    url: "https://colubeatid.substack.com/p/buzzi-spa-bzumi",
    tags: ["Materials"],
    isPaid: false,
    status: "active",
    updates: [
      {
        label: "FY 2025 Results",
        url: "https://open.substack.com/pub/colubeatid/p/buzzi-spa-bzumi-fy-2025-results?r=392fuc&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true",
        date: "2026-03-31",
      },
      {
        label: "Buzzi: The US Pressure Is Mostly in Texas",
        url: "https://colubeatid.substack.com/p/buzzi-spa-bzumi-h1-2026-results?r=392fuc",
        date: "2026-08-20",
        excerpt:
          "H1 2026. The US margin fell, but not for the same reason in every market.",
      },
    ],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "sold",
      currency: "EUR",
      averagePrice: 42.83, // ✎ there were two average prices here (43.83 and 42.67): keep the right one
      soldPrice: 40.58, // ✎ confirm: is this the price of this latest sale?
      soldDate: null, // ✎ "2026-MM-DD"
      interestedBelow: 36,
      note: "Sold for tax reasons, not because the thesis changed. I expect to buy back.", // ✎
      updatedAt: "2026-12-07",
    },
  },
  {
    ticker: "MSA",
    company: "MSA Safety Incorporated",
    sector: "Industrials",
    geo: "US",
    datePublished: "2026-03-03",
    image: "images/MSA.webp",
    summary:
      "An elite 'regulatory tax' on safety with 45% recurring revenue, but right now it's a great business at a very difficult price.",
    url: "https://colubeatid.substack.com/p/msa-safety-incorporated-nyse-msa",
    tags: ["Compounder", "Regulatory", "Defensive"],
    isPaid: false,
    status: "watching",
    updates: [],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "watching",
      currency: "USD",
      interestedBelow: 155,
      updatedAt: "2026-08-28",
    },
  },
  {
    ticker: "BNZL",
    company: "BUNZL plc",
    sector: "Industrials",
    geo: "Europe",
    datePublished: "2026-02-04",
    image: "images/BNZL.webp",
    summary:
      "An M&A machine that scales by buying smaller distributors, currently busy fixing a centralization mess in the US.",
    url: "https://colubeatid.substack.com/p/bunzl-plc-lon-bnzl?r=392fuc",
    tags: ["UK", "Defensive", "Distribution"],
    isPaid: false,
    status: "watching",
    updates: [
      {
        label: "FY 2025 Results",
        url: "https://colubeatid.substack.com/p/update-bunzl-plc-bnzll-fy-2025-results?r=392fuc",
        date: "2026-03-02",
      },
    ],
    earningsIntegrated: false,
    closedReason: "Sold at £27.90",
    position: {
      visible: true,
      status: "sold",
      currency: "GBP",
      averagePrice: 22.07, // ← add only when you want to disclose it
      soldPrice: 27.9,
      soldDate: "2026-07-29",
      updatedAt: "2026-07-29",
    },
  },
  {
    ticker: "VRE",
    company: "Veris Residential",
    sector: "REIT",
    geo: "US",
    datePublished: "2025-12-11",
    image: "images/VRE.webp",
    summary:
      "Irreplaceable luxury, mercenary management, and a 35% discount: Veris Residential's master stroke.",
    url: "https://colubeatid.substack.com/p/veris-residential-nyse-vre-the-deep?r=392fuc",
    tags: ["REIT"],
    isPaid: false,
    status: "closed",
    updates: [
      {
        label: "Acquired at $19.00",
        url: "https://colubeatid.substack.com/p/thesis-closed-vre-acquired-at-1900?r=392fuc",
        date: "2026-02-23",
      },
    ],
    earningsIntegrated: false,
    closedReason: "Sold at $19.00",
    position: {
      visible: true,
      status: "sold", // acquired: the shares were paid out at the deal price
      currency: "USD",
      averagePrice: 14.82,
      soldPrice: 19,
      soldDate: "2026-02-23", // ✎ date of the "Acquired at $19.00" update; change if the deal closed another day
      updatedAt: "2026-08-28",
    },
  },
  {
    ticker: "ERF",
    company: "Eurofins Scientific",
    sector: "Pharma",
    geo: "Europe",
    datePublished: "2026-01-08",
    image: "images/ERF.webp",
    summary:
      "Global laboratory leader that's finished its heavy investment cycle and is now turning its massive network into a high-cash-flow operation.",
    url: "https://colubeatid.substack.com/p/eurofins-scientific-erfpa?r=392fuc",
    tags: ["BioPharma", "Life Sciences", "Testing"],
    isPaid: false,
    status: "active",
    updates: [
      {
        label: "FY 2025 Results",
        url: "https://colubeatid.substack.com/p/update-eurofins-scientific-erf-fy?r=392fuc",
        date: "2026-02-10",
      },
      {
        label: "Q1 2026 Results",
        url: "https://colubeatid.substack.com/p/update-eurofins-scientific-erf-q1",
        date: "2026-04-23",
      },
      {
        label: "Eurofins Scientific: Margins Are Fine, Waiting for Growth",
        url: "https://colubeatid.substack.com/p/update-eurofins-scientific-erf-h1?r=392fuc",
        date: "2026-07-24",
        excerpt:
          "H1 2026. The margin was already above what I needed in my model. I went back through the valuation to see what slower growth does to it.",
      },
      {
        label: "Eurofins: Still Interesting at €81?",
        url: "https://colubeatid.substack.com/p/eurofins-still-interesting-at-81?r=392fuc",
        date: "2026-10-22",
        excerpt:
          "Eurofins' Q3 results. BioPharma is recovering, margins are improving, and I'm revisiting what I expect from the business.",
      },
    ],
    earningsIntegrated: true,
    closedReason: null,
    position: {
      visible: true,
      status: "holding",
      currency: "EUR",
      averagePrice: 61.22, // ← add only when you want to disclose it
      updatedAt: "2026-08-28",
      referencePrice: 72,
    },
  },
  {
    ticker: "POOL",
    company: "POOL Corporation",
    sector: "Industrials",
    geo: "US",
    datePublished: "2025-12-19",
    image: "images/POOL.webp",
    summary:
      "POOL supplies contractors who build and maintain swimming pools. Its large distribution network is hard to match, and maintenance keeps sales relatively stable. But when new pool construction slows, margins and profits can suffer much more than revenue.",
    url: "https://colubeatid.substack.com/p/pool-corporation-nasdaq-pool?r=392fuc",
    tags: ["B2B Distribution", "Recurring Revenue", "Compounder"],
    isPaid: false,
    status: "active",
    updates: [
      {
        label: "FY 2025 Results",
        url: "https://colubeatid.substack.com/p/update-pool-corporation-pool-fy-2025?r=392fuc",
        date: "2026-03-23",
      },
      {
        label: "Q1 2026 Results",
        url: "https://colubeatid.substack.com/p/update-pool-corporation-pool-q1-2026?r=392fuc",
        date: "2026-04-28",
      },
      {
        label: "POOL Corporation: The Problem Wasn't Maintenance Demand",
        url: "https://colubeatid.substack.com/p/update-pool-corporation-pool-q2-2026?r=392fuc",
        date: "2026-07-30",
        excerpt: "Q2 2026: freight, customer mix, POOL360 and the buyback.",
      },
      {
        label: "POOL: It Didn't Need a Great Quarter",
        url: "https://colubeatid.substack.com/p/pool-it-didnt-need-a-great-quarter?r=392fuc",
        date: "2026-10-26",
        excerpt:
          "Q3 gave investors some reasons to be less pessimistic. I'm giving Watwood more credit, although I still have questions about how much margin POOL can recover.",
      },
    ],
    earningsIntegrated: true,
    dateIntegrated: "2026-03-23",
    closedReason: null,
    position: {
      visible: true,
      status: "holding",
      currency: "USD",
      averagePrice: 201.0, // ← add only when you want to disclose it
      updatedAt: "2026-08-28",
      referencePrice: 186,
    },
  },
  {
    ticker: "FRPH",
    company: "FRP Holdings",
    sector: "RE Developer",
    geo: "US",
    datePublished: "2025-12-06",
    image: "images/frp/FRPHportada.webp",
    summary:
      "A legacy asset-heavy business that just brought a full-cycle development platform in-house to control the entire lifecycle of its projects.",
    url: "https://colubeatid.substack.com/p/frp-holdings-inc-nasdaq-frph?r=392fuc",
    tags: ["Development", "Industrial RE", "Residential RE"],
    isPaid: false,
    status: "active",
    updates: [
      {
        label: "Let's talk about",
        url: "https://colubeatid.substack.com/p/lets-talk-about-frp-holdings?r=392fuc",
        date: "2026-10-17",
      },
      {
        label: "FY 2025 Results",
        url: "https://colubeatid.substack.com/p/update-frp-holdings-inc-frph-fy-2025?r=392fuc",
        date: "2026-04-13",
      },
      {
        label: "Q1 2026 Results",
        url: "https://colubeatid.substack.com/p/update-frp-holdings-inc-frph-q1-2026",
        date: "2026-05-13",
      },
      {
        label:
          "FRP Holdings Inc: Chelsea Is Still Empty and Problems Continue in DC",
        url: "https://colubeatid.substack.com/p/update-frp-holdings-inc-frph-q2-2026",
        date: "2026-08-12",
        excerpt:
          "Q2 2026. The asset values haven't changed. I still have some doubts about the execution, and a few things I expected to improve this year haven’t. There was also an interesting debate about capital allocation on the call.",
      },
      {
        label: "Q3 2026 Results",
        url: "https://colubeatid.substack.com/p/frp-holdings-q3-its-not-just-about?r=392fuc",
        date: "2026-11-09",
      },
    ],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "sold",
      currency: "USD",
      averagePrice: 24.54, // ← add only when you want to disclose it
      soldPrice: null, // ✎ the price you sold at
      soldDate: null, // ✎ "2026-MM-DD"
      note: "Sold for tax reasons, not because the thesis changed. I expect to buy back.", // ✎
      updatedAt: "2026-12-07",
    },
  },
  {
    ticker: "3828.HK",
    company: "MING FAI International",
    sector: "Consumer",
    geo: "Asia",
    datePublished: "2025-12-04",
    image: "images/3828.webp",
    summary:
      "Cash fortress and anti-tariff shield trading at panic levels. New strategic value unlocks.",
    url: "https://colubeatid.substack.com/p/ming-fai-international-holding-limited?r=392fuc",
    tags: ["Deep Value", "Arbitrage", "B2B"],
    isPaid: false,
    status: "watching",
    updates: [],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "no_position",
      currency: "HKD",
      updatedAt: "2026-08-28",
    },
  },
  {
    ticker: "1882.HK",
    company: "Haitian International Holdings",
    sector: "Industrials",
    geo: "Asia",
    datePublished: "2026-11-19",
    image: "images/1882.webp",
    summary:
      "Global leader in injection molding machinery trading at a low industrial multiple. Strong margins, substantial financial assets and international expansion, with questions around cash conversion and capital allocation.",
    url: "https://colubeatid.substack.com/p/haitian-international-holdings-1882hk?r=392fuc",
    tags: ["Deep Value", "Industrial Machinery", "China"],
    isPaid: false,
    status: "active",
    updates: [],
    earningsIntegrated: false,
    closedReason: null,
    position: {
      visible: true,
      status: "holding",
      currency: "HKD",
      averagePrice: 17.52, // ← add only when you want to disclose it
      updatedAt: "2026-11-19",
      referencePrice: 17.52,
    },
  },
];

const earningsAwaiting = [];

const wipTheses = [{}];

const watchlist = [
  {
    ticker: "RGLD",
    sector: "Materials",
    geo: "US",
    note: "Gold royalty and streaming company with no direct mine operating costs.",
  },
  {
    ticker: "SITE",
    sector: "Industrials",
    geo: "US",
    note: "Largest wholesale distributor of landscaping products in the US.",
  },
  {
    ticker: "GATX",
    sector: "Industrials",
    geo: "US",
    note: "Owns and leases railcars, with a large North American fleet and long asset lives.",
  },
  {
    ticker: "FTDR",
    sector: "Consumer",
    geo: "US",
    note: "Home service plans and repair network, mainly through the American Home Shield brand.",
  },
  {
    ticker: "EVI",
    sector: "Industrials",
    geo: "US",
    note: "Distributor of commercial laundry equipment that has grown through a long series of acquisitions.",
  },
];

/* ═══ INSIGHTS (insights.html + homepage) ═══
   Fields every insight has: title, tag, date, excerpt, url, image, relatedTicker.
     tag           → the piece's own label, shown on it: "TIC insight", "Cement sector"…
     category      → the Insights filter it belongs to:
                       "inside-the-business" = the original episodic series
                       "business-discovery" = standalone business stories
                       leave it out (or "research") = Research Insights
     relatedTicker → one or more tickers, "BZU, AMRZ", or null
   Optional (Inside the Business only):
     series, season, episode, episodeTotal, episodeTitle → group and order published episodes.
   Optional:
     featured: true           → leads the Insights page instead of the newest piece (one at a time)
     imageFit: "contain"      → the cover is a chart or a table: shown whole, never cropped
     imageFocus: "left"       → a photo with words on its left side: cropped from the right only
     heroVariant: "cinematic" → a photograph that may lead the homepage (see homeLead)
     draft: true              → kept off the site until you remove it
     access                   → "free" or "paid", only when you want it shown */
const insights = [
  {
    title: "What Google Found in a Dead Airline",
    tag: "Business Discovery",
    date: "2026-12-15",
    excerpt:
      "Why Google is paying $10 million for Spirit Airlines' internal files and how businesses are making money from the data they produce at work.",
    url: "https://colubeatid.substack.com/p/what-google-found-in-a-dead-airline?r=392fuc",
    image: "images/insights/google-spirit.webp",
    relatedTicker: "GOOGL",
    category: "business-discovery",
    heroVariant: "cinematic",
  },
  {
    title: "The $486 Barrel of Bourbon",
    tag: "Business Discovery",
    date: "2026-12-11",
    excerpt:
      "What Kentucky Owl's bankruptcy tells us about the economics of ageing whiskey and the cost of holding 27,467 barrels of bourbon.",
    url: "https://colubeatid.substack.com/p/the-486-barrel-of-bourbon",
    image: "images/insights/kentucky-owl.webp",
    relatedTicker: null,
    category: "business-discovery",
    heroVariant: "cinematic",
  },
  {
    title: "Inside the Business: POOL - The Journey of the Box",
    tag: "Inside the Business",
    date: "2026-12-10",
    excerpt:
      "Following a box through POOL's distribution business, from the manufacturer to the pool contractor.", // Editorial summary; replace with the original subtitle if preferred.
    url: "https://colubeatid.substack.com/p/inside-the-business-pool-the-journey?r=392fuc",
    image: "images/pool/POOLep1.webp", // Existing company photo; replace with the episode's clean cover when available.
    relatedTicker: "POOL",
    category: "inside-the-business",
    series: "Inside the Business",
    season: 1,
    episode: 1,
    episodeTotal: 3,
    episodeTitle: "The Journey of the Box",
    heroVariant: "cinematic",
  },
  {
    title: "Inside the Business: POOL - A Day on the Route",
    tag: "Inside the Business",
    date: "2026-12-17",
    excerpt:
      "Spending a day with a pool technician in Florida to understand why these guys buy from POOL and how the distributor fits into their daily work.",
    url: "https://colubeatid.substack.com/p/inside-the-business-pool-a-day-on",
    image: "images/pool/POOLep2.webp",
    relatedTicker: "POOL",
    category: "inside-the-business",
    series: "Inside the Business",
    season: 1,
    episode: 2,
    episodeTotal: 3,
    episodeTitle: "A Day on the Route",
    heroVariant: "cinematic",
  },
  {
    title: "How fast can TIC really grow?",
    tag: "TIC insight",
    date: "2026-12-05",
    excerpt:
      "How Acuren and NV5 can grow within their existing businesses and become more valuable under TIC's ownership.",
    url: "https://colubeatid.substack.com/p/how-fast-can-tic-really-grow?r=392fuc",
    image: "images/tic/TICgrow.webp",
    imageFit: "contain", // a chart: always shown whole
    relatedTicker: "TIC",
  },
  {
    title: "I Mapped the Materials Around 25 Texas Data Centers",
    tag: "Cement sector",
    date: "2026-09-23",
    excerpt: "", // ✎ this held the Buzzi / Quikrete text by mistake: paste this article's Substack subtitle
    url: "https://colubeatid.substack.com/p/i-mapped-the-materials-around-25?r=392fuc",
    image: "images/Mapped.webp",
    relatedTicker: "BZU, AMRZ",
  },
  {
    title:
      "What Happens When Buzzi's Biggest Customer Starts Making More of Its Own Cement?",
    tag: "Buzzi insight",
    date: "2026-08-26",
    excerpt:
      "What the map misses about cement plants, terminals and captive demand along the Mississippi.",
    url: "https://colubeatid.substack.com/p/buzzi-quikrete-and-the-mississippi",
    image: "images/bzu/quikrete-river.webp",
    relatedTicker: "BZU",
  },
  {
    title:
      "$TIC's €197 Million Ceiling, and the €375 Million Deal That Broke It",
    tag: "TIC insight",
    date: "2026-07-21",
    excerpt:
      "A signal I said to watch in June had already happened by the time I published it.",
    url: "https://colubeatid.substack.com/p/tics-197-million-ceiling-and-the",
    image: "images/TIC.webp",
    imageFocus: "left", // old cover with the title written on its left: cropped from the right
    relatedTicker: "TIC",
  },
  {
    title: "Alexander's Inc.: Read the 8-K Before You Read the 10-Q",
    tag: "Alexander's insight",
    date: "2026-07-07",
    excerpt:
      "The Bloomberg abatement mechanism, a $40 data error in the March NAV, and the return case from $272 before the Q2 print arrives.",
    url: "https://colubeatid.substack.com/p/alexanders-inc-read-the-8-k-before",
    image: "images/ALX.webp",
    relatedTicker: "ALX",
  },
  {
    title: "Is Buzzi's buyback real capital allocation, or window dressing?",
    tag: "BUZZI insight",
    date: "2026-06-29",
    excerpt:
      "The buying pattern says more than the total does, and it answers a question holders keep asking.",
    url: "https://colubeatid.substack.com/p/is-buzzis-buyback-real-capital-allocation",
    image: "images/bzu/Buybacks.webp",
    imageFit: "contain", // a table: always shown whole
    relatedTicker: "BZU",
  },
  {
    title: "TIC's Data Center Business, Region by Region",
    tag: "TIC insight",
    date: "2026-06-26",
    excerpt:
      "A region-by-region look at TIC Solutions' data center exposure: where the US, India/Indonesia, China, and Europe/Middle East stories actually differ.",
    url: "https://colubeatid.substack.com/p/tics-data-center-business-region",
    image: "images/TIC.webp",
    imageFocus: "left", // old cover with the title written on its left: cropped from the right
    relatedTicker: "TIC",
  },
  {
    title:
      "Lime, Data Centers, and Steel: Tracing How the AI Build-Out Reaches U.S. Lime & Minerals",
    tag: "USLM insight",
    date: "2026-06-02",
    excerpt:
      "A documented investigation into what the data center and semiconductor build-out actually means for a Texas lime monopoly.",
    url: "https://colubeatid.substack.com/p/lime-data-centers-and-steel-tracing",
    image: "images/uslm/uslmdc.webp",
    relatedTicker: "USLM",
  },
  {
    title: "The Mississippi: Buzzi's Structural Dominance in American Cement",
    tag: "BUZZI insight",
    date: "2026-05-11",
    excerpt:
      "How thermodynamics, environmental regulation, and geography built an irreplicable logistics advantage that doubles European margins.",
    url: "https://colubeatid.substack.com/p/the-mississippi-buzzis-structural",
    image: "images/bzu/BUZZI2.webp",
    relatedTicker: "BZU",
  },
  {
    title: "The Hidden Details in TIC 10-K/A Filing",
    tag: "TIC insight",
    date: "2026-04-30",
    excerpt:
      "Five disclosures from the 10-K/A. Three confirm what we already knew. Two deserve attention.",
    url: "https://colubeatid.substack.com/p/insight-2-the-hidden-details-in-tic",
    image: "images/tic/TIC10K.webp",
    relatedTicker: "TIC",
  },
  {
    title: "GEO Agent: The Part of TIC Solutions Nobody Is Pricing",
    tag: "TIC insight",
    date: "2026-03-26",
    excerpt:
      "GEO Agent is the asset nobody is pricing. The CEO transition may be the reason it gets built.",
    url: "https://colubeatid.substack.com/p/insight-geo-agent-the-part-of-tic?r=392fuc",
    image: "images/tic/TICgeo.webp",
    imageFocus: "left", // old cover with the title written on its left: cropped from the right
    relatedTicker: "TIC",
  },
  {
    title: "Eurofins: What 10,000 Bad Reviews Tell Us About the IT Rollout",
    tag: "Eurofins insight",
    date: "2026-05-26",
    excerpt:
      "Inside eLIMS-NG, the shadow period, and what it means for the 2027 margin case",
    url: "https://colubeatid.substack.com/p/eurofins-what-10000-bad-reviews-tell",
    image: "images/erf/erflims.webp",
    relatedTicker: "ERF",
  },
];

/* ═══ THE NOTEBOOK (notebook.html) ═══
   Personal notes: how I research, what I worry about, what I'm still figuring out.
   Add a new note at the top of the list. The page sorts by date anyway.
     title       → the article title
     subtitle    → one line under it (optional)
     date        → "YYYY-MM-DD"; a future date stays hidden until that day
     url         → the Substack link
     image       → the cover. A local file (images/notebook/...) loads faster than a Substack link
     readMinutes → reading time (optional)
     theme       → a short word, e.g. "Research", "AI", "Valuation". Filter buttons appear once
                   there are two different themes
     pull        → one line from the note, shown in handwriting on the latest note (optional) */
const notebook = [
  {
    title: "There's Always Another Question",
    subtitle:
      "Some thoughts on research, AI and forming my own opinions as an investor.",
    date: "2026-11-30",
    url: "https://colubeatid.substack.com/p/theres-always-another-question",
    // ✎ save the cover as images/notebook/another-question.webp and point here to it
    image:
      "https://substackcdn.com/image/fetch/$s_!Wp6n!,w_1200,h_675,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb845918f-02f8-4f0e-83da-bce32c52ff56_3432x1794.png",
    readMinutes: 4,
    theme: "Research",
    pull: "Researching stocks with AI is starting to feel a bit like Googling a headache at midnight.",
  },
];

/* Quotes for the Notebook page: one sits quietly in the margin and changes slowly,
   another appears near the end. Add, remove or edit them freely.
     text   → the quote, without quotation marks
     author → who said it
     source → where (optional) */
const notebookQuotes = [
  {
    text: "Price is what you pay; value is what you get.",
    author: "Warren Buffett",
    source: "2008 shareholder letter",
  },
  {
    text: "It's far better to buy a wonderful company at a fair price than a fair company at a wonderful price.",
    author: "Warren Buffett",
    source: "1989 shareholder letter",
  },
  { text: "Invert, always invert.", author: "Charlie Munger" },
  {
    text: "I never allow myself to have an opinion on anything that I don't know the other side's argument better than they do.",
    author: "Charlie Munger",
  },
  {
    text: "The investor's chief problem, and even his worst enemy, is likely to be himself.",
    author: "Benjamin Graham",
    source: "The Intelligent Investor",
  },
  {
    text: "Mistakes fade away; winners can forever blossom.",
    author: "Warren Buffett",
  },
];

/* ═══ SKIN IN THE GAME (skin-in-the-game.html) ═══
   Which of the companies I write about I own: one snapshot each quarter, newest first.
   Only companies with a thesis on Colubeat are shown; anything else listed here is ignored.
   Add a new block at the top every quarter; older ones stay and can be picked on the page.
     asOf             → the snapshot date, "YYYY-MM-DD"
     shareOfPortfolio → optional: how much of my whole portfolio these companies add up to,
                        in words, e.g. "about a third". Leave null to hide it
     holdings         → ticker + tier: "biggest", "solid" or "small" ("?" = not decided yet:
                        only you see it, in your local preview)
                        Each card shows the company's ownerView (written once, in publishedTheses,
                        so it carries over every quarter). Tags appear on their own: "New" for a
                        buy in this snapshot's moves, "Trimmed" when the position has trims.
     moves            → what I did between snapshots: action "bought", "added", "trimmed" or
                        "sold", with date, price and an optional note. A "bought" and a "sold"
                        of the same company in one snapshot show as one "in and out" bar. */
const portfolioTiers = {
  // ranges are a share of my whole portfolio. Keep them the same every quarter so they compare
  // ✎ the notes describe size, never how much I like a business: change them freely
  biggest: {
    label: "Biggest positions",
    range: "over 10% each",
    note: "Where most of the money is today. That says as much about price and risk as about the business.",
  },
  solid: {
    label: "Solid positions",
    range: "5–10% each",
    note: "Meaningful positions, each sized for its price and its risks.",
  },
  small: {
    label: "Smaller positions",
    range: "under 5% each",
    note: "New ideas, trims after a strong run, or good businesses I keep small because of price or risk.",
  },
};

const portfolio = [
  // ── Qw 2026: the quarter before ──
  {
    asOf: "2026-06-30",
    shareOfPortfolio: null,
    holdings: [
      // ✎ the companies you held on Sep 30 and their size that day.
      //    Change each "?" to "biggest", "solid" or "small", and remove any you didn't hold
      { ticker: "ERF", tier: "solid" },
      { ticker: "POOL", tier: "solid" },
      { ticker: "TIC", tier: "solid" },
      { ticker: "RYN", tier: "small" },
      { ticker: "BZU", tier: "solid" },
      { ticker: "FRPH", tier: "solid" },
    ],
    moves: [
      { ticker: "USLM", action: "bought", date: "2026-07-07", price: 99 }, // ✎ day you bought
      {
        ticker: "USLM",
        action: "sold",
        date: "2026-07-26",
        price: 111.63,
        note: "In my original thesis, I said I'd start buying below $100, which I did at $99. It was a very small position, though, and when I needed the money for another investment, I ended up selling at $111.63. I still like the business and would probably buy again below $100, but I haven't had that opportunity yet.",
      }, // ✎ day you sold
      { ticker: "HAE", action: "bought", date: "2026-05-06", price: 53.4 }, // ✎ day you bought
      {
        ticker: "HAE",
        action: "sold",
        date: "2026-08-08",
        price: 88,
        note: "The shares had gone up so much in such a short time that I decided to sell at $88, even though there was still good upside to my 2030 base case. In hindsight, I should have been more patient with my own thesis. With the shares now at $128, this is one I clearly sold too early.",
      }, // ✎ day you sold
    ],
  },
  // ── Q3 2026: the quarter before ──
  {
    asOf: "2026-09-30",
    shareOfPortfolio: null,
    holdings: [
      // ✎ the companies you held on Sep 30 and their size that day.
      //    Change each "?" to "biggest", "solid" or "small", and remove any you didn't hold
      { ticker: "ERF", tier: "solid" },
      { ticker: "AMRZ", tier: "solid" },
      { ticker: "POOL", tier: "solid" },
      { ticker: "TIC", tier: "solid" },
      { ticker: "RYN", tier: "small" },
      { ticker: "BZU", tier: "solid" },
      { ticker: "FRPH", tier: "solid" },
    ],
    moves: [
      { ticker: "BNZL", action: "sold", date: "2026-07-29", price: 27.9 }, // ✎ confirm it belongs here
      {
        ticker: "ALX",
        action: "sold",
        date: "2026-08-19",
        price: 274,
        note: "The shares were getting close to the valuation I published in my original thesis. After a good run, I thought there was a better chance of getting another opportunity to buy at a lower price than of seeing much more upside from $274. So I decided to sell and keep following the company.",
      },
      {
        ticker: "TIC",
        action: "trimmed",
        date: "2026-08-20",
        price: 10.35,
        note: "Just a matter of position sizing. My view of the business hasn't changed.",
      },
    ],
  },
  // ── Q4 2026: the quarter before ──
  {
    asOf: "2026-12-07",
    shareOfPortfolio: null, // ✎ e.g. "about a third", or leave null
    holdings: [
      { ticker: "ERF", tier: "solid" },
      { ticker: "AMRZ", tier: "solid" },
      { ticker: "POOL", tier: "solid" },
      { ticker: "1882.HK", tier: "small" },
      { ticker: "TIC", tier: "small" },
      { ticker: "ALX", tier: "small" },
    ],
    moves: [
      {
        ticker: "BZU",
        action: "sold",
        date: "2026-10-30",
        price: 40.66,
        note: "After looking at GCC and Amrize's results, I still had some doubts about US margins and didn't see much upside for Buzzi in the short term. I was down around 5%, so I decided to sell and use the loss to offset some of this year's gains. I may buy back later.",
      },
      {
        ticker: "RYN",
        action: "sold",
        date: "2026-11-13",
        price: 21.5,
        note: "I still like Rayonier at $21.50, but I don't expect the share price to go much higher in the near term. Another opportunity came up where I'd rather have my money invested for now. I expect to have another chance to buy Rayonier at a similar price.",
      },
      {
        ticker: "1882.HK",
        action: "bought",
        date: "2026-11-18",
        price: 17.7,
      },
      {
        ticker: "FRPH",
        action: "sold",
        date: "2026-11-20",
        price: 17.75,
        note: "For tax reasons. I expect to buy back.",
      },
      {
        ticker: "ALX",
        action: "bought",
        date: "2026-11-22",
        price: 232.7,
        note: "3 months later, I got the chance to buy Alexander's again at a more attractive price. I've started with a smaller position than I had before, and I'll probably add to it if the shares keep falling. I've also spent a good amount of time revisiting the thesis since I sold.",
      },
    ],
  },
];

const behindTheNumber = [
  {
    title: "Accounting Required #05 - Channel Inventory",
    tag: "P&L",
    issue: 5,
    date: "2026-09-14",
    excerpt: "Why a manufacturer's sales can fall much faster than demand.",
    url: "https://colubeatid.substack.com/p/accounting-required-05-channel-inventory?r=392fuc",
    image: "images/behindthescenes.webp",
  },
  {
    title: "Accounting Required #04 - Negative Working Capital",
    tag: "P&L",
    issue: 4,
    date: "2026-07-09",
    excerpt:
      "The line on the balance sheet that scares off investors who never check what's underneath it",
    url: "https://colubeatid.substack.com/p/behind-the-number-04-negative-working",
    image: "images/behindthescenes.webp",
  },
  {
    title: "Accounting Required #03 - Depreciation Is a Guess",
    tag: "P&L",
    issue: 3,
    date: "2026-06-08",
    excerpt:
      "Three tests to find out whether a company's depreciation is hiding a cost or hiding a quality",
    url: "https://colubeatid.substack.com/p/behind-the-number-03-depreciation",
    image: "images/behindthescenes.webp",
  },
  {
    title:
      "Accounting Required #02 - Revenue went up. Did the business get better?",
    tag: "P&L",
    issue: 2,
    date: "2026-05-04",
    excerpt:
      "A framework to help you distinguish between real scaling and capital-intensive replication using three functional tests.",
    url: "https://colubeatid.substack.com/p/behind-the-number-02-revenue-went",
    image: "images/behindthescenes.webp",
  },
  {
    title: "Accounting Required #01 - Not All Revenue Is Created Equal",
    tag: "P&L",
    issue: 1,
    date: "2026-04-07",
    excerpt:
      "The difference between revenue a company owns and revenue it just rents, and why the income statement won't tell you.",
    url: "https://colubeatid.substack.com/p/behind-the-number-01-not-all-revenue",
    image: "images/behindthescenes.webp",
  },
];

// Key thesis questions - one per company
const keyQuestions = {
  AMRZ: "Does Amrize really have one network, or a collection of very different local businesses?",
  "HOM.U":
    "Can a 30% NAV discount close when the strategic buyer already validated the assets at book value?",
  RYN: "Is the market pricing only the trees while ignoring four million acres of optionality in solar, carbon, and real estate?",
  USLM: "Gross margins went from 30% to almost 49% in just three years. How much of that comes from real pricing power, how much from cheap gas, and is the stock still worth buying?",
  BQE: "Can a project-based consulting firm successfully transition to recurring water treatment contracts at scale?",
  HAE: "Is the market confusing a one-time revenue reclassification with actual organic decline?",
  CHE: "Can a debt-free holding company compound at 10%+ returns through buybacks alone, without acquisitions?",
  TIC: "Is Martin Franklin building a data center infrastructure play inside what the market still prices as a distressed industrial?",
  ALX: "With the Rego Park sale done and a special dividend likely, what is the remaining portfolio actually worth?",
  BZU: "Is the family-controlled buyback a signal that insiders see the stock as significantly undervalued?",
  MSA: "At what price does a 45% recurring revenue safety business become a buy despite its premium multiple?",
  BNZL: "Can Bunzl fix its US centralization problems while maintaining its acquisition flywheel?",
  VRE: "Was the 35% NAV discount justified by operational risk, or was the market simply wrong?",
  ERF: "Is the heavy capex cycle truly over, and will FCF conversion reach the levels management projects?",
  POOL: "When the construction cycle turns, does 64% recurring maintenance revenue protect or limit the upside?",
  FRPH: "Can an asset-heavy legacy business successfully reinvent itself as a full-cycle developer?",
  "3828.HK":
    "Is this a genuine cash fortress at panic prices, or is there a governance discount the market is correctly pricing?",
};
/* ═══════════════════════════════════════════════════════════
   COMPANY PAGES — optional extra content for company.html
   Keyed by ticker. EVERYTHING here is optional: a company with no
   entry (or a missing field) still renders; that section just hides.

   about      → 50–80 words before the timeline, in your own voice: what the
                company does and why you wrote the thesis. A text that starts
                with "Lorem ipsum" is never shown, locally or live.
   hook       → one line under the company name in the hero.
   hero       → { image, video, poster, caption }
                video: short muted .mp4/.webm (< 3 MB). poster is shown
                while it loads and to anyone with reduced motion on.
   metrics[]  → { label, value, note, asOf }   number tiles
   segments   → { title, unit, asOf, source, items:[{label, value, highlight}] }
   assets     → { title, intro, plants[], terminals[], elsewhere[], source }
                plants/terminals: { name, lat, lon, note }
   watchingReviewed → date you last reviewed the statuses below
   watching[] → { label, status: "ok"|"watch"|"broken", current, note,
                  range?: { min, max, limit, value, unit, limitLabel } }
                ⚠ "status" is YOUR call, not a calculation. Review it
                every time you publish an update.
   sources[]  → { label, url }   shown at the bottom of the business block

   Figures: always company-reported, always dated (asOf). Never live.
   ═══════════════════════════════════════════════════════════ */
const companyPages = {
  BZU: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "Buzzi is an Italian cement producer still controlled by the founding family. A large part of its profits actually comes from the US, where it owns some very well-positioned plants. That's important in cement, because transporting it is expensive and opening a new plant is far from easy. It also has a significant stake in Mexico. The Buzzi family has generally been conservative with debt, although its capital allocation is more debatable. It's a good collection of assets, but some markets are much better than others.",
    // ✎ EDITORIAL — rewrite in your own words
    hook: "An Italian cement maker that earns most of its money in America.",
    metrics: [
      {
        label: "Net sales",
        value: "€4.5bn",
        note: "FY 2025",
        asOf: "2025-12-31",
      },
      { label: "EBITDA", value: "€1.2bn", note: "FY 2025", asOf: "2025-12-31" },
      {
        label: "Net cash",
        value: "€896m",
        note: "Jun 30, 2026 · €1.11bn at YE 2025",
        asOf: "2026-06-30",
      },
      {
        label: "EBITDA margin",
        value: "22.1%",
        note: "H1 2026 · −190 bps YoY",
        asOf: "2026-06-30",
      },
      {
        label: "FY 2026 guidance",
        value: "€1.10–1.20bn",
        note: "Recurring EBITDA",
        asOf: "2026-08-04",
      },
      {
        label: "Family ownership",
        value: "~59%",
        note: "Buzzi family",
        asOf: "2025-12-31",
      },
    ],
    segments: {
      title: "Where H1 2026 sales came from",
      unit: "€m",
      asOf: "2026-06-30",
      source: "Buzzi H1 2026 report · S&P Global",
      total: 2188.5,
      items: [
        { label: "United States", value: 733.0, highlight: true },
        { label: "Brazil", value: 204.0 },
        { label: "Czech Rep. & Slovakia", value: 116.3 },
        { label: "UAE", value: 75.8 },
        { label: "Italy, Germany, Poland & rest", value: 1059.4 },
      ],
      note: "Mexico (50% JV) is equity-accounted and not in consolidated sales.",
    },
    assets: {
      title: "The US network",
      intro:
        "Eight cement plants and a chain of river terminals. Festus and Cape Girardeau sit on the Mississippi itself, where barges move cement far beyond the usual trucking radius.",
      plants: [
        {
          name: "Festus, MO",
          lat: 38.2,
          lon: -90.37,
          note: "Largest plant (the Selma plant) · ~2.5 Mt clinker · anchors the St. Louis market",
          featured: true,
        },
        {
          name: "Cape Girardeau, MO",
          lat: 37.26,
          lon: -89.52,
          note: "Mississippi river plant",
        },
        {
          name: "Greencastle, IN",
          lat: 39.64,
          lon: -86.86,
          note: "Indiana plant",
        },
        {
          name: "Chattanooga, TN",
          lat: 35.08,
          lon: -85.36,
          note: "Signal Mountain · Tennessee market",
        },
        {
          name: "Stockertown, PA",
          lat: 40.75,
          lon: -75.26,
          note: "Lehigh Valley · Northeast market",
        },
        { name: "Pryor, OK", lat: 36.28, lon: -95.31, note: "Oklahoma plant" },
        {
          name: "Maryneal, TX",
          lat: 32.23,
          lon: -100.45,
          note: "15–20 mi from the Abilene / Sweetwater data-center cluster",
          featured: true,
        },
        {
          name: "San Antonio, TX",
          lat: 29.63,
          lon: -98.5,
          note: "Alamo Cement",
        },
      ],
      terminals: [
        {
          name: "St. Louis, MO",
          lat: 38.63,
          lon: -90.19,
          note: "River terminal",
        },
        {
          name: "Memphis, TN",
          lat: 35.11,
          lon: -90.06,
          note: "River terminal",
        },
        {
          name: "Bonner Springs, KS",
          lat: 39.06,
          lon: -94.88,
          note: "Missouri river terminal",
        },
        {
          name: "Oglesby, IL",
          lat: 41.29,
          lon: -89.06,
          note: "Illinois river terminal",
        },
      ],
      elsewhere: [
        "Italy",
        "Germany",
        "Luxembourg",
        "Netherlands",
        "Poland",
        "Czech Republic & Slovakia",
        "Ukraine",
        "Brazil",
        "Mexico (JV)",
        "UAE",
      ],
      // Other points the story needs on the map
      others: [
        {
          name: "Hannibal, MO",
          lat: 39.65,
          lon: -91.32,
          note: "Cement plant owned by Quikrete since it bought Summit Materials (Feb 2025)",
          group: "quikrete",
        },
        {
          name: "Davenport, IA",
          lat: 41.46,
          lon: -90.72,
          note: "Cement plant owned by Quikrete since it bought Summit Materials (Feb 2025)",
          group: "quikrete",
        },
        {
          name: "Abilene / Sweetwater",
          lat: 32.46,
          lon: -100.05,
          note: "Data-center cluster",
          group: "dc",
        },
      ],
      source: "Buzzi Unicem USA · company filings. River paths are schematic.",
    },

    mapViews: {
      us: [
        [-104, 28.5],
        [-73.5, 45],
      ],
      corridor: [
        [-97, 34],
        [-84, 43],
      ],
      festus: [
        [-92.6, 36.6],
        [-88.4, 39.6],
      ],
      texas: [
        [-103, 28.8],
        [-96.5, 33.6],
      ],
      upriver: [
        [-93.2, 37.4],
        [-88.4, 42.2],
      ],
    },

    /* ── THE PAGE: hero + one chapter per publication ─────────────
       Read top to bottom. Each chapter is matched to an article by `ref`
       (any piece of its URL; the longest match wins). Publications with
       no chapter still appear, with their own image.

       layout:
         "split"     → text on one side, moving image on the other (side: "left"|"right")
         "fullbleed" → photo fills the screen, title over it, cards float on it
         "numbers"   → big counting figures, no image
         "dark"      → deep-green band with animated bars (balance-sheet style)
       Common fields:
         title, more (behind "+"), image, video, motion ("zoom-in" | "zoom-out" | "pan-left" | "pan-right" | "rise")
         cards  → floating cards on the image: { x, y, value, label } (x/y in % of the image;
                  find them with company.html?ticker=BZU&edit=1)
         explore → optional tabs under a chapter: [{ label, image, caption, cards }]
         inside  → 2–3 short teasers shown as "In the full piece" (the hook to click)
         readMin → optional reading time in minutes, shown on the button
       ✎ EDITORIAL — every line of copy is a first draft. Rewrite freely.
       ──────────────────────────────────────────────────────────── */
    hero: {
      image: "images/bzu/hero-silo.webp",
      video: null, // e.g. "video/bzu-hero.mp4" (short muted loop)
      title: "An Italian cement maker that earns most of its money in America.",
      cards: [
        {
          x: 16,
          y: 30,
          value: "58%",
          label: "of EBITDA from the United States",
        },
        { x: 80, y: 66, value: "€1.13bn", label: "net cash, not debt" },
      ],
    },
    chapters: [
      {
        ref: "buzzi-spa-bzumi",
        layout: "split",
        inside: [
          "How Buzzi's Mississippi network gives it an advantage in the US cement market.",
          "Why having €1.1 billion in net cash isn't necessarily good news for shareholders.",
          "How Russia, family control and future CO₂ costs affect the valuation, with bear, base and bull cases through 2028.",
        ],
        side: "right",
        image: "images/bzu/plant-dawn.webp",
        motion: "zoom-out",
        title: "Buzzi: Is 6x EBITDA Really Cheap?",
        lead: "Most of Buzzi's profits come from the US, yet the stock was trading at around 6x EBITDA. I wanted to understand why the discount was there and whether it was actually an opportunity.",
        more: "The thesis found three reasons for the discount: a family that hoards cash (€1.13bn net), exposure to Russia (~€303m of 2025 sales treated as stranded) and decarbonisation capex of €350m+ a year. Not a growth story. A balance sheet and a set of assets that protect you in a bad market.",
        cards: [
          { x: 22, y: 20, value: "14", label: "countries" },
          { x: 74, y: 82, value: "~6x", label: "EBITDA, a European multiple" },
        ],
      },
      {
        ref: "buzzi-spa-bzumi-fy-2025-results",
        layout: "numbers",
        image: "images/bzu/Terminalcement.webp",
        inside: [
          "Where the 240 basis points of margin went",
          "Region by region, from Texas to Poland",
        ],
        title: "Top of guidance, with thinner margins.",
        lead: "The year landed where management said it would. The US carried the pressure: lower volumes on a heavy fixed-cost base.",
        items: [
          {
            value: "€1.23bn",
            label: "Recurring EBITDA, FY 2025, top of guidance",
          },
          { value: "−240bps", label: "Group EBITDA margin" },
          { value: "−7.0%", label: "US sales in 2025" },
        ],
      },
      {
        ref: "the-mississippi-buzzis-structural",
        layout: "fullbleed",
        inside: [
          "How thermodynamics, regulation and geography built the moat",
          "Why the river roughly doubles European margins",
          "The petcoke loop: cement down, fuel back up",
        ],
        image: "images/bzu/barge.webp",
        motion: "pan-left",
        title:
          "On the Mississippi, cement travels further than any truck can take it.",
        lead: "Cement is heavy and cheap, so it rarely goes far by road. A plant on the river reaches markets hundreds of miles away by barge.",
        more: "Festus is the largest plant in the US network, with about 2.5 Mt of clinker. Barges carry cement down to the Gulf and come back with petcoke for the kilns. Explore the network and the loop below.",
        explore: [
          {
            label: "The network",
            image: "images/bzu/river-map.webp",
            caption:
              "Buzzi's US cement plants on the Mississippi river system. Base map: Shannon1, Wikimedia Commons (CC BY-SA 4.0).",
            cards: [
              {
                x: 64,
                y: 49,
                value: "Festus",
                label:
                  "Largest plant, ~2.5 Mt clinker, on the river next to St. Louis",
              },
              {
                x: 65,
                y: 52.5,
                value: "Cape Girardeau",
                label: "Second Mississippi river plant",
              },
              { x: 66.5, y: 63.8, value: "Memphis", label: "River terminal" },
              {
                x: 53.4,
                y: 47.8,
                value: "Kansas City",
                label: "Bonner Springs terminal on the Missouri",
              },
              { x: 52.8, y: 58.8, value: "Pryor", label: "Oklahoma plant" },
              {
                x: 72.5,
                y: 42.6,
                value: "Greencastle",
                label: "Indiana plant",
              },
              {
                x: 78.2,
                y: 63,
                value: "Chattanooga",
                label: "Tennessee plant",
              },
              {
                x: 39.8,
                y: 79.8,
                value: "Maryneal",
                label: "West Texas plant, 15–20 mi from a data-center cluster",
              },
            ],
          },
          {
            label: "The petcoke loop",
            image: "images/bzu/petcoke-loop.webp",
            caption:
              "Cement goes down the river; petcoke for the kilns comes back up.",
            cards: [],
          },
        ],
      },
      {
        ref: "is-buzzis-buyback-real-capital-allocation",
        layout: "split",
        inside: [
          "What the buying pattern reveals that the total hides",
          "The question holders keep asking, answered",
        ],
        title:
          "The family is buying back stock. The pattern says more than the total.",
        image: "images/bzu/Buybacks.webp",
        lead: "With net cash on the balance sheet, Buzzi can always afford a buyback. The question is whether the way it buys shows conviction about the price.",
      },
      {
        ref: "buzzi-spa-bzumi-h1-2026-results",
        layout: "split",
        inside: [
          "Why the US margin fell for different reasons in different markets",
          "Where the Texas pressure is coming from",
        ],
        side: "left",
        image: "images/bzu/hero-silo.webp", // ✎ needs a Texas image: e.g. "images/bzu/texas.webp"
        motion: "pan-right",
        title: "The US pressure is mostly in Texas.",
        lead: "In H1 2026, US net sales fell 6.9%. Competition, fuel costs and a weaker dollar, but not equally across the network.",
        more: "New supply, including imports ground in Texas, has kept prices flat there. Brazil, now fully consolidated, grew 23.8% in the same half.",
        cards: [
          { x: 24, y: 24, value: "−6.9%", label: "US net sales, H1 2026" },
          { x: 76, y: 78, value: "+23.8%", label: "Brazil net sales" },
        ],
      },
      {
        ref: "buzzi-quikrete-and-the-mississippi",
        layout: "fullbleed",
        inside: [
          "What the map misses about plants, terminals and captive demand",
          "Where Festus's river volumes could go",
        ],
        image: "images/bzu/quikrete-river.webp",
        motion: "zoom-in",
        title:
          "What happens when your biggest customer starts making its own cement?",
        lead: "Quikrete bought Summit Materials in 2025, and with it cement plants on the same river system as Festus.",
        more: "Every tonne Quikrete makes itself is a tonne it may not buy from Buzzi. The piece looks at where those river volumes could go.",
        cards: [
          {
            x: 17,
            y: 36,
            value: "~6%",
            label: "of Buzzi's US sales go to Quikrete",
          },
          {
            x: 86,
            y: 42,
            value: "2 plants",
            label: "Hannibal, MO and Davenport, IA, now Quikrete's",
          },
        ],
      },
      {
        ref: "i-mapped-the-materials-around-25",
        layout: "split",
        inside: [
          "The materials map around 25 Texas data-center sites",
          "Who actually supplies the tonnes",
        ],
        side: "right",
        image: null, // uses the article image until you add one
        motion: "zoom-in",
        title: "A data-center boom, 15 miles from a Buzzi plant.",
        lead: "Maryneal, Texas, sits next to the Abilene and Sweetwater cluster. Management ties roughly a tenth of H1 US cement volumes to data-center projects.",
        more: "I mapped the materials suppliers around 25 Texas data-center sites to see who actually gets the tonnes.",
        cards: [
          {
            x: 24,
            y: 26,
            value: "~10%",
            label: "of H1 US volumes tied to data centers",
          },
          { x: 74, y: 76, value: "25", label: "Texas sites mapped" },
        ],
      },
    ],

    // ✎ EDITORIAL — status is your judgement; current values are reported figures
    watchingReviewed: "2026-08-20",
    watching: [
      {
        label: "US pricing in Texas",
        status: "watch",
        current: "US net sales −6.9% in H1 2026",
        note: "Competition, fuel costs and a weaker dollar. The pressure is mostly in Texas, not across the network.",
      },
      {
        label: "Balance sheet behind the buyback",
        status: "ok",
        current: "Net cash €896m",
        note: "Leverage ceiling set by management: net debt / EBITDA below 1.5x.",
        range: {
          min: -1.5,
          max: 2.5,
          limit: 1.5,
          value: -0.75,
          unit: "x",
          limitLabel: "1.5x ceiling",
          valueLabel: "−0.75x (net cash / FY25 EBITDA)",
        },
      },
      {
        label: "Data-center demand at Maryneal",
        status: "ok",
        current: "~10% of H1 US cement volumes",
        note: "Management attributes roughly a tenth of US volumes to data-center projects.",
      },
      {
        label: "Quikrete making its own cement",
        status: "watch",
        current: "Open question",
        note: "If Buzzi's biggest customer self-supplies more, river volumes need a new home.",
      },
      {
        label: "FY 2026 EBITDA vs guidance",
        status: "ok",
        current: "€1.10–1.20bn guided",
        note: "FY 2025 was €1.2bn. The top of the range means a flat year.",
      },
    ],
    sources: [
      {
        label: "Buzzi — investor relations",
        url: "https://www.buzzi.com/en/investors",
      },
      {
        label: "S&P Global — H1 2026 volumes",
        url: "https://www.spglobal.com/energy/en/news-research/latest-news/metals/080526-buzzi-cement-volumes-rise-on-brazil-strength-despite-weaker-europe",
      },
    ],
  },

  /* ═══════════════════════════════════════════════════════════
     POOL — example of the pattern to follow for every company
     1. hero      → cover photo + your headline (+ optional cards)
     2. chapters  → one block per publication you want to customise.
                    ref = any piece of the article URL.
                    Only write what you want to change: anything missing
                    (title, text, image) comes from the article itself.
                    Publications without a block still appear automatically.
     Photos: put them in images/pool/ and point `image` at them.
     ✎ EDITORIAL — copy below is a first draft from your summaries.
     ═══════════════════════════════════════════════════════════ */
  ERF: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "Eurofins runs a large network of labs, testing food, water, medicines and clinical samples for other companies. It's a business where size helps, since large labs can process more samples using the same expensive equipment, bringing down the cost per test. Gilles Martin has spent nearly 40 years building this network, mostly through acquisitions and new sites. I like the economics of the business, although integrating so many labs and IT systems has been a lot harder than it sounds.",
    chapters: [
      {
        // 01 · Original thesis (2026-01-08)
        ref: "eurofins-scientific-erfpa",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title: "Eurofins Scientific: What Can Its Labs Earn?",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "Eurofins has spent years buying, building and reorganising laboratories. I wanted to understand how much of that investment could start showing up in margins and cash flow, and what could still delay it.",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "Why smaller laboratories struggle to match Eurofins' cost per test, and how its network gives it an advantage.",
          "Mature labs were already at 24.1% EBITDA margins in H1 2025, compared with 22.4% for the group. What's holding the rest back?",
          "Gilles sold MET Labs at around 14x EBITDA while Eurofins shares traded below 10x. I look at his buybacks and capital allocation decisions.",
        ],
      },
      {
        ref: "update-eurofins-scientific-erf-fy",
        image: "images/erf/erffy25.webp",
      },
      {
        ref: "update-eurofins-scientific-erf-q1",
        image: "images/erf/erfQ1.webp",
      },
      {
        ref: "update-eurofins-scientific-erf-h1",
        image: "images/erf/erfQ2.webp",
      },
      {
        ref: "eurofins-still-interesting-at-81",
        image: "images/erf/erfQ3.webp",
      },
      // 02 · FY 2025 Results and 03 · Q1 2026 Results have no block:
      //      they appear automatically. To change only their photo:
      //      { ref: "pool-corporation-pool-fy-2025", image: "images/pool/fy2025.webp" },
    ],
  },
  ALX: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "Alexander's is a small REIT with just four properties in New York. Most of its rental income comes from Bloomberg’s offices at 731 Lexington Avenue, with the rest mainly tied to retail and apartments in Queens. It’s not a business where you need to follow dozens of buildings. A single tenant, vacancy or property sale can change the numbers quite a bit. That makes it interesting to value asset by asset, although the concentration and its relationship with Vornado are real drawbacks.",
    chapters: [
      {
        // 01 · Original thesis (2025-12-29)
        ref: "alexanders-inc-nyse-alx",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title: "Alexander's ($ALX): A Vacant Building Sold for $235.5 Million",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "[UPDATED: MAR 2026] I had valued Rego Park I at $100-130M. The sale came in well above my estimate, but the bigger question is what the rest of Alexander’s properties are actually worth.",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "Rego Park I: Why a vacant property sold for almost twice my original estimate.",
          "731 Lexington: Bloomberg is staying until 2040, but 83,000 sq ft of retail space is still empty.",
          "Dividends and valuation: The potential special dividend, the remaining portfolio and the risks the market is still pricing in.",
        ],
      },
      {
        ref: "update-alexanders-alx-fy-2025-results",
        image: "images/alx/alxfy25.webp",
      },
      {
        ref: "alexanders-inc-read-the-8-k-before",
        image: "images/alx/alx8k.webp",
      },
      {
        ref: "update-alexanders-alx-q2-2026",
        image: "images/alx/alxQ2.webp",
      },
      // 02 · FY 2025 Results and 03 · Q1 2026 Results have no block:
      //      they appear automatically. To change only their photo:
      //      { ref: "pool-corporation-pool-fy-2025", image: "images/pool/fy2025.webp" },
    ],
  },
  TIC: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "TIC Solutions spent years inspecting pipelines, refineries and other industrial infrastructure, a business with quite a lot of recurring work. With the NV5 acquisition, Martin Franklin has added engineering, geospatial services and data center projects, which generally have better margins and make TIC a very different company from what it was a few years ago. I like the direction he's taking it, although the acquisition came with a lot of debt, and how quickly they can bring that down will matter quite a bit.",
    chapters: [
      {
        // 01 · Original thesis (2026-02-20)
        ref: "tic-solutions-nyse-tic",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "TIC Solutions: Buying Into Martin Franklin's Next Transformation",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "Martin Franklin has added higher-margin engineering, geospatial services and data center exposure. Can he reduce the debt enough for the market to recognize what TIC has become?",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "A different business after NV5. Engineering and geospatial services now account for almost half of revenue, with much higher gross margins than traditional inspection.",
          // ✎ add up to two more real lines here; until then only the one above is shown
        ],
      },
      {
        ref: "update-tic-solutions-tic-fy-2025",
        image: "images/tic/TICfy25.webp",
      },
      {
        ref: "update-tic-solutions-tic-q1-2026",
        image: "images/tic/TICQ1.webp",
      },
      {
        ref: "tics-new-31885-framework-growth-over",
        image: "images/tic/TICpres.webp",
        imageFit: "contain", // figures: shown whole, never cropped or zoomed
      },
      {
        ref: "update-tic-solutions-tic-q2-2026",
        image: "images/tic/TICQ2.webp",
      },
      {
        ref: "update-tic",
        layout: "fullbleed",
        image: "images/tic/TICQ326.webp",
      },
      {
        ref: "tics-data-center-business-region",
        image: "images/tic/TICDC.webp",
        imageFit: "contain", // a map with figures: shown whole, never cropped or zoomed
      },

      // 02 · FY 2025 Results and 03 · Q1 2026 Results have no block:
      //      they appear automatically. To change only their photo:
      //      { ref: "pool-corporation-pool-fy-2025", image: "images/pool/fy2025.webp" },
    ],
  },
  FRPH: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "FRP Holdings is a small, family-controlled real estate company with a pretty unusual portfolio. It collects royalties from mining operations, owns apartments in Washington, D.C., and has warehouses, land and development projects across the U.S. Mining generates cash without requiring much investment from FRP. Developing properties is a different business, with more money tied up and returns that take years to show up. I find the assets interesting, but what matters most is how much value the company can actually create for shareholders.",
    chapters: [
      {
        // 01 · Original thesis (2025-12-06)
        ref: "frp-holdings-inc-nasdaq-frph",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title: "FRP Holdings ($FRPH): What Are Its Properties Really Worth?",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "A company collecting mining royalties while owning waterfront apartments, warehouses and development land. My valuation suggests the assets are worth considerably more than the share price, but realizing that value isn't so simple.",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "At $22.50 per share, I valued cash and mining at $19.50. That left roughly $3 for the rest of the business.",
          "FRP owns 4,280 acres in Brooksville with entitlements for 5,800 homes, alongside valuable waterfront properties in Washington, D.C.",
          "Bringing industrial development in-house could improve returns, but vacant warehouses and rising corporate costs are putting the strategy to the test.",
        ],
      },
      {
        ref: "lets-talk-about-frp-holdings",
        image: "images/frp/FRPH.webp",
      },
      {
        ref: "update-frp-holdings-inc-frph-fy-2025",
        image: "images/frp/FRPHfy25.webp",
      },
      {
        ref: "update-frp-holdings-inc-frph-q1-2026",
        image: "images/frp/FRPHQ1.webp",
      },
      {
        ref: "update-frp-holdings-inc-frph-q2-2026",
        image: "images/frp/FRPHQ2.webp",
      },
      {
        ref: "frp-holdings-q3-its-not-just-about",
        layout: "fullbleed",
        image: "images/frp/FRPHQ3.webp",
      },

      // 02 · FY 2025 Results and 03 · Q1 2026 Results have no block:
      //      they appear automatically. To change only their photo:
      //      { ref: "pool-corporation-pool-fy-2025", image: "images/pool/fy2025.webp" },
    ],
  },
  RYN: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "Rayonier owns around four million acres of timberland across the US. Most of its business is pretty simple: grow trees, harvest them and sell the wood. But some of that land can be worth much more for housing, solar projects or other uses. The merger with PotlatchDeltic also added sawmills to the business. What interests me most is the difference between what these assets are worth in private transactions and what investors are paying for the shares. The question is how much of that value shareholders will actually see.",
    chapters: [
      {
        // 01 · Original thesis (2026-06-16)
        ref: "rayonier-inc-nyse-ryn",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "Rayonier ($RYN): Why I'm Paying for Trees to Get the Land for Free.",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "Private buyers have paid far more for Rayonier's land than the stock market seems to value it. Is the market missing something, or is the discount justified?",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "44x vs. 18x: Why Rayonier sold timberland at 44x three-year EBITDA while its shares implied a multiple closer to 18x.",
          "More than just timber: How real estate development, solar projects and carbon storage could make some of its land much more valuable.",
          "A recovery that may take years: Why Southern timber oversupply and the PotlatchDeltic merger make the investment more complicated than simply waiting for housing to recover.",
        ],
      },
      {
        ref: "lets-talk-about-rayonier",
        image: "images/ryn/RYNtalk.webp",
        imageFit: "contain", // figures on it: shown whole, never cropped or zoomed
      },
      {
        ref: "update-rayonier-inc-ryn-q2-2026-results",
        image: "images/ryn/RYNQ2.webp",
      },
      {
        ref: "rayonier-q3-more-land-sales-more",
        image: "images/ryn/RYNQ32026.webp",
      },
      // 02 · FY 2025 Results and 03 · Q1 2026 Results have no block:
      //      they appear automatically. To change only their photo:
      //      { ref: "pool-corporation-pool-fy-2025", image: "images/pool/fy2025.webp" },
    ],
  },
  POOL: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "POOL supplies the contractors who build and maintain swimming pools. Most sales come from existing pools, which still need chemicals, equipment and repairs even when construction slows. What I find interesting is its distribution network: local inventory, fast delivery and a broad product range that's hard for smaller competitors to match. But running that network isn't cheap. When new pool construction falls, revenue can hold up reasonably well while margins and profits take a much bigger hit.",
    hero: {
      image: "images/POOL.webp", // ✎ swap for images/pool/hero.webp when you have it
      title:
        "A distribution machine where most of the revenue comes back every year.",
      cards: [
        {
          x: 18,
          y: 32,
          value: "64%",
          label: "of revenue tied to mandatory maintenance",
        },
      ],
    },
    chapters: [
      {
        // 01 · Original thesis (Dec 19, 2025)
        ref: "pool-corporation-nasdaq-pool",
        layout: "split",
        side: "right",
        image: null, // ✎ e.g. "images/pool/thesis.webp" (null = thesis image)
        title:
          "Pools need chemicals and repairs whether or not anyone builds a new one.",
        lead: "Maintenance accounts for 64% of sales, but weak construction is still hurting profits. The question is how much POOL can earn when volumes recover.",
        inside: [
          "Why small contractors depend on POOL's local inventory, fast delivery and credit",
          "How 50+ new distribution centers are weighing on margins",
          "What the bear, base and bull cases imply for the stock",
        ],
        cards: [{ x: 74, y: 80, value: "64%", label: "maintenance revenue" }],
      },
      // 02 · FY 2025 Results and 03 · Q1 2026 Results have no block:
      //      they appear automatically. To change only their photo:
      //      { ref: "pool-corporation-pool-fy-2025", image: "images/pool/fy2025.webp" },
      {
        // 05 · FY 2026 (Oct 26, 2026)
        ref: "update-pool-corporation-pool-fy-2025",
        image: "images/pool/Poolfy25.webp", // ✎ a wide, dramatic photo works best here, e.g. "images/pool/q3-2026.webp"
      },
      {
        // 05 · FY 2026 (Oct 26, 2026)
        ref: "update-pool-corporation-pool-q1-2026",
        image: "images/pool/PoolQ1.webp", // ✎ a wide, dramatic photo works best here, e.g. "images/pool/q3-2026.webp"
      },
      {
        // 04 · Q2 2026 (Jul 30, 2026)
        ref: "update-pool-corporation-pool-q2-2026",
        layout: "split",
        side: "left",
        image: "images/pool/PoolQ2.webp", // ✎ e.g. "images/pool/q2-2026.webp"
        title: "The problem wasn't maintenance demand.",
        lead: "Q2 2026. Maintenance held up. What moved the numbers was elsewhere.",
        inside: [
          "Freight and customer mix",
          "Where POOL360 fits in",
          "What the buyback tells you",
        ],
      },
      {
        // 05 · Q3 2026 (Oct 26, 2026)
        ref: "pool-it-didnt-need-a-great-quarter",
        layout: "fullbleed",
        image: "images/pool/PoolQ3.webp", // ✎ a wide, dramatic photo works best here, e.g. "images/pool/q3-2026.webp"
        title: "It didn't need a great quarter.",
        lead: "Q3 gave investors some reasons to be less pessimistic.",
        inside: [
          "Why the quarter was enough",
          "Why I'm giving Watwood more credit",
          "How much margin POOL can still recover",
        ],
      },
    ],
  },
  AMRZ: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "Amrize is Holcim's former North American business, spun off in 2025. It produces cement, aggregates and ready-mix concrete, and also owns a large roofing business built through acquisitions. What interests me most is Building Materials. These are very local markets, where having the right quarries, plants and distribution network can make a big difference. Building Envelope is a different story. It's an attractive business, but I'm less convinced by the returns Amrize has earned on the money spent acquiring companies.",
    chapters: [
      {
        // 01 · Original thesis (2026-09-03)
        ref: "amrize-ltd-nyse-amrz-building-materials",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "Amriz ($AMRZ): Strong in Cement and Aggregates, Less Convincing in Roofing",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "I like its cement and aggregates business, but I'm less convinced by the roofing acquisitions. After going through the assets, management and valuation, I found a few reasons to be cautious.",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "A closer look at the cement and aggregates network, including where Amrize has strong local positions and where competitors like Buzzi have an advantage.",
          "Holcim spent over $6.3 billion building the roofing business. I looked at the returns so far, and I'm not particularly impressed.",
          "My Base case showed a 13.8% annual return at the publication price. Why I still started with a small position, and what would make me buy more.",
        ],
      },
      {
        // 05 · Q3 2026 (Oct 26, 2026)
        ref: "i-expected-more-from-amrize-but-im",
        layout: "fullbleed",
        image: "images/amrz/AmrizeQ3.webp", // ✎ a wide, dramatic photo works best here, e.g. "images/pool/q3-2026.webp"
        title: "I Expected More from Amrize, but I'm Still Holding",
        lead: "Pricing held up well in Building Materials, but I'm more cautious about the returns on roofing and how quickly cash flow can improve.",
        inside: [
          "What held up in Building Materials despite weaker volumes",
          "Why I'm still questioning the returns on Holcim's roofing acquisitions",
          "Why I'm no longer using Amrize's original cash flow target in my Base case",
        ],
      },
    ],
  },
  "HOM.U": {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "BSR is a small apartment REIT listed in Toronto, even though it doesn't own a single property in Canada. It has 26 apartment communities across Texas, Oklahoma and Arkansas, mostly around Houston, Dallas and Austin. Think low-rise apartments with pools, gyms and covered parking. Two Arkansas families built the business over several decades, and the people running it know these local rental markets well. Almost 90% of its income comes from Texas, so what happens in those markets matters quite a bit.",
    chapters: [
      {
        // 01 · Original thesis (2026-07-16)
        ref: "bsr-reit-tsx-homu-the-29-gap-avalonbay",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "BSR REIT ($BSRT): A 29% Discount After AvalonBay Paid Book Value.",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "BSR trades around 29% below its reported NAV, even though AvalonBay paid close to book value for a third of its apartments. The recent acquisitions are still leasing up, cash earnings have fallen and there's more debt to deal with. I'm trying to work out how much of that discount makes sense.",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "What AvalonBay paid for a third of the portfolio, and how I value the properties BSR still owns.",
          "How the apartments are performing across Houston, Dallas and Austin, including the newer properties still leasing up.",
          "The debt maturities, distribution coverage and what could keep the 29% NAV discount from closing.",
        ],
      },
    ],
  },
  USLM: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "USLM is a regional lime producer, with most of its profits coming from Texas. It mines high-quality limestone and sells products used in road construction, steelmaking, water treatment and other industrial processes. It looks like a fairly simple commodity business, but location matters a lot here. Transport costs, limestone reserves and strict permitting make it difficult for competitors to enter its markets, especially around Dallas–Fort Worth. That's what makes USLM interesting to me, although cheap Permian gas has also helped its recent profitability.",
    chapters: [
      {
        // 01 · Original thesis (2026-05-28)
        ref: "united-states-lime-and-minerals-inc",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title: "USLM: A Local Monopoly Priced Like a Commodity Stock",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "Gross margins went from 30% to almost 49% in just three years. How much of that comes from real pricing power, how much from cheap gas, and is the stock still worth buying?",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "Why high-quality limestone reserves, transport costs and strict permitting make it so difficult to compete with USLM around Dallas–Fort Worth.",
          "How much of USLM's margins depend on unusually cheap Permian gas, and what happens if that advantage starts to disappear.",
          "What the new kiln, nearly $400 million in cash and family control mean for my valuation, including the price I'd be willing to pay.",
        ],
      },
    ],
  },
  BQE: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "BQE Water helps mining companies treat contaminated water before it can be released into the environment. It develops treatment processes for things like cyanide, selenium and dissolved metals, and often stays to operate the plants. The interesting part is that BQE doesn't usually own those plants, so it can grow without investing much capital. Some customers sign contracts lasting years, while others start with emergency work paid month to month. Turning those temporary jobs into longer contracts can take quite a while.",
    chapters: [
      {
        // 01 · Original thesis (2026-05-06)
        ref: "bqe-water-inc-tsx-v-bqe",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "BQE Water: A Small Water Treatment Business with High Returns on Capital",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "BQE operates water treatment plants for mines without having to own them. It has just signed three multi-year contracts, including a 20-year agreement with the British Columbia government, while the market still seems to value it like a consulting business. Eagle Mine is the next test, and at over CAD $80, I'm interested in how much of that future recurring revenue is already priced in.",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "How BQE earns such high returns on capital without owning the treatment plants it operates.",
          "What the new contracts with Britannia, Canadian Royalties and Quebec mean for recurring revenue, and why Eagle Mine is still important.",
          "How I value BQE across different scenarios, including the risks around Eagle, the China JV and margin recovery.",
        ],
      },
    ],
  },
  HAE: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "Haemonetics makes medical devices used in plasma donation centers and hospitals. In Plasma, customers buy its collection machines and then keep buying disposable kits for every donation. That gives it recurring sales and high margins, although a few large customers account for a lot of the business. It also sells blood-clotting tests and devices that close blood vessels after medical procedures. The Hospital business is more competitive, and some acquisitions haven't worked as management expected.",
    chapters: [
      {
        // 01 · Original thesis (2026-04-22)
        ref: "haemonetics-nyse-hae",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title: "Haemonetics: What is the market missing at $60?",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "Haemonetics trades at around 12x earnings after losing a major Plasma customer. Reported revenue is down 2.7%, but organic growth excluding CSL is 7.5%, and Plasma still earns 36% operating margins. Is the market being too pessimistic about the rest of the business?",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "Why reported revenue is falling while the underlying business continues to grow.",
          "How Haemonetics keeps customers in its Plasma business, and what the loss of CSL tells us about those switching costs.",
          "Where my base case comes from, including the risks around acquisitions and customer concentration.",
        ],
      },
    ],
  },
  CHE: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "Chemed is an unusual company. It owns VITAS, the largest hospice provider in the US, and Roto-Rooter, the plumbing and drain-cleaning business. VITAS cares for patients near the end of life, mostly paid by Medicare. Roto-Rooter handles blocked drains, plumbing emergencies and water damage. Both rely on having people available locally, often at short notice. Chemed has no long-term debt and has spent years using its cash to buy back shares, although margins are under pressure in both businesses.",
    chapters: [
      {
        // 01 · Original thesis (2026-03-23)
        ref: "chemed-corporation-nyse-che",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "Cheme ($CHE): Two Market Leaders, No Debt, and a Stock Near Three-Year Lows",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "Chemed generates around $325M in annual free cash flow, but both businesses are having problems. VITAS is dealing with Medicare reimbursement limits, while Roto-Rooter's margins have fallen as customer acquisition costs rise. At around $393, I'm trying to work out how much recovery is needed to make the valuation interesting.",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "Why VITAS keeps growing its patient numbers while margins suffer, and whether the Medicare Cap problem can improve.",
          "How rising Google advertising costs and insurance claim reductions are affecting Roto-Rooter's profitability.",
          "What Chemed's long history of buybacks means for future returns",
        ],
      },
    ],
  },
  MSA: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about: "", // ✎ not written yet: the overview shows the facts and the latest research until it is
    chapters: [
      {
        // 01 · Original thesis (2026-3-3)
        ref: "msa-safety-incorporated-nyse-msa",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "An elite 'regulatory tax' on safety with 45% recurring revenue, but right now it's a great business at a very difficult price.",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "At what price does a 45% recurring revenue safety business become a buy despite its premium multiple?",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          // ✎ placeholder line removed: write a real one or leave it out
          // ✎ placeholder line removed: write a real one or leave it out
          // ✎ placeholder line removed: write a real one or leave it out
        ],
      },
    ],
  },
  BNZL: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "Bunzl supplies the everyday products that businesses need but don't want to spend much time buying: food packaging, gloves, cleaning supplies and safety equipment. A large customer might deal with dozens of suppliers, while Bunzl can handle most of that through one ordering and delivery system. Over time, this makes customer relationships harder to replace, especially when their purchasing systems are connected. Bunzl also generates plenty of cash, which it regularly uses to buy smaller distributors and expand into new markets.",
    chapters: [
      {
        // 01 · Original thesis (2026-02-04)
        ref: "bunzl-plc-lon-bnzl",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "Bunzl ($BNZL.L): A Cash-Generating Distributor at a Historical Discount",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "Bunzl is trading at a historical discount after problems with its US centralization hurt margins and customer service. The business has a long record of acquisitions and strong cash generation, but how much of that US profit can realistically come back?",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "What went wrong with the US centralization and how much of the margin decline Bunzl can recover.",
          "How Bunzl has grown by buying smaller distributors, and whether those acquisitions can keep delivering good returns.",
          "What the business could be worth at around £20.50, including the risks if the US recovery takes longer than expected.",
        ],
      },
      {
        ref: "update-bunzl-plc-bnzll-fy-2025-results",
        image: "images/bunzl/bunzlfy25.webp",
      },
    ],
  },
  VRE: {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about:
      "Veris Residential owns high-end rental apartments, mostly around Jersey City and other parts of the Northeast. It used to be Mack-Cali, an office-heavy REIT, but has spent years selling those properties and focusing on residential buildings. Its portfolio is relatively young, with many apartments close to Manhattan and tenants earning well above average incomes. That helps with rental demand and keeps maintenance costs lower than at older properties. The company still carries quite a lot of debt, though, so management's decisions matter here.",
    chapters: [
      {
        // 01 · Original thesis (2025-12-11)
        ref: "veris-residential-nyse-vre-the-deep",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "Veris Residential ($VRE): Luxury Apartments at a 35% Discount to NAV",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "Veris owns relatively new apartments in some expensive markets around New York, with wealthy tenants and lower maintenance costs than many older buildings. Yet the stock trades around 35% below my estimate of what those properties are worth. The debt is certainly part of the explanation, but does it justify such a large discount?",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          "Why Veris's locations, younger buildings and wealthy tenants make its portfolio interesting.",
          "How I value the properties and where that 35% discount to NAV comes from.",
          "Whether management can close the gap through asset sales, debt reduction or a potential sale of the company.",
        ],
      },
      {
        ref: "thesis-closed-vre-acquired-at-1900",
        image: "images/vre/vresold.webp",
      },
    ],
  },
  "3828.HK": {
    // ✎ about: 50–80 words. What the company does and why it caught your eye.
    about: "", // ✎ not written yet: the overview shows the facts and the latest research until it is
    chapters: [
      {
        // 01 · Original thesis (2025-12-04)
        ref: "ming-fai-international-holding-limited",
        // ✎ title: a short headline with an opinion, like POOL ("Pools need chemicals and repairs whether or not anyone builds a new one.")
        title:
          "Cash fortress and anti-tariff shield trading at panic levels. New strategic value unlocks.",
        // ✎ lead: 25–40 words that tell the reader what the thesis argues
        lead: "Is this a genuine cash fortress at panic prices, or is there a governance discount the market is correctly pricing?",
        // ✎ inside: 3 short lines on what the reader finds in the full piece. Placeholder lines are never shown.
        inside: [
          // ✎ placeholder line removed: write a real one or leave it out
          // ✎ placeholder line removed: write a real one or leave it out
          // ✎ placeholder line removed: write a real one or leave it out
        ],
      },
    ],
  },
  "1882.HK": {
    // ✎ about: 50–80 words
    about:
      "Haitian International is the world's largest manufacturer of plastic injection molding machines, selling almost 57,000 machines in 2025. I like how the company has managed to earn over 20% on its industrial capital despite strong competition. Overseas sales have slowed, but I think delayed investments explain much of the decline. With around half its market cap in net cash and investments, I find the valuation particularly interesting at this point in the cycle.",

    chapters: [
      {
        // 01 · Original thesis
        ref: "haitian-international-holdings-1882hk",

        // ✎ title
        title:
          "20%+ Industrial ROIC and Half the Market Cap in Cash and Investments",

        // ✎ lead: 25–40 words
        lead: "Haitian is going through a weaker period for overseas sales while investing heavily in new factories. I think the market is asking very little of a business that has historically earned good returns on capital.",

        // ✎ inside: 3 short lines
        inside: [
          "How Haitian competes with other machinery manufacturers and why it manages to operate with lower costs.",
          "What I've found about its growing receivables and how much new business its overseas factories might bring in.",
          "What we're paying for the manufacturing business and how the Zhang family's capital allocation could affect shareholder returns.",
        ],
      },
    ],
  },
};

/* ═══ HOMEPAGE HERO PICTURE ═══
   No longer shown on the homepage (since the December 2026 redesign the hero shows the
   newest piece instead: see homeLead further down). Kept for reference only. */
const homeHero = {
  image: "images/home-hero.webp",
  video: null, // e.g. "video/home.mp4" (5–8 s loop, muted, < 3 MB)
};

/* ═══════════════════════════════════════════════════════════
   DISCOVER COLUBEAT (homepage, "Start here") — a hand-picked selection.
   Never changes on its own: not by date, views or positions. Edit this list to swap pieces.

   id           → the piece's Substack slug (the part after /p/ in its link). Title, link,
                  date and picture all come from the catalogue: nothing is copied here.
   role         → the small label above it: what the piece shows about Colubeat.
                  Only a label for this section, not a category of the site.
   subject      → OPTIONAL line under the title (a company the catalogue doesn't cover,
                  e.g. Kentucky Owl). Left out: the company's name from the catalogue.
   displayTitle → OPTIONAL homepage-only hook instead of the real title (this card only).
   image        → OPTIONAL picture for this card only, when the piece's own cover doesn't
                  work in a tall frame (a chart, a small file). Use an existing, approved one.
   focus        → OPTIONAL which part of the picture to keep in the tall frame, e.g. "30% 50%".
   ═══════════════════════════════════════════════════════════ */
const startHere = [
  {
    id: "united-states-lime-and-minerals-inc",
    role: "The investment thesis",
    displayTitle: "A Local Monopoly Priced Like a Commodity Stock",
  },
  {
    id: "how-fast-can-tic-really-grow",
    role: "Going deeper",
    // the piece's own cover is a chart: in a tall frame it would be cut, so this card
    // uses the photograph from my TIC FY2025 update
    image: "images/tic/TICfy25.webp",
    focus: "32% 50%",
  },
  {
    id: "inside-the-business-pool-the-journey",
    role: "Inside the Business",
    displayTitle: "The Journey of the Box",
    focus: "100% 50%", // square frame: keeps the POOL CORP sign, the box and the worker
  },
];

const SECTORS = [
  "All",
  "Healthcare",
  "Technology",
  "Industrials",
  "Consumer",
  "Financials",
  "REIT",
  "Materials",
  "Pharma",
  "RE Developer",
  "Consumer Staples",
];
const GEOS = ["All", "US", "Europe", "Asia", "Canada"];
const STATUSES = ["All", "active", "watching", "closed"];
const STATUS_LABELS = {
  All: "All",
  active: "Active",
  watching: "Watching",
  closed: "Closed",
};

/* ═══ SHARED HELPERS ═══ */
const fmt = (d) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC", // dates are typed as plain days: show the same day in every country
  });
};
const daysUntil = (d) => {
  const x = Math.ceil((new Date(d) - new Date()) / 864e5);
  return x < 0 ? "Past" : x === 0 ? "Today" : x + "d";
};
const latest = (t) => {
  let d = [t.datePublished];
  if (t.updates)
    t.updates.forEach((u) => {
      if (u.date) d.push(u.date);
    });
  return d.sort((a, b) => new Date(b) - new Date(a))[0];
};
const isNew = (t) =>
  (new Date() - new Date(t.datePublished)) / 864e5 <= NEW_DAYS;
const isRecentlyIntegrated = (t) =>
  t.earningsIntegrated &&
  t.dateIntegrated &&
  (new Date() - new Date(t.dateIntegrated)) / 864e5 <= NEW_DAYS;
const sColor = (s) =>
  s === "active"
    ? "var(--s-active)"
    : s === "updated"
      ? "var(--s-updated)"
      : s === "watching"
        ? "var(--s-watching)"
        : "var(--s-closed)";
const sLabel = (s) =>
  ({
    active: "ACTIVE",
    updated: "UPDATED",
    watching: "WATCHING",
    closed: "CLOSED",
  })[s];

/* An insight can belong to several companies: relatedTicker: "BZU, AMRZ".
   Split on commas so the piece shows up on every company page it names. */
const relatesTo = (item, ticker) =>
  String(item.relatedTicker || "")
    .split(",")
    .map((s) => s.trim())
    .includes(ticker);

/* ── EDITORIAL CATEGORIES (the filters on the Insights page) ──
     research → Research Insights: companies, sectors and economics tied to my research
     inside-the-business → Inside the Business: original series, by season and episode
     business-discovery → Business Discovery: standalone business stories
   An insight without `category` (or with legacy "company") counts as research.
   Legacy "business" is resolved by its tag; new records use the explicit categories. */
const INSIGHT_CATEGORIES = {
  research: "Research Insights",
  "inside-the-business": "Inside the Business",
  "business-discovery": "Business Discovery",
};
const insightCategory = (i) => {
  if (Object.hasOwn(INSIGHT_CATEGORIES, i.category)) return i.category;
  if (i.category === "business")
    return i.tag === "Inside the Business"
      ? "inside-the-business"
      : "business-discovery";
  return "research";
};
const insightLabel = (p) => {
  const label = p.tag || INSIGHT_CATEGORIES[p.category];
  return p.category === "inside-the-business" && p.episode
    ? `${label} · Episode ${p.episode}${p.episodeTotal ? "/" + p.episodeTotal : ""}`
    : label;
};
// every ticker an insight names, in the catalogue or not
const relatedTickers = (i) =>
  String(i.relatedTicker || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

/* ── ONE CATALOGUE OF PUBLICATIONS ──
   Every published piece in a single shape, built from the lists above, so the homepage hero,
   latest research, Insights, company pages and the archive can all read from one place later
   instead of each repeating the same data. The homepage reads from it (homeResearch below).
     id        → stable: the Substack slug (…/p/<slug>)
     kind      → "thesis", "update", "insight", "accounting", "notebook"
     date      → the article's own publication date (not a company's last activity)
     companies → tickers it relates to (may be empty)
     featured  → only when chosen by hand in data.js */
const publicationId = (url) =>
  (String(url || "").match(/\/p\/([^/?#]+)/) || [])[1] || String(url || "");
function allPublications() {
  const out = [];
  const add = (kind, x) =>
    out.push({
      id: publicationId(x.url),
      kind,
      title: x.title,
      description: x.description || "",
      date: x.date,
      category: x.category || null,
      companies: x.companies || [],
      sector: x.sector || null,
      image: x.webImage || x.image || null, // what the site shows: the clean picture when there is one
      socialImage: x.socialImage || x.image || null, // what link previews use: the full cover
      url: x.url,
      access: x.access || null,
      featured: !!x.featured,
      tag: x.tag || null,
      series: x.series || null,
      season: x.season ?? null,
      episode: x.episode ?? null,
      episodeTotal: x.episodeTotal ?? null,
      episodeTitle: x.episodeTitle || null,
      heroVariant: x.heroVariant || null,
      imageFit: x.imageFit || null,
      imageFocus: x.imageFocus || null,
      imageAlt: x.imageAlt || null,
      imageCredit: x.imageCredit || null,
      imageKind: x.imageKind || null,
      hidden: !!(x.draft || x.hidden),
    });
  publishedTheses.forEach((t) => {
    add("thesis", {
      title: t.title || t.company,
      description: t.summary,
      date: t.datePublished,
      companies: [t.ticker],
      image: t.image,
      webImage: t.webImage,
      socialImage: t.socialImage,
      imageFocus: t.imageFocus,
      imageCredit: t.imageCredit,
      imageKind: t.imageKind,
      url: t.url,
      access: t.access,
    });
    (t.updates || []).forEach((u) =>
      add("update", {
        title: u.label,
        description: u.excerpt,
        date: u.date,
        companies: [t.ticker],
        image: u.image,
        webImage: u.webImage,
        socialImage: u.socialImage,
        imageFit: u.imageFit,
        imageFocus: u.imageFocus,
        imageCredit: u.imageCredit,
        imageKind: u.imageKind,
        url: u.url,
        access: u.access,
        heroVariant: u.heroVariant,
      }),
    );
  });
  if (typeof insights !== "undefined")
    insights.forEach((i) =>
      add("insight", {
        ...i,
        description: i.excerpt,
        companies: relatedTickers(i),
        category: insightCategory(i),
      }),
    );
  if (typeof behindTheNumber !== "undefined")
    behindTheNumber.forEach((b) =>
      add("accounting", { ...b, description: b.excerpt }),
    );
  if (typeof notebook !== "undefined")
    notebook.forEach((n) => add("notebook", { ...n, description: n.subtitle }));
  return out
    .filter((p) => p.url && p.date)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

/* ═══ HOMEPAGE: LEAD PIECE + LATEST RESEARCH ═══
   Both read from allPublications() above: nothing is typed twice.
   By default the hero shows the newest published piece, labelled "Latest publication",
   and Latest Research shows the three newest, including that one.

   pin   → to lead with an older piece instead, write its Substack slug here, e.g.
           "how-fast-can-tic-really-grow" (the part after /p/ in its link).
           The hero then says "Featured research", never "Latest publication".
           Leave it "" to go back to the newest piece.
   kinds → which kinds of publication can appear on the homepage.

   Optional fields on any piece (insights, notebook, accounting…):
     imageFit: "contain" → the cover is a chart, table or has text: shown whole, never cropped
     imageAlt: "…"       → describe the cover when it carries information (a chart, a map)
     heroVariant: "cinematic" → when this piece leads the homepage and its cover is a photograph:
                           the picture becomes part of the hero and fades into the page.
                           ("editorial" is the earlier photographic version, kept for comparison.)
                           Leave it out for charts, maps and covers with text: they are shown whole,
                           as a mounted plate, never cropped
     draft: true         → kept out of the homepage until you remove it */
const homeLead = {
  pin: "",
  kinds: ["thesis", "update", "insight", "accounting", "notebook"],
};
// published, public and complete: has a title, a real link, a date that isn't in the future,
// and isn't marked draft/hidden or private. The homepage and the Insights page both use it.
function isPublishable(p) {
  return (
    !p.hidden &&
    !!p.title &&
    /^https?:\/\//.test(p.url || "") &&
    !!p.date &&
    new Date(p.date) <= new Date() &&
    p.access !== "private"
  );
}
function homePublications() {
  const now = new Date();
  const cfg = typeof homeLead !== "undefined" ? homeLead : {};
  const kinds = cfg.kinds || [
    "thesis",
    "update",
    "insight",
    "accounting",
    "notebook",
  ];
  return allPublications().filter(
    (p) => kinds.includes(p.kind) && isPublishable(p),
  );
}
function homeResearch(n = 3) {
  const list = homePublications();
  const pin = (typeof homeLead !== "undefined" && homeLead.pin) || "";
  const pinned = pin ? list.find((p) => p.id === pin) : null;
  const lead = pinned || list[0] || null;
  return {
    lead,
    // only the true newest piece may be called "latest"
    isLatest: !!lead && lead.id === (list[0] && list[0].id),
    // the newest pieces, always: the newest one also appears here when it leads the hero
    rest: list.slice(0, n),
  };
}

/* ═══ IMAGES: one system for every picture on the site ═══
   Four kinds of picture, all OPTIONAL fields on a company or a piece. With only
   `image`, everything works as before: nothing has to be filled in twice.

     image        → the existing picture (always enough on its own)
     webImage     → a clean version for the site: no title, no signature written on it.
                    When present the site shows it instead of `image`.
     socialImage  → the full cover with its title, for link previews (X, LinkedIn…).
                    When absent, link previews use `image`.
     imageFit: "contain" → a research graphic (chart, map, table): shown whole, never
                    cropped, zoomed or darkened
     imageFocus   → which part of a photo to keep when it has to be cropped:
                    "left", "right", "top", "bottom" or "30% 50%" (x y)
     imageAlt     → describe the picture when it carries information
     imageCredit  → who made it / required credit, e.g. "Photo: Company press kit"
     imageKind    → "photo" | "illustration" | "reconstruction" (AI or artist's impression)
                    | "graphic". Illustrations and reconstructions are labelled as such
                    where they appear large, so they are never mistaken for real photos.

   Originals are never overwritten: a clean version is a new file next to the old one. */
const IMAGE_KIND_LABEL = {
  illustration: "Illustration",
  reconstruction: "Reconstruction, not a photograph",
};
function imageOf(x, use = "web") {
  if (!x) return null;
  const src =
    use === "social" ? x.socialImage || x.image : x.webImage || x.image;
  if (!src) return null;
  const f = x.imageFocus;
  const focus = !f
    ? ""
    : {
        left: "left center",
        right: "right center",
        top: "center top",
        bottom: "center bottom",
      }[f] || f;
  const graphic = x.imageFit === "contain" || x.imageKind === "graphic";
  const note = [IMAGE_KIND_LABEL[x.imageKind], x.imageCredit]
    .filter(Boolean)
    .join(" · ");
  return {
    src,
    fit: graphic ? "contain" : "cover",
    graphic,
    focus,
    alt: x.imageAlt || "",
    note,
  };
}
// the company's own picture (Companies, Companies I follow, the company page hero)
const companyImage = (t) => (imageOf(t) || {}).src || null;

/* ═══ COMPANY RESEARCH (Companies page, homepage) ═══
   Everything published about one company, newest first, each piece once:
   the original thesis, its updates, and every insight that names the ticker.
   The card's "latest research", its date and its count all come from here, so a new
   update or insight in data.js shows up on its own. */
const RESEARCH_KIND = {
  thesis: "Original thesis",
  update: "Update",
  insight: "Insight",
};
let _pubCache = null;
function companyResearch(t) {
  if (!_pubCache)
    _pubCache = allPublications().filter(
      (p) =>
        ["thesis", "update", "insight"].includes(p.kind) && isPublishable(p),
    );
  const seen = new Set();
  return _pubCache.filter(
    (p) => p.companies.includes(t.ticker) && !seen.has(p.id) && seen.add(p.id),
  );
}
// the companies with the most recent published research (homepage)
function recentlyResearched(n = 3) {
  const latestDate = (t) =>
    (companyResearch(t)[0] || { date: t.datePublished }).date;
  return [...publishedTheses]
    .sort((a, b) => new Date(latestDate(b)) - new Date(latestDate(a)))
    .slice(0, n);
}

/* ═══ INSIGHTS PAGE: FEATURED + ARCHIVE ═══
   Reads the same catalogue (insights → allPublications). Chosen independently of the homepage:
     • the lead piece is the newest insight, labelled with its own tag and date;
     • to lead with an older one, add  featured: true  to it in `insights` (one at a time):
       it is then labelled "Featured research", never presented as the latest;
     • the next two by date sit beside it; everything else goes to Explore Insights. */
function insightPublications() {
  return allPublications().filter(
    (p) => p.kind === "insight" && isPublishable(p),
  );
}
function insightsFeatured(nSecondary = 2) {
  const list = insightPublications();
  const lead = list.find((p) => p.featured) || list[0] || null;
  const secondary = list.filter((p) => p !== lead).slice(0, nSecondary);
  const shown = new Set([lead, ...secondary]);
  return {
    lead,
    isLatest: !!lead && lead === list[0],
    secondary,
    rest: list.filter((p) => !shown.has(p)),
    all: list,
  };
}

/* ── RESEARCH DEPTH ──
   One source of truth for both the homepage card ("Updated ...") and the
   research page ("Last activity"). Counts thesis + earnings updates +
   related insights, ignoring anything dated in the future. */
const researchItems = (t) => {
  const now = new Date();
  const out = [{ date: t.datePublished }];
  if (t.updates) t.updates.forEach((u) => u.date && out.push({ date: u.date }));
  if (typeof insights !== "undefined")
    insights
      .filter((i) => relatesTo(i, t.ticker))
      .forEach((i) => i.date && out.push({ date: i.date }));
  return out.filter((x) => new Date(x.date) <= now);
};
const publicationCount = (t) => researchItems(t).length;
const lastActivity = (t) =>
  researchItems(t).sort((a, b) => new Date(b.date) - new Date(a.date))[0]
    ?.date || t.datePublished;

/* ── POSITION HELPERS ── */
const posVisible = (t) => !!(t.position && t.position.visible);
const posLabel = (s) =>
  ({
    holding: "HOLDING",
    watching: "WATCHING",
    sold: "SOLD",
    no_position: "NO POSITION",
  })[s];
const posColor = (s) =>
  s === "holding"
    ? "var(--green)"
    : s === "watching"
      ? "var(--s-watching)"
      : "var(--text-fnt)";
const posMark = (s) =>
  s === "holding"
    ? "\u25C6"
    : s === "watching"
      ? "\u25C7"
      : s === "sold"
        ? "\u25CB"
        : "";

/* Result of a closed position, in % vs average price (derived, never stored). */
const soldResult = (p) =>
  p && p.status === "sold"
    ? positionPerformance(p.averagePrice, p.soldPrice)
    : null;

/* Short badge text for the homepage cover: "◆ HOLDING", "○ SOLD · +26.4%" */
const posBadge = (p) => {
  const r = soldResult(p);
  return `${posMark(p.status)} ${posLabel(p.status)}${r !== null ? " \u00B7 " + formatSignedPercent(r) : ""}`;
};
const money = (value, currency) => {
  if (value === undefined || value === null || value === "") return null;
  const n = Number(value);
  if (!isFinite(n)) return null;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
      minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(n);
  } catch (e) {
    return (currency ? currency + " " : "") + n;
  }
};

/* CTA copy for the homepage card: "View 6 publications →" */
const publicationCta = (count) =>
  `View ${count} publication${count === 1 ? "" : "s"}`;

/* Performance vs average price. Returns null unless both prices are usable,
   so the UI can simply skip the block instead of printing NaN/Infinity. */
const positionPerformance = (averagePrice, referencePrice) => {
  if (
    typeof averagePrice !== "number" ||
    typeof referencePrice !== "number" ||
    !isFinite(averagePrice) ||
    !isFinite(referencePrice) ||
    averagePrice <= 0 ||
    referencePrice <= 0
  )
    return null;
  return (referencePrice / averagePrice - 1) * 100;
};

/* Presentation is kept separate from the calculation above. */
const formatSignedPercent = (value) => {
  if (value > 0) return `+${value.toFixed(1)}%`;
  if (value < 0) return `\u2212${Math.abs(value).toFixed(1)}%`;
  return "0.0%";
};

/* Public position data must always carry a date. Warn loudly in dev. */
publishedTheses.forEach((t) => {
  if (t.position && t.position.visible && !t.position.updatedAt)
    console.warn(
      `[colubeat] ${t.ticker}: public position information requires an updatedAt date`,
    );
});

/* ═══════════════════════════════════════════════════════════
   SITE HELPERS — clean URLs and optimised images
   ───────────────────────────────────────────────────────────
   companyUrl(t)  → /companies/buzzi-style link for a company.
                    On the live site: /companies/bzu
                    In VS Code (Live Server): /companies/bzu.html
                    The pages are generated by scripts/build.mjs.
   imgAttrs(src, sizes, maxWidth)
                  → on the live site, asks Vercel for a resized copy
                    of each image (480–2400 px wide, WebP/AVIF), so
                    a phone never downloads the 2400 px original.
                    Locally it just returns the original file.
   If an optimised copy ever fails, the page falls back to the
   original image automatically.
   ═══════════════════════════════════════════════════════════ */
const SITE_URL = "https://www.colubeat.com";
const ON_VERCEL =
  typeof location !== "undefined" &&
  /(^|\.)colubeat\.com$|\.vercel\.app$/.test(location.hostname);
const slugOf = (ticker) =>
  String(ticker)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
// Live site: /companies/bzu. Local preview (Live Server): company.html?ticker=BZU, works without running the build.
const companyUrl = (t) => {
  const tk = t && t.ticker ? t.ticker : t;
  return ON_VERCEL
    ? `/companies/${slugOf(tk)}`
    : `company.html?ticker=${encodeURIComponent(tk)}`;
};
const IMG_WIDTHS = [480, 800, 1200, 1600, 2400];
const canOptimise = (src) =>
  ON_VERCEL &&
  src &&
  !/^(https?:|data:)/.test(src) &&
  !/\.(svg|gif)$/i.test(src);
const imgUrl = (src, w) =>
  canOptimise(src)
    ? `/_vercel/image?url=${encodeURIComponent("/" + String(src).replace(/^\//, ""))}&w=${w}&q=75`
    : src;
const imgAttrs = (src, sizes = "100vw", maxWidth = 2400) => {
  if (!src) return "";
  if (!canOptimise(src)) return `src="${src}"`;
  const ws = IMG_WIDTHS.filter((w) => w <= maxWidth);
  const mid = ws[Math.min(2, ws.length - 1)];
  return `src="${imgUrl(src, mid)}" srcset="${ws.map((w) => `${imgUrl(src, w)} ${w}w`).join(", ")}" sizes="${sizes}" data-orig="${src}"`;
};
// optimised copy failed → use the original; original failed too → hide if marked data-rm
if (typeof document !== "undefined")
  document.addEventListener(
    "error",
    (e) => {
      const i = e.target;
      if (!i || i.tagName !== "IMG") return;
      if (i.dataset.orig && !i.dataset.fell) {
        i.dataset.fell = "1";
        i.removeAttribute("srcset");
        i.src = i.dataset.orig;
      } else if (i.hasAttribute("data-rm")) i.remove();
    },
    true,
  );

/* ── SEO text for each company page (used by the page AND by the build) ──
   title: ~60 characters, description: ~155. Override per company with
   companyPages.TICKER.seo = { title: "...", description: "..." } */
const clip = (s, n) => {
  s = String(s || "")
    .replace(/\s+/g, " ")
    .trim();
  return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…";
};
const companyMeta = (t) => {
  const page =
    (typeof companyPages !== "undefined" && companyPages[t.ticker]) || {};
  const seo = page.seo || {};
  const n = publicationCount(t);
  const hookText = (page.hero && page.hero.title) || page.hook || t.summary;
  return {
    title:
      seo.title ||
      [
        `${t.company} (${t.ticker}): thesis and updates | Colubeat`,
        `${t.company} (${t.ticker}) research | Colubeat`,
        `${t.company} (${t.ticker}) | Colubeat`,
      ].find((x) => x.length <= 60) ||
      clip(`${t.company} (${t.ticker})`, 60),
    description:
      seo.description ||
      clip(
        `${hookText} ${n} publication${n === 1 ? "" : "s"} since ${fmt(t.datePublished)}, in order.`,
        158,
      ),
    // link previews: the full cover with its title when there is one, else the picture
    image: t.socialImage || (page.hero && page.hero.image) || t.image,
    path: `/companies/${slugOf(t.ticker)}`,
  };
};
