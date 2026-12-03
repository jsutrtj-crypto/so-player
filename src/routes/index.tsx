import { WaveHeadings } from "@/components/WaveHeadings";
import { PageEffects } from "@/components/PageEffects";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { VideoDownloadGuide } from "@/components/VideoDownloadGuide";
import { Features } from "@/components/Features";
import { DownloadSection } from "@/components/DownloadSection";
import { InstallGuide } from "@/components/InstallGuide";
import { Footer } from "@/components/Footer";
import { MoreSections } from "@/components/MoreSections";
import { TrustStrip } from "@/components/TrustStrip";
import { siteConfig } from "@/data/site";
import { PlatformDownloads } from "@/components/PlatformDownloads";
import { AboutApp, aboutFaq } from "@/components/AboutApp";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { searchFeatureList } from "@/data/app-profile";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: siteConfig.searchTitle },
      {
        name: "description",
        content:
          siteConfig.searchDescription,
      },
      { property: "og:title", content: siteConfig.searchTitle },
      {
        property: "og:description",
        content:
          siteConfig.searchDescription,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteConfig.url },
      { property: "og:site_name", content: siteConfig.searchName },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: siteConfig.url }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, name: siteConfig.searchName, alternateName: siteConfig.name, url: siteConfig.url, description: siteConfig.searchDescription },
          { "@type": "SoftwareApplication", name: siteConfig.searchName, alternateName: siteConfig.name, operatingSystem: "Android, Android TV", applicationCategory: "MultimediaApplication", url: siteConfig.url, description: siteConfig.searchDescription, featureList: searchFeatureList, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
          { "@type": "FAQPage", mainEntity: aboutFaq.map((f) => ({ "@type": "Question", name: f.q.en, acceptedAnswer: { "@type": "Answer", text: f.a.en } })) },
        ],
      }),
    }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header homePage />
      <main>
        <Hero />
        <TrustStrip />
        <ScreenshotGallery />
        <VideoDownloadGuide />
        <Features />
        <FeatureShowcase />
        <DownloadSection />
        <InstallGuide />
        <PlatformDownloads />
        <MoreSections />
        <AboutApp />
        <WaveHeadings />
        <PageEffects />
      </main>
      <Footer />
    </div>
  );
}
