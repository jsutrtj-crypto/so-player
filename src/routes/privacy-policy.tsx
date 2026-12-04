import { createFileRoute, Link } from "@tanstack/react-router";
import { Ban, CircleCheck, Scale, ShieldCheck, type LucideIcon } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { privacyPolicy } from "@/data/privacy";
import { policyGroups, privacyHighlights, type PolicyGroup } from "@/data/privacy-policy-content";
import { usageRules } from "@/data/legal";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

const pageTitle = `Privacy Policy — ${siteConfig.searchName}`;
const pageDescription =
  "How the So Player app and the SK SO PLAYER website handle information: what the app works with, what you can do, the limits, and your privacy controls.";

export const Route = createFileRoute("/privacy-policy")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteConfig.url}/privacy-policy` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${siteConfig.url}/privacy-policy` }],
  }),
  component: PrivacyPolicyPage,
});

const usageGroup = {
  id: "usage",
  label: "Part 2",
  title: "What you can do, the limits and what happens beyond them",
  intro:
    "So Player is for watching and for saving media you are allowed to keep. These rules protect you and the people who create what you watch.",
};

const usagePanels: { key: keyof typeof usageRules; title: string; icon: LucideIcon }[] = [
  { key: "allowed", title: "What you can do", icon: CircleCheck },
  { key: "limits", title: "Where the limits are", icon: Ban },
  { key: "consequences", title: "What happens beyond the limits", icon: Scale },
];

const appGroup = policyGroups.find((group) => group.id === "app");
const websiteGroup = policyGroups.find((group) => group.id === "website");

function GroupHeading({ id, label, title, intro }: { id: string; label: string; title: string; intro: string }) {
  return (
    <header id={id} className="scroll-mt-28">
      <p className="text-xs font-bold uppercase text-primary">{label}</p>
      <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">{title}</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">{intro}</p>
    </header>
  );
}

function PolicyGroupBlock({ group }: { group: PolicyGroup }) {
  return (
    <section aria-label={group.title}>
      <GroupHeading id={group.id} label={group.label} title={group.title} intro={group.intro} />
      <div className="mt-6 divide-y border-y">
        {group.sections.map((section, index) => (
          <section id={section.id} key={section.id} className="scroll-mt-28 py-6 sm:py-8">
            <span className="text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 font-display text-xl font-bold">{section.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{section.body}</p>
            {section.points ? (
              <ul className="mt-4 space-y-2.5">
                {section.points.map((point) => (
                  <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 leading-relaxed text-muted-foreground">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.note ? (
              <p className="mt-4 border-l-2 border-primary pl-4 text-sm leading-relaxed text-foreground">{section.note}</p>
            ) : null}
          </section>
        ))}
      </div>
    </section>
  );
}

function PrivacyPolicyPage() {
  const tocGroups: { id: string; title: string; sections: { id: string; title: string }[] }[] = [
    ...(appGroup ? [appGroup] : []),
    { ...usageGroup, sections: [] },
    ...(websiteGroup ? [websiteGroup] : []),
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header currentPage="privacy-policy" />
      <main>
        <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="flex items-center gap-2 text-sm font-bold uppercase text-primary">
            <ShieldCheck className="size-4" aria-hidden="true" />
            {siteConfig.name}
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: {privacyPolicy.lastUpdated}</p>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Understand what happens when you watch and download with the So Player app, and when you browse this website, sign in, download an APK or contact support. It also sets out what you can do with the app, where the limits are and what happens beyond them.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Privacy at a glance">
            {privacyHighlights.map((item) => (
              <li key={item.title} className="premium-panel rounded-2xl p-5">
                <h2 className="font-display text-base font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
            <nav aria-label="Privacy topics" className="self-start border-l-2 border-primary pl-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh_-_7rem)] lg:overflow-y-auto">
              <p className="mb-3 text-xs font-bold uppercase text-muted-foreground">On this page</p>
              <ol className="space-y-4">
                {tocGroups.map((group) => (
                  <li key={group.id}>
                    <a href={`#${group.id}`} className="text-sm font-bold transition-colors hover:text-primary">{group.title}</a>
                    {group.sections.length > 0 ? (
                      <ol className="mt-2 hidden space-y-2 lg:block">
                        {group.sections.map((section) => (
                          <li key={section.id}>
                            <a href={`#${section.id}`} className="text-sm text-muted-foreground transition-colors hover:text-primary">{section.title}</a>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-14">
              {appGroup ? <PolicyGroupBlock group={appGroup} /> : null}

              <section aria-label={usageGroup.title}>
                <GroupHeading {...usageGroup} />
                <div className="mt-6 grid gap-4">
                  {usagePanels.map(({ key, title, icon: Icon }) => (
                    <div key={key} className="premium-panel rounded-2xl p-5 sm:p-6">
                      <h3 className="flex items-center gap-2.5 font-display text-lg font-bold">
                        <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                        {title}
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {usageRules[key].map((rule) => (
                          <li key={rule} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 leading-relaxed text-muted-foreground">
                            <span aria-hidden="true" className="mt-2.5 size-1.5 rounded-full bg-primary" />
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  The full website terms are in the <Link to="/terms" className="font-semibold text-primary underline">Terms of Use</Link>.
                </p>
              </section>

              {websiteGroup ? <PolicyGroupBlock group={websiteGroup} /> : null}
            </div>
          </div>

          <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
            Lovable collects visitor analytics for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">Lovable's privacy policy</a> explains how it handles this information. Privacy requirements differ by country; this page is a description of current behavior, not a legal compliance certification.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="outline"><Link to="/terms">Terms of Use</Link></Button>
            <Button asChild variant="outline"><Link to="/download-safety">Download Safety</Link></Button>
          </div>

          <section className="mt-8 border-y py-6">
            <h2 className="font-display text-lg font-bold">Contact</h2>
            {privacyPolicy.contactEmail ? (
              <p className="mt-2 text-muted-foreground">
                Privacy questions: <a className="break-all font-semibold text-primary underline" href={`mailto:${privacyPolicy.contactEmail}`}>{privacyPolicy.contactEmail}</a>
              </p>
            ) : (
              <p className="mt-2 text-muted-foreground">A privacy contact email has not been provided for publication yet.</p>
            )}
          </section>

          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            To learn about SO PLAYER features, visit the <Link to="/services" className="font-semibold text-primary underline">Services page</Link>.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
