import { Bookmark, Clapperboard, Music2, SquarePlay, UsersRound, Download, Film, Gauge, Globe2, Headphones, Layers, Share2, PlayCircle } from "lucide-react";

export const features = [
  {
    icon: Clapperboard,
    tone: "video" as const,
    title: "Movies & Shows",
    description: "Watch the latest movies, web series and more.",
  },
  {
    icon: Music2,
    tone: "music" as const,
    title: "Music",
    description: "Discover and enjoy trending music and charts.",
  },
  {
    icon: SquarePlay,
    tone: "shorts" as const,
    title: "Shorts",
    description: "Short videos, big entertainment.",
  },
  {
    icon: UsersRound,
    tone: "brand" as const,
    title: "Subscriptions",
    description: "Follow your favourite channels and creators.",
  },
  {
    icon: Bookmark,
    tone: "library" as const,
    title: "Personal Library",
    description: "Manage your history, downloads and playlists.",
  },
];

export const appDetailFeatures = [
  { icon: PlayCircle, t: "Ad-free video viewing", d: "The owner describes SO PLAYER as offering video viewing without advertising interruptions. Explore videos, music and shorts in the app's player. Content availability still depends on the source." },
  { icon: Download, t: "Download videos from many platforms", d: "Save supported videos from YouTube, Facebook, Instagram, TikTok and other sites straight to your phone. Share a link to SO PLAYER and review the available formats." },
  { icon: Music2, t: "Keep the music or the whole video", d: "Choose a video format to keep the picture and sound, or select MP3 / audio to save only the sound. Available audio formats depend on the source. Save only content you have permission to download." },
  { icon: Gauge, t: "Choose your quality", d: "The supplied download screenshots show 480p, 720p and 1080p options. Choose from the qualities available for your link, balancing picture detail and file size; not every link offers every resolution." },
  { icon: Film, t: "Movies, shows & shorts", d: "The Home screen groups featured videos and entertainment categories, while Shorts presents vertical videos with reactions and sharing. Open a video to see playback, comments and related recommendations." },
  { icon: Headphones, t: "Music charts & artists", d: "The Music screen brings together top songs, trending charts and artist collections. Browse a collection, choose a track and move between music and video from the app." },
  { icon: Layers, t: "Personal library", d: "The Library brings watch history, downloads and playlists together. Return to a video you watched earlier, browse saved files or open your account and settings options." },
  { icon: Globe2, t: "Browse and save", d: "Open a supported video in SO PLAYER's built-in browser, choose the So_Player option, then review the video and audio formats available for that source." },
  { icon: Share2, t: "Share-to-download", d: "For a supported link, tap Share and choose Download with So_Player. Review the available formats before saving. Support depends on the source and its access rules." },
];