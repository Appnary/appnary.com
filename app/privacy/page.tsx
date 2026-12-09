import type { Metadata } from "next";
import { withPageSeo } from "@/lib/seo";

export const metadata: Metadata = withPageSeo("/privacy", {
  title: "Privacy Policy | Appnary",
  description: "How Appnary collects, uses, and shares data for its websites and Shopify apps, including Vigil, Pixel Tracker, and AI agents connected to Vigil.",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="text-3xl font-bold text-foreground">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted-foreground-faint">Last updated: 9 December 2026</p>
      <div className="mt-8 space-y-4 text-sm text-muted-foreground leading-relaxed">
        <p>This policy explains how Appnary handles data for its websites and Shopify apps. Appnary is a product of Binary Labs LLC, 1309 Coffeen Avenue, Sheridan, Wyoming 82801, USA (<a className="underline" href="https://binarylabssoft.com">binarylabssoft.com</a>). Binary Labs LLC is responsible for this data.</p>
        <h2 className="text-lg font-semibold text-foreground">Website</h2>
        <p>
          appnary.com uses Google Analytics (GA4). It sets cookies and records page views so we can see which pages are read. Google handles that data under its own policy.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Waitlist</h2>
        <p>If you join a waitlist, we store the email address and which product you asked about.</p>
        <h2 className="text-lg font-semibold text-foreground">Vigil</h2>
        <p>
          Vigil requests theme read access only. It reads the published theme and the store events Shopify returns to the app. It does not request customer or order data, and it does not read your staff list. When you open the app, Shopify tells Vigil which staff member is signed in and whether they own the store or can edit themes. Vigil uses that only to decide who may turn a script off or change AI review settings, and keeps only the name or email of the person who connects an AI agent.
        </p>
        <p>For each store, Vigil stores:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>the Shopify access token, encrypted at rest;</li>
          <li>the storefront password, if you save one, encrypted at rest;</li>
          <li>the theme file and line behind each finding, and the original text of any line you turn off so it can be restored;</li>
          <li>a fingerprint (hash) of each theme file, so a scan can tell what changed since the last one;</li>
          <li>storefront HTML from a live-page scan, kept in a cache for up to 60 minutes (the last good copy for up to 7 days);</li>
          <li>a log of scans and changes;</li>
          <li>agent tokens, stored only as hashes. The plain token is shown once;</li>
          <li>for each AI connection, the name of the client, the name or email of the Shopify staff member who connected it, and hashed access and refresh tokens. Access tokens last 1 hour and refresh tokens 30 days. The Shopify token from that sign-in is not kept.</li>
        </ul>
        <p>
          Scans read your storefront as a visitor does, without a customer login.
        </p>
        <p>
          AI agents you connect, such as Claude (claude.ai, Claude Desktop, Claude Code, with any model including Opus), ChatGPT, Codex, Cursor, or any other MCP client, can read Vigil results for your store: theme findings, script hosts on the live page, change history, and any storefront HTML they upload. Vigil returns this data only when a connected client asks for it. What the client does with it, and how long it keeps it, is set by that provider. Connections are read-only unless you allow turn-off. You can revoke a connection or rotate a token at any time on the Agent page.
        </p>
        <p>
          Vigil keeps its records while the app is installed. Uninstalling Vigil, or a Shopify shop redact request, deletes that store&apos;s Vigil records: tokens, connections, saved passwords, the change log, theme file fingerprints, and turned-off lines. Cached storefront HTML expires within 7 days. Server logs keep the store domain and webhook events for troubleshooting. Other Appnary apps on the store are not affected.
        </p>
        <p>
          AI review: when a scan flags code, Vigil sends the store domain and a short snippet of each flagged line to an AI provider, which says whether it looks harmful. Appnary&apos;s default providers are Anthropic, with OpenAI as backup. If you save your own AI endpoint on the Agent page, Vigil uses that one instead. Snippets come from your theme and public storefront, not from customers.
        </p>
        <p>
          Host checks: Vigil looks up the registration date of script hosts found on your storefront in public domain registries (RDAP). Only the host name is sent.
        </p>
        <p>
          Shopify&apos;s customer data request and customer redact webhooks are accepted. Vigil holds no customer records, so there is nothing to export or erase for a customer.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Pixel Tracker</h2>
        <p>
          Pixel Tracker requests web pixel, customer event, and order read access. It adds the ad and analytics pixels you choose (Google, Meta, TikTok, Pinterest, LinkedIn, Snapchat, X) to your storefront and checkout.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Pixels load only when the visitor&apos;s Shopify privacy choice allows analytics and marketing.</li>
          <li>The visitor&apos;s browser sends events straight to those platforms: page views, product views, search terms, add to cart, and purchases (product IDs, names, quantities, prices, order ID, value, currency). The platforms also receive the visitor&apos;s IP address, browser details, and their own cookies, under their own policies. This visitor data does not pass through Appnary.</li>
          <li>When an order is paid, Shopify sends Appnary the order ID, total, and currency. Appnary forwards them to your Google Analytics property as a purchase event and does not store them.</li>
        </ul>
        <p>For each store, Pixel Tracker stores the store domain, the Shopify access token (encrypted at rest), your plan and Shopify subscription ID, and the pixel and measurement IDs you enter. If you create an Appnary account, it also stores your name, email, and a hashed password. Shopify handles billing; we never see card details.</p>
        <p>
          Uninstalling removes the Shopify token. A Shopify shop redact request deletes the store record and its pixel IDs. Pixel IDs saved to an Appnary account you created stay with that account until you ask us to delete it. Pixel Tracker holds no customer records, so customer data and redact requests have nothing to export or erase.
        </p>
        <h2 className="text-lg font-semibold text-foreground">Sharing</h2>
        <p>We do not sell your data. Railway (hosting), Resend (email delivery), and the AI providers named above process it only so the site and the apps can run. Pixel Tracker sends data only to the ad and analytics platforms you turn on. AI clients are covered in the Vigil section above.</p>
        <h2 className="text-lg font-semibold text-foreground">Where data is kept</h2>
        <p>Appnary&apos;s apps and database run on Railway in the United States (US West). Server logs are kept for up to 30 days, then deleted by the host.</p>
        <h2 className="text-lg font-semibold text-foreground">Contact</h2>
        <p>
          Questions or deletion requests: <a className="underline" href="mailto:info@binarylabssoft.com">info@binarylabssoft.com</a>, or by post to Binary Labs LLC, 1309 Coffeen Avenue, Sheridan, Wyoming 82801, USA.
        </p>
      </div>
    </div>
  );
}
