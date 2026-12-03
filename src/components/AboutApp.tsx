import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Download, Facebook, Instagram, Music2, PlayCircle, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EntertainmentIcon } from "@/components/EntertainmentIcon";
import { appScreenshots } from "@/data/screenshots";
import { siteConfig } from "@/data/site";

type Lang = "en" | "bn";
type T = Record<Lang, string>;

const copy = {
  en: { eyebrow: "About SK SO PLAYER", title: "One app to watch, play and download", intro: siteConfig.description, faq: "Frequently asked questions" },
  bn: { eyebrow: "SK SO PLAYER সম্পর্কে", title: "দেখা, শোনা আর ডাউনলোড—এক অ্যাপে", intro: "So Player একটি দ্রুত, প্রাইভেসি-প্রথম Android ও Android TV মিডিয়া অ্যাপ। 4K HDR পর্যন্ত ভিডিও, শর্টস আর লিরিক্সসহ গান উপভোগ করুন, SponsorBlock দিয়ে স্পনসর অংশ বাদ দিন, আর TikTok, CapCut, Snapchat ও Likee থেকে ১০০% ওয়াটারমার্ক ছাড়া ভিডিও, MP3/M4A অডিও ও HD কভার মাত্র দুই ট্যাপে ডাউনলোড করুন—কোনো বাইরের ট্র্যাকার ছাড়াই।", faq: "সাধারণ প্রশ্ন" },
};

const items: { icon: typeof Youtube; tone: "brand" | "music" | "video" | "shorts"; title: T; text: T }[] = [
  { icon: Youtube, tone: "brand", title: { en: "Ad-free 4K HDR player", bn: "বিজ্ঞাপন ছাড়া 4K HDR প্লেয়ার" }, text: { en: "Stream from 144p to 2160p (4K) HDR with SponsorBlock auto-skip, chapters, PiP and background audio.", bn: "144p থেকে 2160p (4K) HDR পর্যন্ত দেখুন; SponsorBlock নিজে থেকেই স্পনসর অংশ বাদ দেয়, সাথে চ্যাপ্টার, PiP ও ব্যাকগ্রাউন্ডে শোনা।" } },
  { icon: Facebook, tone: "video", title: { en: "2-tap social downloads", bn: "২ ট্যাপে সোশ্যাল ডাউনলোড" }, text: { en: "Share → Download with So_Player from YouTube, Facebook, Instagram, Threads, X, Reddit, Pinterest or Vimeo.", bn: "YouTube, Facebook, Instagram, Threads, X, Reddit, Pinterest বা Vimeo থেকে Share → Download with So_Player চাপুন।" } },
  { icon: Instagram, tone: "shorts", title: { en: "100% watermark-free", bn: "১০০% ওয়াটারমার্ক ছাড়া" }, text: { en: "HD no-watermark videos, clean audio and HD covers from TikTok, CapCut, Snapchat and Likee.", bn: "TikTok, CapCut, Snapchat ও Likee থেকে ওয়াটারমার্ক ছাড়া HD ভিডিও, পরিষ্কার অডিও ও HD কভার।" } },
  { icon: Music2, tone: "music", title: { en: "Music, lyrics & equalizer", bn: "গান, লিরিক্স ও ইকুয়ালাইজার" }, text: { en: "Synced, translated and romanized lyrics, AutoEq equalizer, song recognition and MP3 / M4A / Opus saves.", bn: "গানের সাথে মিলিয়ে লিরিক্স (অনুবাদসহ), AutoEq ইকুয়ালাইজার, গান চেনা, আর MP3 / M4A / Opus সেভ।" } },
  { icon: Download, tone: "brand", title: { en: "240p to 4K downloads", bn: "240p থেকে 4K ডাউনলোড" }, text: { en: "Pick 240p–2160p MP4 with H.264, VP9 or AV1, subtitles, multi-audio, or a whole playlist at once.", bn: "H.264, VP9 বা AV1-এ 240p–2160p MP4, সাবটাইটেল, একাধিক অডিও, বা পুরো প্লেলিস্ট একসাথে।" } },
  { icon: PlayCircle, tone: "video", title: { en: "Privacy-first & free", bn: "প্রাইভেসি আগে, আর ফ্রি" }, text: { en: "Zero external trackers, Android & Android TV support, and a free official APK from this website.", bn: "কোনো বাইরের ট্র্যাকার নেই, Android ও Android TV-তে চলে, আর এই ওয়েবসাইট থেকে ফ্রি অফিসিয়াল APK।" } },
];

export const aboutFaq: { q: T; a: T }[] = [
  { q: { en: "What is SK SO PLAYER?", bn: "SK SO PLAYER কী?" }, a: { en: "SK SO PLAYER (app name: So Player) is a free, ad-free video and music player, Shorts streamer and 100% watermark-free social downloader for Android and Android TV, with 4K HDR streaming and zero external trackers.", bn: "SK SO PLAYER (অ্যাপের নাম So Player) একটি ফ্রি, বিজ্ঞাপন ছাড়া ভিডিও ও মিউজিক প্লেয়ার, শর্টস প্লেয়ার এবং ১০০% ওয়াটারমার্ক ছাড়া সোশ্যাল ডাউনলোডার—Android ও Android TV-র জন্য, 4K HDR আর কোনো বাইরের ট্র্যাকার ছাড়া।" } },
  { q: { en: "Can I download Facebook and Instagram videos?", bn: "Facebook ও Instagram ভিডিও কি ডাউনলোড করা যায়?" }, a: { en: "Yes. Tap Share → Download with So_Player, choose a format such as 240p–4K MP4, MP3 or M4A in the floating sheet, and tap Download. TikTok, CapCut, Snapchat and Likee videos are saved watermark-free.", bn: "হ্যাঁ। Share → Download with So_Player চাপুন, ভেসে ওঠা তালিকা থেকে 240p–4K MP4, MP3 বা M4A বেছে Download চাপুন। TikTok, CapCut, Snapchat ও Likee ভিডিও ওয়াটারমার্ক ছাড়া সেভ হয়।" } },
  { q: { en: "Is SK SO PLAYER free?", bn: "SK SO PLAYER কি ফ্রি?" }, a: { en: "Yes, the APK is free to download from the official website.", bn: "হ্যাঁ, অফিসিয়াল ওয়েবসাইট থেকে APK ফ্রি ডাউনলোড করা যায়।" } },
  { q: { en: "Why does Google Play Protect show a warning?", bn: "Google Play Protect সতর্কতা দেখায় কেন?" }, a: { en: "Android may check apps installed outside Play Store. Keep Play Protect enabled and scan the file. If it flags a risk, stop and contact support; a passed scan is not a security guarantee.", bn: "Android বাইরের অ্যাপ পরীক্ষা করতে পারে। Play Protect চালু রেখে স্ক্যান করুন। ঝুঁকি দেখালে থামুন ও সহায়তা নিন; স্ক্যান পাস করা সম্পূর্ণ নিরাপত্তার নিশ্চয়তা নয়।" } },
];

export function AboutApp() {
  const [lang, setLang] = useState<Lang>("en");
  const c = copy[lang];
  return (
    <section id="about" lang={lang} className="editorial-section border-t py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div role="group" aria-label="About language" className="flex gap-1 rounded-lg border bg-muted p-1">
            <Button variant={lang === "en" ? "default" : "ghost"} aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</Button>
            <Button variant={lang === "bn" ? "default" : "ghost"} aria-pressed={lang === "bn"} onClick={() => setLang("bn")}>বাংলা</Button>
          </div>
          <p className="text-sm font-bold uppercase text-primary">{c.eyebrow}</p>
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">{c.title}</h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">{c.intro}</p>
          <Button asChild variant="outline"><Link to="/app-details">{lang === "en" ? "Explore the app in detail" : "অ্যাপের বিস্তারিত দেখুন"}<ArrowUpRight className="size-4" aria-hidden="true" /></Link></Button>
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:gap-8">
          {appScreenshots.filter((s) => ["Home", "Music", "Library"].includes(s.title)).map((s) => (
            <figure key={s.title} className="min-w-0">
              <img src={s.src} alt={s.alt} loading="lazy" className="aspect-[9/19] w-full rounded-lg border object-contain shadow-sm" />
              <figcaption className="mt-3 text-center text-sm font-bold">{s.title}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <article key={it.title.en} className="feature-tile flex gap-4 rounded-lg border bg-card p-5 sm:p-6">
              <EntertainmentIcon icon={it.icon} tone={it.tone} />
              <div className="min-w-0"><h3 className="font-bold">{it.title[lang]}</h3><p className="mt-1 text-sm text-muted-foreground">{it.text[lang]}</p></div>
            </article>
          ))}
        </div>
        <h3 className="mt-12 text-center font-display text-2xl font-extrabold">{c.faq}</h3>
        <div className="mx-auto mt-6 grid max-w-3xl gap-3">
          {aboutFaq.map((f) => (
            <details key={f.q.en} className="premium-panel rounded-lg border p-4">
              <summary className="cursor-pointer font-bold">{f.q[lang]}</summary>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a[lang]}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
