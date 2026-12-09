import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import WaitlistForm from "@/components/waitlist-form";
import VigilMark from "@/components/vigil-mark";
import { formatCount, getWaitlistCounts } from "@/lib/waitlist-counts";
import { withPageSeo } from "@/lib/seo";

export const metadata: Metadata = withPageSeo("/vigil", {
  title: "Vigil: Store Security Scanner | Appnary",
  description:
    "Vigil scans a Shopify store for risky scripts and leaked keys. It is in development. Join the waitlist until Shopify approves it.",
  openGraph: {
    title: "Vigil: Store Security Scanner",
    description:
      "Vigil is in development. Join the waitlist and we will invite you after Shopify approves the listing.",
    url: "https://appnary.com/vigil",
    images: [{ url: "/vigil-app-icon.png", width: 1200, height: 1200, alt: "Vigil" }],
  },
  twitter: {
    images: ["/vigil-app-icon.png"],
  },
});

const checks = [
  {
    title: "Theme and app embeds",
    body: "Vigil reads the published theme and the app embeds on the storefront. Each external script is tied to a file or an app name.",
  },
  {
    title: "Leaked keys",
    body: "It flags tokens and secret-looking strings that shipped in theme code or an embed. The finding names the file.",
  },
  {
    title: "Change history",
    body: "Vigil keeps the store events it can see, past the 250 Shopify shows in admin. It does not read your staff list or customer records.",
  },
  {
    title: "A switch you can flip",
    body: "When a script looks wrong, a person can turn it off on the storefront. Scripts hard-coded in the theme head load first, so Vigil flags those and points to the line to remove. The first version does not auto-delete apps.",
  },
];

const features = [
  { name: "Scan on open", detail: "Opening Vigil scans the published theme, app embeds, app blocks, and external frames.", status: "In testing" },
  { name: "Live storefront scan", detail: "Also reads the rendered page, so scripts added at runtime show up. A password-locked store needs its password saved in Vigil.", status: "In testing" },
  { name: "Source of each script", detail: "Names the theme file and line, or the app, behind every external script.", status: "In testing" },
  { name: "Leaked keys", detail: "Flags secret-looking strings without showing the secret.", status: "In testing" },
  { name: "Turn off and Undo", detail: "Blocks scripts that load after the Vigil blocker embed: body scripts, tag managers, and app injections. Scripts hard-coded in the theme head are flagged with the line to remove. Undo lifts a block. No app is uninstalled.", status: "In testing" },
  { name: "Agency kill switch", detail: "Turns one host off across the stores on one account.", status: "In testing" },
  { name: "Theme change alerts", detail: "Records when the published theme changes, so you know to scan again.", status: "In testing" },
  { name: "MCP tools", detail: "scan_store, warm_live_page, block_host, unblock_host, and list_blocked_hosts, connected to your AI agent by sign-in.", status: "In testing" },
  { name: "Public MCP access", detail: "Sign in with Shopify from Claude, ChatGPT, Codex, Cursor, or any AI agent. Read-only unless you allow turn-off.", status: "In testing" },
  { name: "Install from the App Store", detail: "Available after Shopify approves the listing.", status: "Planned" },
];

export default async function VigilPage() {
  const counts = await getWaitlistCounts();

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Vigil: Store Security Scanner",
    description:
      "Vigil is a pre-release Shopify security scanner. It is not available to install until Shopify approves the listing.",
    url: "https://appnary.com/vigil",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://appnary.com/vigil-app-icon.png",
    },
    about: { "@type": "Thing", name: "Vigil" },
  };

  // No SoftwareApplication JSON-LD: Google requires offers + aggregateRating/review for it.
  // Re-add once the Shopify listing is live and has real pricing.
  const guides = getAllPosts().filter((post) => post.category === "Security");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />

      <section className="mx-auto max-w-3xl px-6 pt-20 pb-12 sm:pt-28">
        <span className="inline-flex items-center rounded-full border border-border-themed bg-surface px-3 py-1 text-xs font-semibold text-foreground">
          In development
        </span>
        <div className="mt-6 flex items-center gap-4">
          <VigilMark size={64} className="h-14 w-14 sm:h-16 sm:w-16" priority />
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Vigil
          </h1>
        </div>
        <p className="mt-6 text-lg text-muted-foreground-strong">
          A security scan for a Shopify store. It tells you which file or app put a script on the storefront, and you can run that scan from Claude, ChatGPT, Codex, Cursor, or any AI agent.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          {formatCount(counts.vigil)} {counts.vigil === 1 ? "person is" : "people are"} on the waitlist. There is no install link until Shopify approves the app.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <h2 className="text-2xl font-bold text-foreground">What the first version checks</h2>
        <div className="mt-8 space-y-6">
          {checks.map((check) => (
            <div key={check.title}>
              <h3 className="text-base font-semibold text-foreground">{check.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{check.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <h2 className="text-2xl font-bold text-foreground">Features</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border-themed text-foreground">
                <th scope="col" className="py-2 pr-4 font-semibold">Feature</th>
                <th scope="col" className="py-2 pr-4 font-semibold">What it does</th>
                <th scope="col" className="py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature) => (
                <tr key={feature.name} className="border-b border-border-themed align-top">
                  <td className="py-3 pr-4 font-medium text-foreground">{feature.name}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{feature.detail}</td>
                  <td className="py-3 text-muted-foreground">{feature.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <h2 className="text-2xl font-bold text-foreground">Pricing</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border-themed p-5">
            <h3 className="text-base font-semibold text-foreground">Free</h3>
            <p className="mt-1 text-2xl font-bold text-foreground">$0</p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>One scan a month</li>
              <li>A test scan on a built-in sample theme</li>
            </ul>
          </div>
          <div className="rounded-xl border border-border-themed p-5">
            <h3 className="text-base font-semibold text-foreground">Vigil</h3>
            <p className="mt-1 text-2xl font-bold text-foreground">$19<span className="text-sm font-normal text-muted-foreground"> / month</span></p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Scan whenever you like</li>
              <li>AI review of flagged code</li>
              <li>Connect your AI agent</li>
              <li>Turn off and Undo, and the Activity log</li>
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          The first subscription has a 14-day free trial. Shopify bills it, and you can cancel in the app at any time. Prices apply once Shopify approves the app.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <h2 className="text-2xl font-bold text-foreground">Run it from an agent</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          The same scan is available over MCP. You sign in with Shopify from Claude, ChatGPT, Codex, Cursor, or any MCP client; there is no token to copy. Agent access is part of the paid plan. An agent asks Vigil to scan the store and gets the findings back as structured data: script, source, and why it was flagged. The merchant still decides what to turn off.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Version 1 does not read customer records or order contents. Vigil is in beta on development stores. It is not on the App Store yet.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <h2 className="text-2xl font-bold text-foreground">Where the app lives</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          This page on appnary.com is the public page. The screen inside Shopify admin is served by the Appnary control panel. That address processes the install, the scan, and the agent tool. It is not an install link, and this site will not show one until Shopify approves the listing.
        </p>
        <p className="mt-4 text-sm">
          <a href="/docs" className="font-medium text-accent-foreground hover:underline">
            Read the Vigil docs
          </a>
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <h2 className="text-2xl font-bold text-foreground">Guides</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {guides.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="font-medium text-accent-foreground hover:underline">
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="waitlist" className="mx-auto max-w-lg px-6 pb-24">
        <div className="rounded-2xl border border-border-themed bg-surface p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-foreground">Waitlist</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            We keep this list until the app is built and Shopify has approved it. Then we invite people from the list.
          </p>
          <WaitlistForm product="vigil" />
        </div>
      </section>
    </>
  );
}
