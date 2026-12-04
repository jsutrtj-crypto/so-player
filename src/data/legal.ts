export interface LegalSection {
  title: string;
  body: string;
}

export const termsSections: LegalSection[] = [
  { title: "About this website", body: "SK SO PLAYER is the website for the SO PLAYER Android app. It provides app information, original screenshots, guides and owner-supplied APK files. Browsing and APK downloads are free and do not require sign-in. These terms cover the website and its download guides." },
  { title: "Your content and permissions", body: "Only download or share content you own or have permission to use. Respect copyright, creator rights, applicable laws and the terms of the source platform. A download option does not grant permission to copy or redistribute a video or song. Do not use the service to bypass paid access, digital rights protection or restrictions on private content." },
  { title: "Independent platform names", body: "YouTube, Facebook, Instagram and TikTok are mentioned to describe supported workflows. Their names and trademarks belong to their respective owners. This website does not claim that these platforms sponsor, endorse or operate SO PLAYER." },
  { title: "APK downloads and installation", body: "APK files come from the app owner. The website may deliver a file through a temporary storage link or an original Drive source. You control whether to download, scan, install and grant permissions. A website cannot silently install an app on your phone. Compatibility, available formats and source access can vary." },
  { title: "External websites and availability", body: "External downloader links lead to independent services. Their content, availability and privacy practices are not controlled by this website. Features may change when source platforms change. The website does not promise uninterrupted access or that every video can be downloaded." },
  { title: "If these terms are not followed", body: "You are responsible for how you use what you watch and save. Creators and rights holders can ask for content to be removed and can take legal action for copyright infringement. Source platforms can limit or block access that breaks their terms. We may decline support and close a website sign-in account that is used to misuse this website. The Privacy Policy lists what you can do, the limits and what happens beyond them." },
  { title: "Privacy and support", body: "Read the Privacy Policy for website sign-in, file delivery and visitor analytics information. For questions, app concerns, account requests or copyright concerns, email the support address shown below. Include the relevant page or content link and enough detail to investigate; do not send passwords or sensitive documents." },
];

export const safetySections: LegalSection[] = [
  { title: "Start with the original file", body: "Use this website's Download APK button and check the version shown before downloading. The latest file and earlier releases have separate selections. A complete file should not be empty; if a download fails or the file is incomplete, delete it and try again rather than installing it." },
  { title: "Keep Android protection enabled", body: "Let Google Play Protect check the APK and follow Android's warning messages. Do not disable scanning to bypass a warning. If a risk is reported, stop installation and contact support. An original file or a passed scan is not a guarantee that an app is free of every risk." },
  { title: "Review installation and permissions", body: "After the download finishes, open the APK from your phone's downloads and review Android's installation prompt. Only allow installation from a source you trust. Review app permissions and grant access only when needed. Menu names and installation steps vary by Android version and device." },
  { title: "When installation fails", body: "Check that the download completed, your phone has enough free space and your Android version is compatible. Android may reject an update if its signature differs from the installed app. Do not uninstall an existing app without considering the possible loss of its local data. Contact support with the version and error message." },
  { title: "Download responsibly", body: "Only save videos and audio when you have permission and the source platform allows it. Quality and format options depend on the source. External download services have their own terms, so review them before sharing a link or personal information." },
];
/** What the app may be used for, its limits and what follows when the limits are crossed. Shown on the Privacy Policy page. */
export const usageRules = {
  allowed: [
    "Watch public videos, Shorts and music for your own personal use",
    "Use the player features: quality selection, background play, Picture-in-Picture, chapters, transcripts, lyrics and notes",
    "Save videos, audio and images that you own, that you have permission to save, or that are offered under a licence allowing downloads",
    "Keep saved files on your own devices for personal, offline viewing",
    "Share the original link to a video with other people",
  ],
  limits: [
    "Re-uploading, selling, broadcasting or publicly sharing other people's videos, music or images without permission",
    "Presenting someone else's work as your own, including after saving a copy without a watermark",
    "Saving private, paid, members-only or rights-protected content, or getting around technical protection",
    "Using the app to harass anyone or to collect other people's personal information",
    "Bulk or automated downloading for commercial use",
    "Modifying the APK or sharing altered copies as the official So Player",
  ],
  consequences: [
    "You are responsible for how you use what you watch and save. A download option in the app is not permission from the creator.",
    "Creators and rights holders can ask for content to be removed and can take legal action for copyright infringement under the laws that apply to you.",
    "Source platforms can limit, block or close accounts and connections that break their terms. So Player cannot reverse their decisions.",
    "We may decline support, and we may close a website sign-in account that is used to misuse this website.",
    "Rights holders can report a concern to the support address. We review each report.",
    "Features that depend on a platform can stop working when that platform changes its rules or technology.",
  ],
};
