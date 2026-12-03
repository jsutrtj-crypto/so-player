import { Bookmark, Clapperboard, Music2, SquarePlay, UsersRound } from "lucide-react";

export const features = [
  {
    icon: Clapperboard,
    tone: "video" as const,
    title: "Movies & Shows",
    description: "Stream from 144p up to 4K HDR with chapters, PiP and SponsorBlock auto-skip.",
  },
  {
    icon: Music2,
    tone: "music" as const,
    title: "Music",
    description: "Synced lyrics, AutoEq equalizer, song recognition and MP3/M4A saves.",
  },
  {
    icon: SquarePlay,
    tone: "shorts" as const,
    title: "Shorts",
    description: "Instant vertical pager with per-Short quality and one-tap downloads.",
  },
  {
    icon: UsersRound,
    tone: "brand" as const,
    title: "Subscriptions",
    description: "A smart home feed built from your channels, with Continue Watching.",
  },
  {
    icon: Bookmark,
    tone: "library" as const,
    title: "Personal Library",
    description: "History, downloads, playlists, multi-profile and cross-device sync.",
  },
];
