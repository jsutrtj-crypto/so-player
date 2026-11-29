import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { privacyPolicy } from "@/data/privacy";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/privacy-policy")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: `Privacy Policy — ${siteConfig.searchName}` },
      {
        name: "description",
        content: `Read how the ${siteConfig.searchName} video platform website and APK download handle information and external services.`,
      },
      { property: "og:title", content: `Privacy Policy — ${siteConfig.searchName}` },
      {
        property: "og:description",
        content: `Privacy information for the ${siteConfig.searchName} website, APK download and external services.`,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteConfig.url}/privacy-policy` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${siteConfig.url}/privacy-policy` }],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header currentPage="privacy-policy" />
      <main>
        <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-sm font-bold uppercase text-primary">{siteConfig.name}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: {privacyPolicy.lastUpdated}
          </p>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Understand what happens when you browse this website, sign in, download an APK or contact support. Android-app data practices are listed separately below because they have not yet been confirmed.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
            <nav aria-label="Privacy topics" className="self-start border-l-2 border-primary pl-4 lg:sticky lg:top-24">
              <p className="mb-3 text-xs font-bold uppercase text-muted-foreground">On this page</p>
              <ol className="space-y-3">{privacyPolicy.sections.map((section, index) => <li key={section.title}><a href={`#privacy-${index + 1}`} className="text-sm font-semibold transition-colors hover:text-primary">{section.title}</a></li>)}</ol>
            </nav>
            <div className="divide-y border-y">
              {privacyPolicy.sections.map((section, index) => (
                <section id={`privacy-${index + 1}`} key={section.title} className="py-6 sm:py-8">
                  <span className="text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 font-display text-xl font-bold">{section.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{section.body}</p>
                </section>
              ))}
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Lovable collects visitor analytics for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">Lovable's privacy policy</a> explains how it handles this information. Privacy requirements differ by country; this page is a description of current website behavior, not a legal compliance certification.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="outline"><Link to="/terms">Terms of Use</Link></Button>
            <Button asChild variant="outline"><Link to="/download-safety">Download Safety</Link></Button>
          </div>

          <section className="mt-8 border-y py-6">
            <h2 className="font-display text-lg font-bold">Contact</h2>
            {privacyPolicy.contactEmail ? (
              <p className="mt-2 text-muted-foreground">
                Privacy questions: <a className="font-semibold text-primary underline" href={`mailto:${privacyPolicy.contactEmail}`}>{privacyPolicy.contactEmail}</a>
              </p>
            ) : (
              <p className="mt-2 text-muted-foreground">
                A privacy contact email has not been provided for publication yet.
              </p>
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