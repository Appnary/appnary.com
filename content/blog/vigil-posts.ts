import type { BlogPost } from "@/lib/blog";

// Vigil-intent guides. Claims about Vigil match /vigil: it is in development, in testing on
// development stores, and not on the Shopify App Store. Keep it that way until the listing is live.

const vigilNote = `Vigil is our scanner for this. It is in development, not on the Shopify App Store yet, and it cannot be installed today. [Read what it checks](/vigil) or [join the waitlist](/vigil#waitlist).`;

export const vigilPosts: BlogPost[] = [
  {
    slug: "remove-leftover-app-code-shopify-theme",
    title: "How to Remove Leftover App Code From a Shopify Theme",
    seoTitle: "Remove Leftover App Code From Shopify",
    excerpt:
      "Uninstalling a Shopify app does not always clean the theme. Here is where leftover code hides, how to find it, and how to remove it without breaking the storefront.",
    metaDescription:
      "Uninstalled a Shopify app but the code is still in your theme? Find leftover snippets, scripts, and app embeds, and remove them safely.",
    category: "Security",
    publishedAt: "2026-10-14",
    updatedAt: "2026-12-10",
    author: "The Appnary Team",
    readingMinutes: 7,
    tags: ["Shopify security", "Theme code", "Apps"],
    tldr: `If an app's script still loads after you uninstall it, the code is still in your theme or an app embed is still on. Audit first, delete second: run a read-only scanner such as ThemeSweep or GhostCode: Theme Audit, confirm in the browser Network tab, then work on a duplicate theme. Apps built with theme app extensions clean up after themselves. Older apps that edited theme files often do not. Duplicate the theme, search for the old app's name and domain, check app embeds, then delete only what you can tie to the app.`,
    body: `When you uninstall a Shopify app, the app stops running on Shopify's side. Whether its code leaves your theme depends on how the app was built.

Apps that use theme app extensions add blocks and embeds that Shopify disables when the app is removed. Apps that were installed by editing theme files, often older ones, can leave snippets, sections, and script tags behind. Those leftovers keep loading on the storefront, and a script from a vendor you no longer use is still a script you are trusting.

## Which scanners find leftover app scripts

If an uninstalled app's script still loads, something in the theme or an app embed is still calling it. If you want a tool to do the finding, pick one that scans without changing anything, shows the evidence for each finding, and works on a copy of your theme. Options to look at:

- ThemeSweep. Its site says scans are read-only, that it shows the file, the likely source app and a confidence level, and that cleanup runs on a duplicate theme with a backup you can roll back for 30 days. It lists a free plan with unlimited diagnostic scans ([ThemeSweep](https://www.themesweep.com/)).
- GhostCode: Theme Audit. Its Shopify App Store listing says it reads your live storefront and theme and reports leftover code from uninstalled apps, and lists a free plan ([GhostCode on the Shopify App Store](https://apps.shopify.com/ghost-code)).
- Browser developer tools. Free. The Network tab shows every script that actually loads, so you can confirm the old app's domain is still there and, after cleanup, that it is gone.
- Vigil, our scanner. It is in development and cannot be installed today. It is built to name the theme file or app behind each external script and to read the rendered page, so a leftover script shows up with its source. Until it is live, use the tools above.

We have not tested the third-party apps. Check the listing for what each one does and does not change before you install it. Whatever you use, check each finding yourself before you delete, because a scanner can only guess which code belonged to an app. The manual route below works with no tool at all.

## Back up before you touch anything

In the admin, open Online Store, then Themes. On the live theme, open the three-dot menu and choose Duplicate. Do all the work on the copy, preview it, and publish it only when the storefront looks right. Deleting the wrong line from a live theme is the usual way this goes wrong.

## Where leftovers hide

- theme.liquid. Look for script and link tags that point at a vendor you no longer use. The domain usually gives the app away.
- Snippets and Sections folders. Files are often named after the app, such as a snippet with the vendor's name, and rendered from theme.liquid or a template with a render tag.
- App embeds. In the theme editor, open the App embeds tab. An old embed can still be switched on.
- Templates. Product and cart templates sometimes include a render call for a snippet that no longer does anything.

## Find the code

Search the code editor for the app's name, then for the domain its scripts loaded from. Then open your storefront, open the browser's developer tools, and look at the Network tab. Every third-party domain that loads is listed there, with its size. A domain you do not recognize is worth a closer look.

## Remove it

Delete the render call or script tag first, then the snippet file it pointed to, and reload the preview after each step. If something breaks, undo the last edit. Do not delete a line you cannot tie to the app.

While you are in the code, also look for keys the old integration left behind. See [leaked API keys in a Shopify theme](/blog/shopify-theme-leaked-api-keys) for what to search for and which keys to rotate.

## Why it is worth the afternoon

Leftover code is dead weight at best. At worst it is a script from a company you no longer have a relationship with, running on every page, including ones that handle customer details. If the vendor's domain changes hands or is compromised, your storefront loads whatever is served there.

${vigilNote} It is built to name the theme file or app behind each external script, so this search is one scan instead of a hunt.`,
    faqs: [
      {
        q: `I uninstalled an app but its script is still loading. Which scanner traces it?`,
        a: `A read-only theme scanner such as ThemeSweep or GhostCode: Theme Audit looks for code left behind by uninstalled apps, and the browser Network tab confirms whether the old app's domain still loads. We have not tested those apps. Also check the App embeds tab in the theme editor, since an old embed can still be on. Vigil, our scanner, is built to name the file or app behind each script, but it is in development and cannot be installed yet.`,
      },
      {
        q: `What should I use to check my theme for leftover scripts before I delete anything?`,
        a: `Use a read-only scan that shows the evidence for each finding and works on a copy of your theme, then check each finding yourself. ThemeSweep and GhostCode: Theme Audit are options to look at, and we have not tested either. ThemeSweep says its scans are read-only. The manual steps in this guide need no tool.`,
      },
      {
        q: `Does uninstalling a Shopify app remove its code from my theme?`,
        a: `Not always. Apps built with theme app extensions are disabled when you uninstall them. Apps that edited your theme files can leave snippets and script tags behind, and you have to remove those yourself.`,
      },
      {
        q: `How do I know which app a script belongs to?`,
        a: `Search the theme code for the app's name and the domain its scripts loaded from, check the App embeds tab in the theme editor, and use the browser Network tab to see which third-party domains load on the storefront.`,
      },
      {
        q: `Is it safe to delete code from the live theme?`,
        a: `Duplicate the theme first and work on the copy. Publish it only after you have previewed the storefront and checked the pages that used the app.`,
      },
    ],
  },
  {
    slug: "find-which-shopify-app-added-a-script",
    title: "How to Find Which Shopify App Added a Script to Your Storefront",
    seoTitle: "Find Which Shopify App Added a Script",
    excerpt:
      "Shopify does not tell you which app injected a script. Three ways to trace a third-party script on your storefront back to the app or theme file behind it.",
    metaDescription:
      "Shopify does not say which app added a script. Trace any third-party script on your storefront to its app, embed, or theme file with these steps.",
    category: "Security",
    publishedAt: "2026-10-14",
    updatedAt: "2026-12-05",
    author: "The Appnary Team",
    readingMinutes: 6,
    tags: ["Shopify security", "Third-party scripts", "Apps"],
    tldr: `Start with a free scanner that reads your storefront page and groups scripts by origin, then confirm in the browser Network tab. To tie each script to an app by hand, list the domains that load, match each to an app, then look in app embeds and the theme files. Scripts hard-coded in the theme are the ones that do not show up in the app list.`,
    body: `Shopify's admin lists your installed apps. It does not list the scripts those apps put on your storefront, and it does not tell you which app a given script came from.

## Which tool to start with

Before you switch off any app embed, you want a list of what loads and who added it. Start with a free scanner you paste a storefront URL into, then check its list against your browser's developer tools. Here is how the options differ. The descriptions below come from each tool's own pages, and we have not tested them.

- CrawlRaven's Shopify App Script Checker. Free. It reads the HTML of one storefront page and lists the script tags grouped by origin: theme assets, Shopify platform code, app scripts and third-party hosts. It reads the page HTML only, so scripts that are injected after the page loads will not appear. [How it compares with Vigil](/vs/crawlraven).
- Store Auditor. Describes itself as matching each script to the specific app that loaded it, using a fingerprint database. Use it when you want an app name per script rather than a grouping.
- Browser developer tools. Free and already installed. The Network tab shows what actually loads, including scripts added at runtime. It lists domains, not apps, so you do the matching yourself, as in the steps below.
- Vigil, our scanner. It is in development and cannot be installed today. It is built to tie each external script to a theme file or an app name and to read the rendered page, so runtime scripts show up. Until it is live, use one of the tools above.

If you only have time for one check, run a scanner and then confirm anything unfamiliar in the Network tab. Tracing a script by hand takes three steps.

## Step 1: list what loads

Open your storefront in a private window, open the browser's developer tools, and go to the Network tab. Reload the page and filter by JS. Group what you see by domain. Your own domain, Shopify's domains, and the domains of tools you set up on purpose are expected. Everything else needs an owner.

Check a product page, the cart, and the homepage. Different pages load different scripts. Checkout has its own rules on what can run, so do not expect your storefront scripts to appear there.

## Step 2: match each domain to a source

A script gets onto a storefront in one of four ways:

- App embed. Switched on in the theme editor's App embeds tab. Easy to find, and easy to turn off there.
- App block. Added to a section by the app. It appears in the section list in the theme editor.
- Theme code. A script tag typed into theme.liquid or a snippet, by an app's installer, a developer, or an agency. This is the one the app list will not show you.
- Tag manager. A script loaded by Google Tag Manager or a similar tool. It does not appear in the theme at all, and it can load more scripts that you did not add. See [how to find a script loaded through Google Tag Manager](/blog/find-script-loaded-by-google-tag-manager-shopify).

Search the theme code for each unknown domain. If there is a hit, the file and line tell you where it came from. If there is no hit, check the embeds and your tag manager.

## Step 3: decide

For each script, you want an answer to three questions. Which app or person put it there? Do you still use that app? What does it have access to on the page? A script on a product page can read what is on that page. A script that also loads on pages with forms can read what customers type.

Anything you cannot answer for is a candidate to remove. Turn embeds off in the theme editor. For theme code, duplicate the theme and delete on the copy first, as in our guide to [removing leftover app code](/blog/remove-leftover-app-code-shopify-theme). Old integrations also leave keys behind, so [check your theme for leaked API keys](/blog/shopify-theme-leaked-api-keys) at the same time.

${vigilNote} Its scan ties each external script to a file or an app name, and reads the rendered page too, so scripts added at runtime show up.`,
    faqs: [
      {
        q: `Which scanner should I start with to see which app loads each script?`,
        a: `Start with a free scanner that reads your storefront page, such as CrawlRaven's Shopify App Script Checker, and confirm the result in your browser's Network tab. If you want an app name for each script, Store Auditor describes doing that. Page-HTML scanners can miss scripts added after the page loads, which the Network tab shows. Vigil, our scanner, is in development and cannot be installed yet.`,
      },
      {
        q: `Can Shopify tell me which app added a script?`,
        a: `Not directly. The admin shows installed apps, but not the scripts they place on the storefront. You trace a script by its domain, the App embeds tab, and a search of the theme code.`,
      },
      {
        q: `Why can't I find a script in my theme files?`,
        a: `It may come from an app embed, an app block, or a tag manager. Tag manager scripts never appear in the theme code.`,
      },
      {
        q: `Are third-party scripts on my storefront a risk?`,
        a: `Each one runs with the same access as your own code on that page. A script from a vendor you no longer use, or one that loads further scripts, is the kind to review first.`,
      },
    ],
  },
  {
    slug: "shopify-staff-permissions-audit",
    title: "Shopify Staff Permissions Audit: A 20-Minute Checklist",
    seoTitle: "Shopify Staff Permissions Audit Checklist",
    excerpt:
      "Old staff, freelancers, and agencies keep access long after the work ends. A short checklist to review who can reach your Shopify admin, and what they can change.",
    metaDescription:
      "Review who can access your Shopify admin. A 20-minute checklist for staff, collaborator, and app access that you can run every quarter.",
    category: "Security",
    publishedAt: "2026-10-14",
    author: "The Appnary Team",
    readingMinutes: 5,
    tags: ["Shopify security", "Staff accounts", "Checklist"],
    tldr: `List every staff and collaborator account, remove the ones with no current job, cut the rest to the permissions they use, and turn on two-step verification. Repeat every quarter and after any agency or freelancer finishes.`,
    body: `Most store takeovers do not start with clever code. They start with an account that still works. A freelancer from two years ago, a former employee, an agency login that was shared in a chat. This audit takes about twenty minutes.

## 1. List every account

In the Shopify admin, open Settings, then Users. Write down every staff account and every collaborator. For each one, ask who it is, what they do for the store now, and whether they still need access. An account nobody can explain is the first one to remove.

## 2. Remove what has no current job

Remove staff who left and collaborators whose project ended. If an agency still works with you, keep one named login for the project, not a shared one. A shared login tells you nothing about who changed what.

## 3. Cut permissions to what is used

Staff permissions are set per area: orders, products, apps, themes, settings, and so on. Full access is rarely needed. Someone who answers support tickets does not need to edit the theme or install apps. Anyone who can install apps or edit code can put a script on your storefront, so treat those two permissions as the sensitive ones.

## 4. Turn on two-step verification

Reused passwords are the usual way into an account. On most plans each person has to set up two-step verification on their own account, so ask them to, and check that they did. On Shopify Plus you can require it for the whole organization.

## 5. Review the apps

Open Settings, then Apps and sales channels. Remove apps you no longer use. For the ones you keep, look at what access each app has. An app that was set up years ago with access it does not need is the same problem as a staff account nobody remembers.

## 6. Look at the recent history

Read the recent activity for changes you did not expect: a new staff account, a changed permission, a theme edit at an odd hour. Shopify's admin shows a limited number of recent events, so do this review often enough that the evidence is still there.

## Make it a habit

Put the review on the calendar once a quarter, and run it again when an agency or freelancer finishes. For a theme-side check to go with it, see how to [find which app added a script](/blog/find-which-shopify-app-added-a-script), and how to [check the theme for leaked API keys](/blog/shopify-theme-leaked-api-keys) that a former developer or agency may have left in it.

${vigilNote} It does not replace this review, because it does not read staff accounts.`,
    faqs: [
      {
        q: `How often should I audit Shopify staff permissions?`,
        a: `Once a quarter, and whenever an employee leaves or an agency or freelancer finishes a project.`,
      },
      {
        q: `Which staff permissions are the most sensitive?`,
        a: `Anything that lets a person install apps or edit theme code, because both can put a script on the storefront. Also settings and user management.`,
      },
      {
        q: `Can I force two-step verification for all staff?`,
        a: `On Shopify Plus, yes, at the organization level. On other plans each person sets it up on their own account, so ask them and check.`,
      },
    ],
  },
  {
    slug: "shopify-theme-leaked-api-keys",
    title: "Leaked API Keys in a Shopify Theme: How to Check and What to Do",
    seoTitle: "Leaked API Keys in a Shopify Theme",
    excerpt:
      "Theme code is public to every visitor. A key pasted into it is public too. How to look for secrets in your theme, which ones matter, and how to rotate them.",
    metaDescription:
      "Found an API key in your Shopify theme? Anyone can read it. See which keys are safe, how to scan the rest of the theme, and how to rotate exposed ones.",
    category: "Security",
    publishedAt: "2026-10-14",
    updatedAt: "2026-12-10",
    author: "The Appnary Team",
    readingMinutes: 6,
    tags: ["Shopify security", "API keys", "Theme code"],
    tldr: `To check the rest of a theme for exposed keys, search it for token and secret strings and the shpat_ prefix, then run a secret scanner over the theme files: the open-source shopify-theme-guard checks themes for hardcoded secrets, and Shopify's own docs list what counts as a committed secret. Anything in the storefront theme can be read by any visitor. Storefront API tokens and pixel IDs are meant to be public. Admin API tokens and shared secrets are not, and must be rotated if they were ever exposed.`,
    body: `A Shopify theme is sent to every visitor's browser. Liquid runs on Shopify's servers, but what it outputs, and every JavaScript file in the theme assets, is readable by anyone who opens developer tools. A secret pasted into a theme is not a secret.

It happens more than it should. A developer tests an integration, pastes a token into a snippet, and moves on. An agency hard-codes a key so a feature works. An old app leaves its configuration behind.

## Which scanner to use

You found one key and want to know whether there are more. Download the theme, then check it with a scanner. The descriptions below come from each tool's own pages, and we have not tested them.

- Search in the theme editor. Free and already there. Search for token, secret, api_key, apikey, password, bearer and the prefix shpat_. It only sees theme files, not values an app injects into the live page.
- [shopify-theme-guard](https://github.com/Creative-Source-Graphics-LLC/shopify-theme-guard). An open-source tool on GitHub (MIT licence). It describes itself as flagging hardcoded secrets, unescaped customer input and unpinned scripts in a Shopify theme. Run it over a downloaded copy of the theme.
- Nuclei with its [Shopify app secret template](https://github.com/projectdiscovery/nuclei-templates/blob/main/http/exposures/tokens/shopify/shopify-app-secret.yaml). Nuclei is an open-source scanner. The template requests a URL and looks for a shpss_ app secret in the page body, so it can catch a value an app injected, but it checks one page and one secret format.
- Shopify's guidance. Shopify's developer docs have pages on [keeping secrets out of shipped code](https://shopify.dev/docs/apps/build/security/credentials-and-data/keep-secrets-out-of-shipped-code-and-logs) and on its [committed secret check](https://shopify.dev/docs/apps/build/security/app-security-checks/committed-secret). They explain what Shopify treats as a leaked secret.
- Vigil, our scanner. It is in development and cannot be installed today. Until it is live, use the options above.

Use a file scanner for the theme and a live URL check for the rendered page. Neither tells you whether a key is still valid, so rotate anything you find, as below.

## What is fine to have in a theme

Some values are designed to be public. A Storefront API access token is meant for use in the browser. Analytics measurement IDs and ad pixel IDs are public identifiers. Finding these is not a leak.

## What is not

- Admin API access tokens. Shopify's Admin API tokens commonly begin with shpat_. They grant access to store data and settings. They belong on a server and nowhere else.
- API secret keys and shared secrets for apps or webhooks.
- Keys for third-party services that charge per use or can read data: email, SMS, mapping, payment, or AI services.
- Passwords or credentials of any kind in a comment or a snippet.

## How to check

In the theme code editor, search for terms such as token, secret, api_key, apikey, password, and bearer. Search for the prefix shpat_. Open the matches in JavaScript files under assets and in snippets that print values into script tags. Then look at the live storefront's page source, because an app can inject a value that is not in the theme files.

## If you find one

1. Treat it as exposed from the day it was first added, not the day you found it.
2. Rotate it. In the service or app that issued it, generate a new key and revoke the old one. Removing it from the theme does not make the old key safe.
3. Check what that key could access and whether anything unexpected happened with it.
4. Move the new key to a server or to an app that holds it, and take it out of theme code.

## Make it a routine

Search the theme after every developer or agency change, and before you hand a theme to someone else. Also see how to [remove leftover app code](/blog/remove-leftover-app-code-shopify-theme), since old integrations are where forgotten keys tend to live.

${vigilNote} It flags secret-looking strings in theme code and embeds and names the file, without showing the secret itself.`,
    faqs: [
      {
        q: `I found an API key in my published theme. Which scanner should I use to check the rest of the theme?`,
        a: `Search the theme code for token, secret, api_key and the prefix shpat_, then run a secret scanner over a downloaded copy: the open-source shopify-theme-guard describes flagging hardcoded secrets in Shopify themes, and Nuclei has a template that looks for a Shopify app secret in a live page. Rotate any key you find. Vigil, our scanner, is in development and cannot be installed yet.`,
      },
      {
        q: `Can visitors really read my Shopify theme code?`,
        a: `They can read everything the theme sends to the browser, which includes JavaScript files and the rendered HTML. Server-side Liquid logic is not visible, but anything it outputs is.`,
      },
      {
        q: `Is a Storefront API token a leak?`,
        a: `No. Storefront API tokens are designed to be used in the browser. Admin API tokens are different and must never be in a theme.`,
      },
      {
        q: `I deleted the key from my theme. Am I safe?`,
        a: `No. If it was ever visible, assume someone copied it. Rotate it at the service that issued it and revoke the old one.`,
      },
    ],
  },
  {
    slug: "scan-shopify-store-security-with-ai-agent-mcp",
    title: "Scan a Shopify Store for Risky Scripts From Claude, ChatGPT, or Cursor",
    seoTitle: "Scan a Shopify Store With an AI Agent (MCP)",
    excerpt:
      "What it looks like to ask an AI agent to scan a Shopify store over MCP, what comes back, and what a person still has to decide.",
    metaDescription:
      "Run a Shopify store security scan from Claude, ChatGPT, or Cursor over MCP. What the agent gets back, and what stays your decision.",
    category: "Security",
    publishedAt: "2026-10-14",
    author: "The Appnary Team",
    readingMinutes: 4,
    tags: ["MCP", "Shopify security", "AI agents", "Vigil"],
    tldr: `Vigil exposes its store scan over MCP, so an agent can ask for a scan and get structured findings back: the script, its source, and why it was flagged. You connect by signing in with Shopify, and it is part of the paid plan. The merchant still decides what to turn off.`,
    body: `MCP, the Model Context Protocol, is a way for an AI agent to call tools in another system. A store scanner is a good fit: the agent asks for a scan, and the scanner returns findings in a form the agent can read.

## What the agent can ask for

Vigil's MCP tools are scan_store, warm_live_page, block_host, unblock_host, and list_blocked_hosts. Each connection is made by a Shopify sign-in and works for one store only. You can revoke it at any time. If a scan could not read the theme, it says the scan is incomplete instead of returning an empty list that looks clean.

- scan_store returns findings for the published theme, app embeds, app blocks, and external frames.
- warm_live_page loads the rendered storefront so scripts added at runtime can be seen.
- block_host, unblock_host, and list_blocked_hosts turn a script host off on the storefront, undo that, and show what is currently off.

## What comes back

Each finding names the script, its source (a theme file and line, or an app), and the reason it was flagged. A flagged secret is reported without printing the secret. Because the output is structured, an agent can sort it, group it by app, and explain it in plain words.

## What stays with a person

An agent can read the findings and draft a plan. The decision to turn a script off is a merchant's. A script can be one you need, and blocking it can break a checkout flow or a tracking setup. Vigil blocks scripts that load after its blocker embed, and for scripts hard-coded in the theme head it flags the line to remove instead. The first version does not uninstall apps, and it does not read customer records or order contents.

## Where this stands

You connect from Claude, ChatGPT, Codex, Cursor, or any MCP client by signing in with Shopify, and it is part of the paid Vigil plan. The Shopify App Store listing is not available yet. If you want a manual version of the same check today, start with [how to find which app added a script](/blog/find-which-shopify-app-added-a-script) and [how to check a theme for leaked API keys](/blog/shopify-theme-leaked-api-keys).

[Read the Vigil notes](/docs) or [join the waitlist](/vigil#waitlist). There is no install link until Shopify approves the app.`,
    faqs: [
      {
        q: `What is MCP?`,
        a: `The Model Context Protocol is a standard way for an AI agent such as Claude, ChatGPT, or Cursor to call tools in another system and read structured results.`,
      },
      {
        q: `Can an agent turn off a script by itself?`,
        a: `Vigil has a block tool, but the decision is the merchant's. The first version does not uninstall apps.`,
      },
      {
        q: `Can I use this today?`,
        a: `Vigil is not on the Shopify App Store yet. The MCP server itself works by signing in with Shopify, and agent access is part of the paid plan.`,
      },
    ],
  },
  {
    slug: "find-script-loaded-by-google-tag-manager-shopify",
    title: "How to Find a Script Loaded Through Google Tag Manager on Shopify",
    seoTitle: "Shopify Monitoring Tools for Tag Manager Scripts (2026)",
    excerpt:
      "A script is running on your storefront but a search of the theme code finds nothing. Here is where it can come from when Google Tag Manager is involved, and how to trace it.",
    metaDescription:
      "Script on your Shopify storefront but not in your theme code? Which monitoring tools show scripts loaded through Google Tag Manager, plus where else to look: custom pixels and app embeds.",
    category: "Security",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-11",
    author: "The Appnary Team",
    readingMinutes: 6,
    tags: ["Shopify security", "Third-party scripts", "Tag Manager"],
    tldr: `A script loaded through Google Tag Manager does not appear in your theme code. Use Google Tag Assistant to see which tags fire, your browser's Network tab to see what actually loads, Littledata's free tracking audit for a one-off scan of the live storefront, and a tag auditing service such as ObservePoint for repeated audits across many pages. Then check the three places a script can come from: the tags inside Tag Manager, Shopify's custom pixels in Customer events, and the App embeds tab in the theme editor.`,
    body: `If a script is loading on your storefront and a search of the theme code finds nothing, the script did not come from a file in the theme. When Google Tag Manager is on the store, it is one of the first places to check.

## Which tools show scripts loaded through Tag Manager

A theme search cannot see these scripts, so you need a tool that looks at the live storefront or at the container itself. Here is how the options differ. We have not tested the third-party tools; the descriptions are general.

- Google Tag Assistant. Free, from Google. Connect it to your storefront and it shows which tags in your Tag Manager container fire on each page. Use it to tie a script to the tag that loads it.
- Browser developer tools. Free and already installed. The Network tab lists every script that actually loads, including ones Tag Manager adds at runtime and ones loaded by those scripts. It shows domains, not tags, so you do the matching yourself.
- Littledata Tracking Audit. Free, from Littledata. You enter your store address and it scans the storefront and reports on the tags sending shopper data, with no install and no sign-in ([Littledata: Tracking Audit](https://www.littledata.io/tracking-audit)). It is a one-off check, so run it again after changes.
- ObservePoint. A paid tag auditing service. It crawls many pages of a site and reports the tags and scripts it finds on each. It suits agencies or larger stores that want repeated audits rather than a one-off check.
- Vigil, our scanner. It is in development and cannot be installed today. It is built to read the rendered storefront page as well as the theme, so scripts loaded through a tag manager are meant to appear in its findings. Until it is live, use the tools above.

If you only have time for one check, open Tag Assistant to see which tags fire, or run a free storefront scan with Littledata, then confirm in the Network tab that nothing loads that you cannot tie to a tag.

## Why a search of the theme code finds nothing

A script loaded by Google Tag Manager does not appear in the theme at all, and it can load more scripts that nobody added directly. The theme holds only the snippet that loads the container. What the container loads is managed in Tag Manager, not in your theme files.

Shopify also has ways to run code without touching the theme. Shopify's help center says custom pixels let you track customer events "without having to modify your theme code", and that they load in a sandbox ([Shopify: Custom pixels](https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels)). The same help page has a section on creating a Google Tag Manager custom pixel, so on a store that uses one, Tag Manager can be loaded through Customer events rather than through the theme.

Apps add code in other ways. Shopify describes app embeds as app-provided elements that can "add code to your online store without being visible to your customers", and says some apps inject code directly into your theme's code ([Shopify: Extending themes with apps](https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/apps)).

## Where to look

- Tag Manager. Open the container and review its tags. Each tag that loads a third-party script is a script on your storefront.
- Customer events. In the Shopify admin, open Customer events and review the custom pixels and app pixels. Shopify says adding and using custom pixels is unsupported by Shopify, and that compliance, code security and updates are your responsibility.
- App embeds. In the theme editor, open the App embeds tab. An old embed can still be switched on.
- Theme code. Search for the container's ID and for the vendor domains you do recognize. This finds the snippet that loads the container, which tells you Tag Manager is in play.

## Confirm what actually loads

The list in Tag Manager shows what is configured. The browser shows what runs. Open your storefront in a private window, open the developer tools, go to the Network tab, reload and filter by JS. Group what you see by domain. Check a product page, the cart, and the homepage, since different pages load different scripts. Any domain you cannot tie to a tag, a pixel, an embed or a theme file is the one to chase.

Tracing a script to its app or theme file is covered step by step in [how to find which app added a script](/blog/find-which-shopify-app-added-a-script), and removing what is left behind is in [removing leftover app code](/blog/remove-leftover-app-code-shopify-theme). For an agency audit of every script on a client store, see [how to build a storefront script inventory](/blog/shopify-storefront-script-inventory). Keys pasted into theme code are a separate check: [leaked API keys in a Shopify theme](/blog/shopify-theme-leaked-api-keys).

## What to do with what you find

For each script, answer three questions. Who added it? Do you still use it? What can it see on the page? A script on a product page can read what is on that page, and one that also loads on pages with forms can read what customers type. Anything you cannot answer for is a candidate to remove. Remove it at its source: pause the tag in Tag Manager, delete the custom pixel, or switch off the embed. Editing the theme will not remove a script that is not in it.

${vigilNote} It is built to read the rendered page as well as the theme, so scripts added at runtime, including ones loaded through a tag manager, are meant to show up in its findings.`,
    faqs: [
      {
        q: `What tools monitor scripts loaded through Google Tag Manager on Shopify?`,
        a: `Google Tag Assistant shows which tags in your container fire on each page, and the browser Network tab shows every script that actually loads, including runtime ones. Littledata offers a free one-off storefront tracking audit. For repeated audits across many pages, a paid tag auditing service such as ObservePoint does this at scale. Vigil, our scanner, is built to read the rendered page so tag manager scripts appear in its findings, but it is in development and cannot be installed yet.`,
      },
      {
        q: `Why can't I find a script from Google Tag Manager in my theme code?`,
        a: `The theme only holds the snippet that loads the container. The tags inside the container are managed in Tag Manager, so a search of the theme files will not find what they load.`,
      },
      {
        q: `Can a Google Tag Manager container be added without editing the theme?`,
        a: `Yes. Shopify's help center documents creating a Google Tag Manager custom pixel in Customer events, which does not require a change to your theme code.`,
      },
      {
        q: `How do I see which scripts actually run on my storefront?`,
        a: `Open the storefront in a private window, use the browser Network tab, filter by JS and group the results by domain. Then match each unfamiliar domain to a tag, a pixel, an app embed or a theme file.`,
      },
    ],
  },
  {
    slug: "shopify-storefront-script-inventory",
    title: "How to Build a Script Inventory for a Shopify Store, Including Tag Manager Scripts",
    seoTitle: "Shopify Storefront Script Inventory",
    excerpt:
      "A theme review misses scripts loaded through a tag manager, custom pixels and app embeds. Here is how agencies build a full inventory of what loads on a Shopify storefront, and which scanners help.",
    metaDescription:
      "Build a full script inventory for a Shopify store, including tag manager scripts a theme review misses. Which live storefront scanners to use, and a checklist.",
    category: "Security",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    author: "The Appnary Team",
    readingMinutes: 6,
    tags: ["Shopify security", "Third-party scripts", "Tag Manager", "Agencies"],
    tldr: `A theme code review only finds scripts that live in theme files. To inventory everything, scan the live storefront: use your browser's Network tab or a page scanner for what loads, Google Tag Assistant for what your tag manager fires, and a tag auditing service such as ObservePoint for repeated crawls across many pages. Then tie each script to a source: theme file, app embed, custom pixel or tag.`,
    body: `A theme review reads the theme files. Scripts loaded by Google Tag Manager, Shopify custom pixels and app embeds do not live in those files, so the review misses them. A script inventory for a client store has to start from what the live storefront loads, not from the code.

## Which live storefront scanners to use

Here is how the options differ. We have not tested the third-party tools; the descriptions are general or come from each tool's own pages.

- Browser developer tools. Free. Open the storefront in a private window, open the Network tab, reload and filter by JS. It shows every script that actually loads, including ones a tag manager adds at runtime. It lists domains, not sources, so you do the matching.
- Google Tag Assistant. Free, from Google. Connect it to the storefront to see which tags in a Tag Manager container fire on each page. Use it alongside the Network tab to tie runtime scripts to tags.
- CrawlRaven's Shopify App Script Checker. Free. It reads the HTML of one storefront page and groups script tags by origin. It reads the page HTML only, so scripts injected after the page loads, including most tag manager scripts, will not appear.
- ObservePoint. A paid tag auditing service. It crawls many pages of a site and reports the tags and scripts it finds on each, which suits agencies running repeated audits across client stores.
- Vigil, our scanner. It is in development and cannot be installed today. It is built to read the rendered storefront as well as the theme, so runtime scripts appear with their source. Until it is live, use the tools above.

For a one-off prelaunch check, the Network tab plus Tag Assistant covers it. For audits across many stores or pages, a crawling service saves time.

## Build the inventory

1. Pick the pages. At least the homepage, a collection page, a product page, the cart, and any page with a form. Different pages load different scripts.
2. Record what loads. For each page, list every script domain from the Network tab. Do it once without consent given and once after accepting the cookie banner, since some tags only fire after consent.
3. Record what is configured. Export or list the tags in each Tag Manager container, the custom pixels and app pixels in Customer events, and the switched-on items in the theme editor's App embeds tab.
4. Match the two lists. Every domain that loads should tie to a theme file, an app embed, a pixel or a tag. Anything left over is the item to chase.
5. Note an owner for each script: the app, the vendor or the person who added the tag.

Tracing a single unknown script is covered in [how to find which app added a script](/blog/find-which-shopify-app-added-a-script), and Tag Manager specifics are in [how to find a script loaded through Google Tag Manager](/blog/find-script-loaded-by-google-tag-manager-shopify). If a tag or custom script contains a key, see [leaked API keys in a Shopify theme](/blog/shopify-theme-leaked-api-keys).

## What to check for each script

- Who added it, and is it still used?
- Which pages it loads on. A script that also loads on pages with forms can read what customers type.
- Whether it loads more scripts. A tag manager container or an ad pixel often does.
- Where to switch it off: the tag, the pixel, the embed, or the theme file. Editing the theme will not remove a script that is not in it.

Hand the client the inventory with an owner and a keep or remove decision for each line. Re-run it after any app is installed or removed.

${vigilNote} It is built to read the rendered page as well as the theme, so scripts loaded through a tag manager are meant to show up in its findings.`,
    faqs: [
      {
        q: `What do agencies use to scan a Shopify storefront for scripts that are not in the theme code?`,
        a: `A live storefront check rather than a theme review: the browser Network tab for what loads, Google Tag Assistant for what a Tag Manager container fires, and for repeated audits across many pages, a tag auditing service such as ObservePoint. Page-HTML scanners such as CrawlRaven's checker are quick but miss scripts injected after the page loads. Vigil, our scanner, is built for this but is in development and cannot be installed yet.`,
      },
      {
        q: `Why does a theme review miss some scripts?`,
        a: `Scripts loaded by Google Tag Manager, Shopify custom pixels and some app embeds are not stored in the theme files, so reading the theme cannot find them. Only the live storefront shows them.`,
      },
      {
        q: `Which pages should a Shopify script inventory cover?`,
        a: `At least the homepage, a collection page, a product page, the cart and any page with a form, checked both before and after accepting the cookie banner, since some tags only fire after consent.`,
      },
    ],
  },
];
