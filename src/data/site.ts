export const siteConfig = {
  name: "SO PLAYER",
  searchName: "SK SO PLAYER",
  searchTitle: "SK SO PLAYER — Ad-Free Video, Music & Watermark-Free Downloader APK",
  searchDescription:
    "Download So Player APK for Android — Stream 4K HDR videos, Shorts & synced music without trackers, skip sponsors with SponsorBlock, and download videos in 240p–4K MP4, MP3/M4A & 100% watermark-free from TikTok, CapCut, Snapchat, Likee, Facebook & Instagram in 2 easy taps.",
  url: "https://so-player.lovable.app",
  tagline: "Your Entertainment, One Player.",
  description:
    "So Player is a fast, privacy-first Android & Android TV media hub. Stream up to 4K HDR, enjoy Shorts and synced music lyrics with a pro equalizer, skip sponsors automatically, and download videos, MP3/M4A audio and HD covers—100% watermark-free from TikTok, CapCut, Snapchat and Likee—in two taps, with zero external trackers.",
  copyright: "© 2026 SO PLAYER. All rights reserved.",
};

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Screenshots", href: "#screenshots" },
  { label: "Download", href: "#download" },
  { label: "Version History", href: "#versions" },
];

export const legalLinks = [
  { label: "About", href: "/about" },
  { label: "App Details", href: "/app-details" },
  { label: "Services", href: "/services" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Download Safety", href: "/download-safety" },
] as const;

/**
 * Social media links. Leave a URL empty until the real profile exists —
 * empty entries are not rendered as links anywhere on the site.
 */
export const socialLinks = [
  { label: "YouTube", icon: "youtube" as const, url: "" },
  { label: "Facebook", icon: "facebook" as const, url: "" },
  { label: "Instagram", icon: "instagram" as const, url: "" },
  { label: "X (Twitter)", icon: "twitter" as const, url: "" },
];
