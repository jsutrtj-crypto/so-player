import { Download, LayoutGrid, MonitorPlay, Music2, Share2, Sparkles, SquarePlay, type LucideIcon } from "lucide-react";

/**
 * Owner-supplied description of the SO PLAYER Android app.
 * Every page that describes the app's features reads from here.
 */
export const appProfile = {
  fullName: "So Player (So_Player) — Ad-Free Video & Music Player, Shorts Streamer, and 100% Watermark-Free Social Downloader for Android & Android TV",
  shortName: "Ad-Free Video & Music Player, Shorts Streamer & Watermark-Free Downloader",
  intro:
    "So Player is a fast, privacy-first Android & Android TV media hub built 100% with Kotlin and Jetpack Compose. Enjoy intelligent video feeds, high-resolution streaming up to 4K HDR, synced music lyrics, a pro equalizer, and two-step, watermark-free downloads from popular social platforms—all in one lightweight app with zero external trackers.",
  platforms: "Android & Android TV",
  builtWith: "Kotlin & Jetpack Compose",
  maxQuality: "2160p (4K) HDR",
};

export type FeatureTone = "brand" | "music" | "video" | "shorts" | "library";

export interface FeatureGroup {
  id: string;
  icon: LucideIcon;
  tone: FeatureTone;
  title: string;
  summary: string;
  points: string[];
}

export const featureGroups: FeatureGroup[] = [
  {
    id: "home-feed",
    icon: LayoutGrid,
    tone: "brand",
    title: "Smart Personalized Home Feed",
    summary: "Adaptive discovery engine blending your subscriptions, channel memory, and related watch-graph picks.",
    points: [
      "Continue Watching shelf",
      "Inline Shorts shelf",
      "Topic / interest filter chips",
      "Grid or list layouts",
      "Silent card auto-preview",
      "DeArrow clean titles & thumbnails",
      "Deep Flow focus mode",
    ],
  },
  {
    id: "video-player",
    icon: MonitorPlay,
    tone: "video",
    title: "Pro Video Player Experience",
    summary: "Stream from 144p up to 1080p HD, 1440p (2K) and 2160p (4K) HDR with AV1, VP9 and H.264 codec control.",
    points: [
      "Multi-language audio tracks",
      "Ambient Glass dynamic lighting",
      "Swipe brightness / volume gestures",
      "Long-press 2x+ speed boost",
      "Built-in SponsorBlock auto-skip",
      "Return YouTube Dislike",
      "Interactive Chapters & clickable Transcripts",
      "Comments & Live Chat",
      "Personal timestamped Video Notes",
      "Picture-in-Picture (PiP) & background audio",
      "Playlist queue & Sleep Timer",
    ],
  },
  {
    id: "shorts",
    icon: SquarePlay,
    tone: "shorts",
    title: "Fast Vertical Shorts Player",
    summary: "Pre-pooled vertical pager for instant playback, with separate Wi-Fi & Cellular quality defaults.",
    points: [
      "Per-Short resolution, codec, speed & audio selectors",
      "Comments & bookmarks",
      "Picture-in-Picture (PiP)",
      "One-tap Short downloads",
    ],
  },
  {
    id: "download-formats",
    icon: Download,
    tone: "library",
    title: "Flexible Video, Audio & Photo Download Formats",
    summary: "In-app video downloads from 240p to 2160p (4K), plus social formats auto-muxed with built-in FFmpeg.",
    points: [
      "240p, 360p, 480p, 720p, 1080p, 1440p (2K) & 2160p (4K)",
      "H.264 / VP9 / AV1 options",
      "Multi-audio & subtitle selection",
      "M4A / Opus audio-only tracks",
      "Full-playlist batch download",
      "Social: Fast M4A, Classic MP3, 240p–2160p (4K) MP4",
      "HD Cover Photos (.jpg, .png, .webp) with multi-slide carousel selection",
    ],
  },
  {
    id: "share-to-download",
    icon: Share2,
    tone: "brand",
    title: "2-Step Share-to-Download Floating Sheet",
    summary: "Tap Share → Download with So_Player from any app—a translucent floating More formats sheet opens right over the source app.",
    points: [
      "Choose your format and tap Download",
      "Optional “Remember my choice”",
      "Open in Browser to capture protected media automatically",
      "Built-in browser sniffer",
    ],
  },
  {
    id: "watermark-free",
    icon: Sparkles,
    tone: "shorts",
    title: "100% Watermark-Free Social Downloader",
    summary: "Dedicated multi-engine extractors for TikTok, CapCut, Snapchat (Spotlight / Stories) and Likee.",
    points: [
      "HD No Watermark videos",
      "Clean audio",
      "HD covers",
      "Also YouTube, Facebook, Instagram, Threads, X (Twitter), Reddit, Pinterest & Vimeo",
    ],
  },
  {
    id: "music",
    icon: Music2,
    tone: "music",
    title: "Music, Equalizer & Extras",
    summary: "A dedicated Music experience with synced, translated and romanized lyrics.",
    points: [
      "AutoEq Audio Equalizer",
      "Song Recognition",
      "Local Media Player",
      "Custom themes",
      "Multi-profile support",
      "Cross-device sync",
      "Home-screen playlist widgets",
    ],
  },
];

export const watermarkFreeSources = ["TikTok", "CapCut", "Snapchat", "Likee"];
export const otherSources = ["YouTube", "Facebook", "Instagram", "Threads", "X (Twitter)", "Reddit", "Pinterest", "Vimeo"];
export const downloadFormats = ["240p", "360p", "480p", "720p", "1080p", "1440p (2K)", "2160p (4K)", "MP4", "MP3", "M4A", "Opus", "JPG · PNG · WEBP covers"];

export const highlightStats = [
  { value: "4K HDR", label: "Streaming up to 2160p" },
  { value: "2 taps", label: "Share-to-download" },
  { value: "100%", label: "Watermark-free on TikTok, CapCut, Snapchat & Likee" },
  { value: "0", label: "External trackers" },
];

/** Short feature names for search engines (structured data and llms.txt). */
export const searchFeatureList = [
  "Ad-free video and music player",
  "4K HDR streaming with AV1, VP9 and H.264",
  "SponsorBlock auto-skip and Return YouTube Dislike",
  "Fast vertical Shorts player",
  "Video downloads from 240p to 2160p (4K)",
  "MP3, M4A and Opus audio downloads",
  "Watermark-free TikTok, CapCut, Snapchat and Likee downloads",
  "YouTube, Facebook, Instagram, Threads, X, Reddit, Pinterest and Vimeo downloads",
  "2-step share-to-download floating sheet",
  "Synced lyrics, AutoEq equalizer and song recognition",
  "Picture-in-Picture, background audio and sleep timer",
  "Zero external trackers",
];
