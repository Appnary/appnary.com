// Competitor facts come from each Shopify App Store listing (or the vendor's own site where noted), checked on CHECKED. Re-check before editing.
export const VS_CHECKED = "26 Nov 2026";

export type VsRow = { label: string; vigil: string; other: string };

export type VsPage = {
  slug: string;
  name: string;
  listing: string;
  /** Link text for `listing` when it is not a Shopify App Store listing. */
  sourceLabel?: string;
  /** Date this page's competitor facts were checked, when it differs from VS_CHECKED. */
  checked?: string;
  title: string;
  description: string;
  intro: string;
  otherSummary: string;
  rows: VsRow[];
  pickOther: string;
  pickVigil: string;
};

const VIGIL_ROWS: Pick<VsRow, "label" | "vigil">[] = [
  { label: "Status", vigil: "In development. Waitlist open, no install link until Shopify approves the listing." },
  { label: "Lists external scripts and names the theme file or app behind each", vigil: "Yes" },
  { label: "Flags leaked keys and tokens, naming the file", vigil: "Yes" },
  { label: "Turns a flagged script off on the storefront, and undoes it", vigil: "Yes, the merchant approves each change" },
  { label: "Runs from an AI agent over MCP", vigil: "Yes" },
  { label: "Malware and card-skimmer detection", vigil: "Not the focus of version 1" },
  { label: "Price", vigil: "Not published yet" },
];

const row = (i: number, other: string): VsRow => ({ ...VIGIL_ROWS[i], other });

export const VS_PAGES: VsPage[] = [
  {
    slug: "shieldscan",
    name: "ShieldScan",
    listing: "https://apps.shopify.com/shieldscan",
    title: "Vigil vs ShieldScan for Shopify security | Appnary",
    description:
      "Vigil and ShieldScan both look at the scripts on a Shopify storefront. A fact-checked comparison of what each covers, plus where each one is the better pick.",
    intro:
      "ShieldScan is a broad security audit with a score. Vigil is narrower: it shows which theme file or app added each external script and lets you switch a bad one off.",
    otherSummary:
      "Per its Shopify listing, ShieldScan scans six areas: theme malware and card skimmers, app permissions, third-party scripts, and HTTP security headers. It gives a score out of 100 with fixes. Plans: Free, Pro $19/month, Business $49/month. The listing shows 0 reviews.",
    rows: [
      row(0, "Live on the Shopify App Store"),
      row(1, "Inspects third-party scripts. The listing does not say it names the theme file or app behind each one"),
      row(2, "Not listed"),
      row(3, "Not listed. Reports issues with fixes"),
      row(4, "Not listed"),
      row(5, "Yes, a core feature"),
      row(6, "Free, Pro $19/month, Business $49/month"),
    ],
    pickOther:
      "You want one broad audit with a security score, app-permission review and header checks, and you want to install it today.",
    pickVigil:
      "Your main question is which app or theme file added a script, and you want to disable it, or ask an AI agent to run the scan.",
  },
  {
    slug: "store-auditor",
    name: "Store Auditor",
    listing: "https://apps.shopify.com/store-auditor",
    title: "Vigil vs Store Auditor for Shopify scripts | Appnary",
    description:
      "Store Auditor ranks apps by the revenue their scripts cost you. Vigil names the file or app behind each script and flags leaked keys. How they differ.",
    intro:
      "Store Auditor is about speed and lost revenue. Vigil is about visibility and security. Both can tell you which app a script belongs to, for different reasons.",
    otherSummary:
      "Per its Shopify listing, Store Auditor runs Google Lighthouse on your storefront, classifies which third-party app is behind each blocking script, and estimates the revenue lost to that slowdown. The scan is read-only. Plans: Free (1 scan a month), Pro $29/month, Plus $99/month, with a 14-day trial. The listing shows 0 reviews.",
    rows: [
      row(0, "Live on the Shopify App Store"),
      row(1, "Attributes blocking scripts to the app behind them, framed as speed cost"),
      row(2, "Not listed"),
      row(3, "No. The scan is read-only and ranks fixes"),
      row(4, "Not listed"),
      row(5, "Not a security tool. It focuses on page speed"),
      row(6, "Free, Pro $29/month, Plus $99/month"),
    ],
    pickOther:
      "Your problem is a slow store and you want apps ranked by estimated revenue impact.",
    pickVigil:
      "Your problem is trust: unknown scripts, leaked keys, or a script you want to switch off rather than only read about.",
  },
  {
    slug: "sketchaudit",
    name: "SketchAudit",
    listing: "https://apps.shopify.com/sketchaudit",
    title: "Vigil vs SketchAudit for Shopify theme security | Appnary",
    description:
      "SketchAudit scans your theme nightly for malware and skimmers. Vigil lists every external script and the app behind it. A fact-checked comparison.",
    intro:
      "SketchAudit watches the theme for malicious code. Vigil shows what is loading on the storefront and who added it. They answer different questions, and some stores will want both.",
    otherSummary:
      "Per its Shopify listing, SketchAudit scans the theme nightly and on demand for malware, hidden checkout overlays and card skimming, compares against a baseline, names the affected file and gives fix steps. Plans: Basic $7.99/month, Pro $21.99/month (more manual scans and SMS alerts), with a 7-day trial. The listing shows 0 reviews.",
    rows: [
      row(0, "Live on the Shopify App Store"),
      row(1, "Names the affected file when it finds something suspicious. The listing does not describe a full script inventory"),
      row(2, "Not listed"),
      row(3, "Not listed. Alerts by email, and by SMS on Pro"),
      row(4, "Not listed"),
      row(5, "Yes, a core feature, with nightly scans"),
      row(6, "Basic $7.99/month, Pro $21.99/month"),
    ],
    pickOther:
      "You want automatic nightly monitoring of the theme for malware and skimmers, with email or SMS alerts.",
    pickVigil:
      "You want a map of every external script and its source, key-leak checks, the option to switch a script off, or an agent-driven scan.",
  },
  {
    slug: "cside",
    name: "c/side",
    listing: "https://cside.com/pricing",
    sourceLabel: "website and pricing page",
    checked: "7 Dec 2026",
    title: "Vigil vs c/side for Shopify script monitoring | Appnary",
    description:
      "c/side monitors every script in real visitor sessions on any site. Vigil is built for Shopify: it names the theme file or app behind each script and flags leaked keys. How they differ.",
    intro:
      "c/side is client-side security for any website, aimed at payment-page compliance and script attacks. Vigil is a Shopify app that maps each external script to the theme file or app that added it. Both look past the theme code to what runs in the browser.",
    otherSummary:
      "Per its website, c/side installs as one script tag in the page head and watches what scripts do as they run in real visitor sessions. It says it automates PCI DSS 4.0.1 requirements 6.4.3 (script inventory) and 11.6.1 (change monitoring), and detects Magecart-style skimming, formjacking and data exfiltration. Its pricing page lists script blocking. It is not specific to Shopify, and we found no Shopify App Store listing. Script security plans: Free (up to 2,000 pageviews a month), Business $99/month (up to 100,000 payment page views, 14-day trial), Enterprise custom.",
    rows: [
      row(0, "Live. Installs as a script tag on any site, not through the Shopify App Store"),
      row(1, "Inventories scripts as they run in visitor sessions. The site does not say it names the Shopify app or theme file behind each one"),
      row(2, "Not listed"),
      row(3, "Lists script blocking on its pricing page"),
      row(4, "Not listed"),
      row(5, "Yes. Skimming, formjacking and data exfiltration are core features"),
      row(6, "Free up to 2,000 pageviews a month, Business $99/month, Enterprise custom"),
    ],
    pickOther:
      "You need PCI DSS 6.4.3 and 11.6.1 coverage for payment pages, runtime monitoring of every script in real sessions, or you run sites beyond Shopify.",
    pickVigil:
      "You run Shopify stores and want to know which app or theme file added each script, check the theme for leaked keys, or switch a script off from inside Shopify.",
  },
  {
    slug: "crawlraven",
    name: "CrawlRaven",
    listing: "https://crawlraven.com/tools/shopify-app-script-checker",
    sourceLabel: "Shopify App Script Checker page",
    checked: "8 Dec 2026",
    title: "Vigil vs CrawlRaven Shopify App Script Checker | Appnary",
    description:
      "CrawlRaven's free checker groups the script tags in one page's HTML by origin. Vigil names the theme file or app behind each script, reads the rendered page and flags leaked keys. How they differ.",
    intro:
      "CrawlRaven's Shopify App Script Checker is a free way to see what a page's HTML loads. Vigil is a Shopify app that maps every external script to the theme file or app that added it, and adds key-leak checks. The checker is live today. Vigil is not yet.",
    otherSummary:
      "Per its page, the Shopify App Script Checker is a free tool that needs no account. You paste a product or collection URL and it reads that page's HTML, sorts each script tag into theme, Shopify platform, app and third-party, flags async, defer and blocking scripts, sizes up to 30 files, and lists the legacy ScriptTag URLs. It names app embed blocks and theme app extensions. It does not run JavaScript, so scripts another script injects at runtime are not counted, and it reads one URL per run. The page shows a daily limit on checks. CrawlRaven itself is a paid Search Console and GA4 platform. Plans: 7-day free trial, then from $29/month for one site, per its pricing page.",
    rows: [
      row(0, "Live. The checker is free and needs no account"),
      row(1, "Groups script tags in one page's HTML by origin and names app embeds. It does not run JavaScript, so runtime-injected scripts are not counted"),
      row(2, "Not listed"),
      row(3, "No. It reports and explains how to remove each group"),
      row(4, "Not listed for the checker. Its paid platform lists MCP access for its SEO tools"),
      row(5, "Not a security tool. It counts and sizes scripts"),
      row(6, "Checker: free, with a daily limit. Platform: from $29/month after a 7-day trial"),
    ],
    pickOther:
      "You want a free, instant read of what one page's HTML loads, with sizes and loading flags, and you want it today without signing up.",
    pickVigil:
      "You need scripts that only appear in the rendered page, a file or app name for each one, a leaked-key check, or a way to switch a script off or run the scan from an AI agent. Vigil is in development, so use the checker until it is live.",
  },
  {
    slug: "siteguarding",
    name: "SiteGuarding Store Scanner",
    listing: "https://www.siteguarding.com/en/store-scanner",
    sourceLabel: "Store Scanner page",
    checked: "8 Dec 2026",
    title: "Vigil vs SiteGuarding Store Scanner for Shopify | Appnary",
    description:
      "SiteGuarding Store Scanner is a read-only Shopify scanner for scripts, skimmers, leftovers and leaked keys. Vigil adds switching a script off and an AI agent interface. A fact-checked comparison.",
    intro:
      "SiteGuarding Store Scanner is the closest live app to what Vigil aims to do: it reads the storefront and the theme and reports what it finds. Vigil differs in that it can switch a flagged script off, with your approval, and runs from an AI agent. SiteGuarding is on the App Store today. Vigil is not yet.",
    otherSummary:
      "Per its page, SiteGuarding Store Scanner opens your pages in a real browser and reads your theme files through the Shopify API. It lists every external domain with the provider and app behind its scripts, flags injected scripts, card skimmers, fake payment forms and checkout redirects, tracks theme file changes, finds leftovers of removed apps and secrets left in code, and checks outdated JavaScript libraries and your domain's email records. It is read-only: it does not change or repair the theme, and it asks for one permission, read access to theme files. It cannot look inside Shopify's checkout pages, and the page says a scan reports what its browser saw on the pages it checked. Plans, billed through Shopify: Free, Starter $19/month, Pro $49/month, Business $99/month, with a 14-day trial on paid plans.",
    rows: [
      row(0, "Live on the Shopify App Store. Page last updated 25 Nov 2026"),
      row(1, "Yes. Lists every external domain and the app behind its scripts, from a real browser scan"),
      row(2, "Yes. Secrets left in theme files or pages"),
      row(3, "No. It is read-only and tells you what to fix and where"),
      row(4, "Not listed. Alerts by email, Slack and Shopify Flow"),
      row(5, "Yes. Injected scripts, skimmers, fake payment forms and checkout redirects"),
      row(6, "Free, Starter $19/month, Pro $49/month, Business $99/month"),
    ],
    pickOther:
      "You want a live, read-only scanner now, with skimmer and checkout-redirect checks, theme change history, alerts to Slack or Shopify Flow, and a free plan.",
    pickVigil:
      "You want to switch a flagged script off from inside Shopify and undo it, or run the scan from an AI agent over MCP. Vigil is in development, so use SiteGuarding until it is live.",
  },
  {
    slug: "ghostcode",
    name: "GhostCode",
    listing: "https://apps.shopify.com/ghost-code",
    checked: "8 Dec 2026",
    title: "Vigil vs GhostCode for Shopify leftover app code | Appnary",
    description:
      "GhostCode traces leftover code from uninstalled apps to the app, file and line and cleans it in a theme copy. Vigil maps every external script and flags leaked keys. A fact-checked comparison.",
    intro:
      "GhostCode is built around leftover code from uninstalled apps and the March 2027 end of script tags. Vigil is broader on what is running now: every external script, the theme file or app behind it, and leaked keys. GhostCode is on the App Store today. Vigil is not yet.",
    otherSummary:
      "Per its Shopify listing, GhostCode (developer Alpenglow Software LLC, launched 30 April 2026) reads your live storefront and theme to show leftover code from uninstalled apps, traced to the app, file and line, what each app costs in page speed, and which apps may stop working when Shopify ends script tags on 1 March 2027. It flags known malicious scripts, can remove leftover code in a copy of your theme that you preview and publish yourself, and rescans on a schedule with email alerts. Plans: Free (2 manual scans a month, up to 5 findings in full), Standard $9/month, Professional $29/month or $250/year, with a 7-day trial on paid plans. The listing shows 0 reviews.",
    rows: [
      row(0, "Live on the Shopify App Store"),
      row(1, "Traces leftover code from uninstalled apps to the app, file and line. The listing does not describe a full inventory of external scripts"),
      row(2, "Not listed"),
      row(3, "Removes leftover code in a copy of the theme that you preview and publish. Does not switch scripts off on the live storefront"),
      row(4, "Not listed. The listing mentions asking Sidekick about scan results"),
      row(5, "Flags known malicious scripts. Not described as a full malware or skimmer scan"),
      row(6, "Free, Standard $9/month, Professional $29/month"),
    ],
    pickOther:
      "Your main job is cleaning up leftover code from uninstalled apps, you want page-speed cost per app and a check for script tags ending in March 2027, and you want to install it today.",
    pickVigil:
      "You want every external script on the storefront mapped to its file or app, leaked keys flagged, or a script switched off with an undo, or you want to run the scan from an AI agent. Vigil is in development, so use GhostCode until it is live.",
  },
  {
    slug: "themesweep",
    name: "ThemeSweep",
    listing: "https://www.themesweep.com/",
    sourceLabel: "ThemeSweep's site",
    checked: "10 Dec 2026",
    title: "Vigil vs ThemeSweep for Shopify leftover app code | Appnary",
    description:
      "ThemeSweep finds code left in your theme by uninstalled apps and cleans it on a duplicate theme with a 30-day rollback. Vigil maps every external script and flags leaked keys. A fact-checked comparison.",
    intro:
      "ThemeSweep is built for one job: code that uninstalled apps left in your theme files. Vigil is broader on what is running now: every external script, the theme file or app behind it, and leaked keys. ThemeSweep is on the App Store today. Vigil is not yet.",
    otherSummary:
      "Per its own site, ThemeSweep (published by JMS Dev Lab) scans supported Liquid, CSS, JavaScript and JSON theme files for code left behind by uninstalled apps, using known app-code signatures that show the likely source app and a confidence level. It checks for orphan files, unused snippets and sections, and leftover render tags. Cleanup of the findings you approve runs on a duplicate theme with a preview, with a quarantine mode that comments code out instead of deleting it, and a backup you can roll back for 30 days. Plans: Free (unlimited diagnostic scans for one store and one cleanup of a single reviewed finding), Starter $9.99/month, Pro $19.99/month, Agency $39.99/month.",
    rows: [
      row(0, "Live on the Shopify App Store"),
      row(1, "Scans theme files for known leftover app-code patterns and names the likely source app. The site does not describe a full inventory of external scripts on the live storefront"),
      row(2, "Not listed"),
      row(3, "Cleans selected findings on a duplicate theme with preview, quarantine mode and 30-day rollback. Does not switch scripts off on the live storefront"),
      row(4, "Not listed"),
      row(5, "Not listed"),
      row(6, "Free, Starter $9.99/month, Pro $19.99/month, Agency $39.99/month"),
    ],
    pickOther:
      "Your main job is cleaning up code that uninstalled apps left in the theme, with a duplicate theme, preview and rollback, and you want to install it today.",
    pickVigil:
      "You want every external script on the storefront mapped to its file or app, leaked keys flagged, or a script switched off with an undo, or you want to run the scan from an AI agent. Vigil is in development, so use ThemeSweep until it is live.",
  },
  {
    slug: "observepoint",
    name: "ObservePoint",
    listing: "https://help.observepoint.com/en/",
    sourceLabel: "ObservePoint's help center",
    checked: "10 Dec 2026",
    title: "Vigil vs ObservePoint for Shopify script and tag audits | Appnary",
    description:
      "ObservePoint audits the tags and scripts on a website across many pages. Vigil maps every external script on a Shopify storefront to its theme file or app and flags leaked keys. A fact-checked comparison.",
    intro:
      "ObservePoint is a general web governance platform: it scans sites for tags, tracks tag health and checks rules. Vigil is built only for Shopify stores: every external script, the theme file or app behind it, and leaked keys. ObservePoint is available today. Vigil is not yet.",
    otherSummary:
      "Per its help center, ObservePoint is a platform to monitor and govern the tags and data on a website. Audits are its web scanning engine, with URL sources, schedules and rules, and reports on tag inventory (including rogue tags), tag health and page load. Journeys simulate users on paths such as forms and checkouts. Tag and Variable Rules and Alerts notify you by email when results do not meet expectations, and there is a REST API, a free ObservePoint Debugger Chrome extension, and an MCP server for asking an AI assistant about your Audits and account data. Onboarding comes in Standard and Premium packages. We could not check pricing: its main site blocks automated requests, and the help center does not list prices.",
    rows: [
      row(0, "Available. The help center documents Standard and Premium onboarding packages"),
      row(1, "Audits report the tags found across the pages scanned, including rogue tags. The help center sections we read do not describe naming the Shopify theme file or app behind each script"),
      row(2, "Not listed"),
      row(3, "Alerts and Rules notify you when results fail. Does not switch scripts off on the live storefront"),
      row(4, "Yes. It has an MCP server for asking about your Audits and account data"),
      row(5, "Not listed"),
      row(6, "Not listed in the help center"),
    ],
    pickOther:
      "You audit tags and variables across many pages or sites on an ongoing schedule, with rules, alerts, journeys for checkouts and an API, and you are not limited to Shopify.",
    pickVigil:
      "You run a Shopify store and want every external script mapped to its theme file or app, leaked keys flagged, or a script switched off with an undo, from an AI agent. Vigil is in development, so use ObservePoint until it is live.",
  },
  {
    slug: "ghostsweep",
    name: "GhostSweep",
    listing: "https://apps.shopify.com/ghost-sweep",
    checked: "17 Dec 2026",
    title: "Vigil vs GhostSweep for Shopify leftover app code | Appnary",
    description:
      "GhostSweep scans a Shopify theme for code left by uninstalled apps and pinpoints the line. Vigil maps every external script on the storefront and flags leaked keys. A fact-checked comparison.",
    intro:
      "GhostSweep is built for one job: code that uninstalled apps left in your theme. Vigil is broader on what is running now: every external script, the theme file or app behind it, and leaked keys. GhostSweep is on the App Store today. Vigil is not yet.",
    otherSummary:
      "Per its Shopify listing, GhostSweep (developer Timi Studio, launched 9 June 2026) scans your theme for code left behind by uninstalled apps, using three detection methods: dead link detection, orphan resource scanning and orphan file matching. Findings get a three-level risk rating (Safe, Caution, Danger) and line-level pinpointing with the matching code shown. It exports reports as PDF or JSON, compares two scans, and can find and delete unused metafield definitions. One plan: Standard $20/month. The listing shows 0 reviews.",
    rows: [
      row(0, "Live on the Shopify App Store"),
      row(1, "Finds leftover snippets, sections and assets from uninstalled apps in the theme, to the line. The listing does not describe a full inventory of external scripts"),
      row(2, "Not listed"),
      row(3, "Not listed for scripts. It can delete unused metafield definitions"),
      row(4, "Not listed"),
      row(5, "Not listed"),
      row(6, "Standard $20/month"),
    ],
    pickOther:
      "Your main job is finding code that uninstalled apps left in the theme, with risk ratings, line-level matches, scan comparison and PDF or JSON reports, and you want to install it today.",
    pickVigil:
      "You want every external script on the storefront mapped to its file or app, leaked keys flagged, or a script switched off with an undo, or you want to run the scan from an AI agent. Vigil is in development, so use GhostSweep until it is live.",
  },
  {
    slug: "store-health",
    name: "Store Health: Audit & Scan",
    listing: "https://apps.shopify.com/store-scanner-health-check",
    checked: "17 Dec 2026",
    title: "Vigil vs Store Health: Audit & Scan for Shopify | Appnary",
    description:
      "Store Health audits ten areas of a Shopify store, from theme code and speed to SEO and metafields. Vigil focuses on external scripts and leaked keys. A fact-checked comparison.",
    intro:
      "Store Health: Audit & Scan is a wide health check with a score: ten areas in one scan, scripts being one of them. Vigil goes deeper on one area: every external script, the theme file or app behind it, and leaked keys. Store Health is on the App Store today. Vigil is not yet.",
    otherSummary:
      "Per its Shopify listing, Store Health: Audit & Scan (developer Ionia Studio, launched 11 February 2026) audits ten areas in one scan: theme code, page speed, scripts (including leftover code from uninstalled apps), products, broken links, SEO and AI visibility, accessibility, discounts, files and metafields. Issues are ranked by priority and code issues show the exact file and line. Page speed is measured with Google PageSpeed, with the apps that slow it down. It checks weekly that Google can still show your price and stars, and you can schedule scans, compare runs and export PDF. Plans: Free (4 preview scans), $19.99/month, $199.99/year. The listing shows a 5.0 rating from 8 reviews.",
    rows: [
      row(0, "Live on the Shopify App Store"),
      row(1, "Finds slow scripts and leftover code from uninstalled apps with exact file references. The listing does not describe a full inventory of external scripts"),
      row(2, "Not listed"),
      row(3, "Not listed. It reports issues ranked by priority"),
      row(4, "Not listed"),
      row(5, "Not listed"),
      row(6, "Free (4 preview scans), $19.99/month, $199.99/year"),
    ],
    pickOther:
      "You want one broad store health check with a score, covering theme code, speed, SEO, accessibility, products and metafields, with scheduled scans and PDF reports, and you want to install it today.",
    pickVigil:
      "Your main question is which app or theme file added each external script, you want leaked keys flagged, or you want a script switched off with an undo or the scan run from an AI agent. Vigil is in development, so use Store Health until it is live.",
  },
  {
    slug: "storelinter",
    name: "StoreLinter: Store Health",
    listing: "https://apps.shopify.com/storelinter",
    checked: "17 Dec 2026",
    title: "Vigil vs StoreLinter for Shopify store health | Appnary",
    description:
      "StoreLinter gives a Shopify store a 0\u2013100 health score across SEO, compliance and catalog, with reversible one-click fixes. Vigil maps external scripts and flags leaked keys. A fact-checked comparison.",
    intro:
      "StoreLinter is a broad health check with a score: SEO, compliance and catalog issues, fixed in one click. Vigil goes deeper on one area: every external script, the theme file or app behind it, and leaked keys. StoreLinter is on the App Store today. Vigil is not yet.",
    otherSummary:
      "Per its Shopify listing, StoreLinter: Store Health (developer Legitimate LLC, launched 29 May 2026) audits a store's SEO, compliance and catalog in seconds and gives a 0\u2013100 Health Score, with issues ranked by severity. It looks for missing alt text, broken meta descriptions, policy gaps and setup errors, and fixes issues such as alt text and meta descriptions in one click; every fix is reversible with full undo. You can re-run the audit at any time. Plans: Free, Pro $7.99/month with a 7-day free trial. The listing shows 0 reviews.",
    rows: [
      row(0, "Live on the Shopify App Store"),
      row(1, "Not listed. It audits SEO, compliance and catalog issues such as alt text and meta descriptions"),
      row(2, "Not listed"),
      row(3, "Not listed. It can fix alt text and meta descriptions in one click, with full undo"),
      row(4, "Not listed"),
      row(5, "Not listed"),
      row(6, "Free, Pro $7.99/month (7-day free trial)"),
    ],
    pickOther:
      "You want a broad SEO, compliance and catalog health score with one-click, reversible fixes for things like alt text and meta descriptions, and you want to install it today.",
    pickVigil:
      "Your main question is which app or theme file added each external script, you want leaked keys flagged, or you want a script switched off with an undo or the scan run from an AI agent. Vigil is in development, so use StoreLinter until it is live.",
  },
  {
    slug: "urlaudit",
    name: "URLAudit",
    listing: "https://apps.shopify.com/urlaudit",
    checked: "17 Dec 2026",
    title: "Vigil vs URLAudit for Shopify SEO and speed | Appnary",
    description:
      "URLAudit audits a Shopify store's SEO, speed, content and catalog with Lighthouse and priority actions. Vigil maps every external script and flags leaked keys. A fact-checked comparison.",
    intro:
      "URLAudit is a broad SEO and page-speed audit: it crawls your storefront, runs Lighthouse on mobile and desktop and ranks fixes by impact. Vigil goes deeper on one area: every external script, the theme file or app behind it, and leaked keys. URLAudit is on the App Store today. Vigil is not yet.",
    otherSummary:
      "Per its Shopify listing, URLAudit (developer URLAudit, LLC, launched 29 September 2025) crawls your storefront and runs Lighthouse audits on mobile and desktop, reviewing SEO, page speed, content, accessibility and e-commerce signals. It ranks issues by impact and effort into Priority Actions and points to fixes for meta tags, broken links, Core Web Vitals, alt text, schema markup and catalog risks such as inventory gaps, price outliers and vendor concentration. It also schedules recurring audits, tracks score history and alerts on regressions. Plans: Free Sample (50 product pages per scan), Growth $29.99/month or $287.90/year, Enterprise $99.99/month or $959.90/year, the paid plans with a 3-day trial. The listing shows a 5.0 rating from 8 reviews.",
    rows: [
      row(0, "Live on the Shopify App Store"),
      row(1, "Not listed. It crawls the storefront and runs Lighthouse audits on mobile and desktop"),
      row(2, "Not listed"),
      row(3, "Not listed. It gives priority actions to fix meta tags, broken links, Core Web Vitals, alt text and schema markup"),
      row(4, "Not listed"),
      row(5, "Not listed"),
      row(6, "Free Sample (50 product pages per scan), Growth $29.99/month or $287.90/year, Enterprise $99.99/month or $959.90/year"),
    ],
    pickOther:
      "You want a broad SEO and speed audit with Lighthouse on mobile and desktop, priority actions, scheduled scans and score history, and you want to install it today.",
    pickVigil:
      "Your main question is which app or theme file added each external script, you want leaked keys flagged, or you want a script switched off with an undo or the scan run from an AI agent. Vigil is in development, so use URLAudit until it is live.",
  },
];

// Adding a slug? Also add it to the /vs/ redirect allowlist in next.config.ts, or the page 308s to /vigil.
export const VS_SLUGS = VS_PAGES.map((p) => p.slug);
export const getVsPage = (slug: string) => VS_PAGES.find((p) => p.slug === slug);
