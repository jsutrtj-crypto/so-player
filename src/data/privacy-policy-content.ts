/**
 * Full Privacy Policy text. Imported only by the Privacy Policy page so other pages stay light.
 * App statements come from the owner's description; anything the owner has not confirmed is stated as not yet confirmed.
 */
export interface PolicySection {
  id: string;
  title: string;
  body: string;
  points?: string[];
  note?: string;
}

export interface PolicyGroup {
  id: string;
  label: string;
  title: string;
  intro: string;
  sections: PolicySection[];
}

export const privacyHighlights = [
  { title: "A player, not a publishing platform", body: "So Player plays and saves media. The app has no video upload or channel feature." },
  { title: "Zero external trackers", body: "The developer states that the app is privacy-first and contains no external trackers." },
  { title: "Your downloads stay with you", body: "Files you save are written to your own device's storage, where you can delete them at any time." },
  { title: "You stay in control", body: "Android asks before the app uses protected features, and you can remove the app's saved data whenever you like." },
];

export const policyGroups: PolicyGroup[] = [
  {
    id: "app",
    label: "Part 1",
    title: "The So Player app",
    intro: "How information is handled when you watch, listen and download with So Player on Android and Android TV.",
    sections: [
      {
        id: "scope",
        title: "What this policy covers",
        body: "This policy explains how information is handled when you use the So Player app and when you visit this website. So Player is a player and downloader: it shows videos, Shorts and music that are hosted on other platforms and lets you save supported media. Unlike a video-sharing platform, the app has no video upload, channel creation or publishing feature, so rules written for people who publish videos do not apply here. This page describes what the developer has confirmed. Where a detail has not been confirmed yet, it says so instead of guessing.",
      },
      {
        id: "app-information",
        title: "Information the app works with",
        body: "So Player's features depend on information about how you use the app. Depending on the features you use, that includes:",
        points: [
          "Subscriptions and channel memory, used to build your home feed",
          "Watch activity, such as what you were watching and where you stopped, used for Continue Watching and related picks",
          "Bookmarks, playlists, the play queue and your timestamped video notes",
          "Links you share to the app or open in its built-in browser, so it can find the media you want to save",
          "Your settings: quality and codec defaults, themes, equalizer, profiles and “Remember my choice”",
          "Files you download and local media you open in the player",
        ],
        note: "The developer has not yet published whether each of these is kept only on your device or also on a server. This section will be updated when that is confirmed.",
      },
      {
        id: "app-use",
        title: "How this information is used",
        body: "This information runs the features you choose: recommending and resuming videos, remembering your preferences, preparing downloads in the format you pick and keeping your library organised. The developer describes the app as ad-free and privacy-first, with zero external trackers.",
      },
      {
        id: "platforms",
        title: "Videos, music and other platforms",
        body: "So Player does not host videos. To play or save a video, the app requests it from the platform where it is published, such as YouTube, TikTok, Facebook or Instagram. That platform receives the technical information every network request carries, for example your IP address and the video being requested, and handles it under its own privacy policy. So Player does not control how those platforms use that information. Comments and live chat shown in the player come from the source platform.",
      },
      {
        id: "community-features",
        title: "Community-powered features",
        body: "Some features are named after independent projects: SponsorBlock, Return YouTube Dislike and DeArrow. They take segment, rating and title information from those projects, which generally means a request about the video you are watching reaches them when the feature is used. Lyrics and song recognition also look a song up with an outside source. Each of these services works under its own terms. The complete list of providers has not been published for this policy yet.",
      },
      {
        id: "downloads",
        title: "Downloads and files on your device",
        body: "Videos, audio and cover images you download are saved to your own device's storage. They stay there until you delete them, and other apps on your device that are allowed to read media can open them. This website does not receive the files you download in the app. You are responsible for what you save and share.",
      },
      {
        id: "sync",
        title: "Profiles and sync",
        body: "Multi-profile support keeps separate libraries on one device. Cross-device sync copies your library between your devices. How sync data is stored and protected has not been described for this policy yet, so use sync only when you are comfortable with that.",
      },
      {
        id: "permissions",
        title: "Permissions on your device",
        body: "Android asks for your approval before the app can use protected features, for example saving files or showing notifications. Grant only what the feature you want needs. You can review and withdraw permissions at any time in Android settings; some features stop working without them.",
      },
      {
        id: "controls",
        title: "Your privacy controls",
        body: "You decide what stays on your device and what the app may access:",
        points: [
          "Remove the app's saved data by clearing its storage in Android settings or by uninstalling it",
          "Delete downloaded files from your device's folders; they stay until you remove them",
          "Change or withdraw permissions in Android settings",
          "Manage your activity on a source platform in that platform's own settings",
          "Email support to ask what is held about you or to request deletion",
        ],
      },
      {
        id: "children",
        title: "Children and families",
        body: "So Player shows content from other platforms, and each platform sets its own age rules. The developer's feature list does not include a separate children's mode, so parents and guardians should supervise younger viewers. This website does not knowingly ask children for personal information.",
      },
      {
        id: "security",
        title: "Keeping things secure",
        body: "This website and its APK downloads are delivered over encrypted connections, and downloads from our file storage use temporary links. No online service can promise perfect security. Keep Android and Google Play Protect up to date, and download the app only from this website's Download APK button.",
      },
    ],
  },
  {
    id: "website",
    label: "Part 3",
    title: "This website",
    intro: "What happens when you browse the site, sign in, download an APK or contact support.",
    sections: [
      {
        id: "website-information",
        title: "Information on this website",
        body: "Browsing and APK downloads do not require an account. Optional Google sign-in processes your Google identity, including email and basic account information, through Google and Lovable Cloud to create and maintain your website account. This website does not create a separate profile or store account preferences.",
      },
      {
        id: "apk-delivery",
        title: "Downloading the APK",
        body: "The latest uploaded APK and some older releases are delivered from the website's private file storage using temporary download links. Other older releases are retrieved from the owner's original Google Drive files without opening a Drive page. Lovable Cloud and, for Drive-hosted releases, Google process technical requests needed to deliver the file. Installation is controlled by Android and requires your approval.",
      },
      {
        id: "analytics",
        title: "Cookie-free visitor analytics",
        body: "We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you. Lovable's analytics stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors. It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, clicks and errors. Detailed data is kept for 90 days and daily summaries for a year.",
      },
      {
        id: "cookies",
        title: "Cookies and browser storage",
        body: "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days. If you sign in with Google, a sign-in session is stored in your browser so you can stay signed in; signing out clears that session.",
      },
      {
        id: "external-services",
        title: "External services and links",
        body: "The website loads Manrope fonts from Google Fonts, which receives the network request and related technical information. External downloader links open independent websites; those services operate under their own privacy terms. We do not control their tracking, content or availability. No advertising pixels or embedded third-party video players are currently included in the website code.",
      },
      {
        id: "support",
        title: "Support and account requests",
        body: "If you email support, we receive your email address and message to respond to your request. Contact support to request account deletion or ask about information held for sign-in. Google also processes sign-in information under its own privacy terms.",
      },
      {
        id: "choices",
        title: "Your choices",
        body: "You can browse this website without submitting personal information. Downloading and installing the APK and signing in with Google are optional.",
      },
      {
        id: "changes",
        title: "Changes to this policy",
        body: "When this policy changes, the date at the top of the page changes with it. New details about the app's data handling are added here as the developer confirms them.",
      },
    ],
  },
];

/** Every anchor on the Privacy Policy page, in reading order. */
export const policyAnchorIds = [
  ...policyGroups.flatMap((group) => [group.id, ...group.sections.map((section) => section.id)]),
  "usage",
];
