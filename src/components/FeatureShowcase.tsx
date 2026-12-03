import { BadgeCheck, CheckCircle2 } from "lucide-react";
import { EntertainmentIcon } from "@/components/EntertainmentIcon";
import { appProfile, downloadFormats, featureGroups, highlightStats, otherSources, watermarkFreeSources } from "@/data/app-profile";
import { cn } from "@/lib/utils";

export function FeatureShowcase({ id = "all-features", className }: { id?: string; className?: string }) {
  return (
    <section id={id} className={cn(className ?? "editorial-section", "border-t py-16 sm:py-20")}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase text-primary">Complete feature list</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Everything inside SO PLAYER</h2>
          <p className="mt-3 text-sm font-semibold text-foreground sm:text-base">{appProfile.shortName}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{appProfile.intro}</p>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {highlightStats.map((s) => (
            <div key={s.label} className="premium-panel rounded-xl p-4 text-center sm:p-5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-2xl font-extrabold text-primary sm:text-3xl">{s.value}</dd>
              <dd className="mt-1 text-xs font-semibold leading-snug text-muted-foreground sm:text-sm">{s.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 gap-5 md:columns-2">
          {featureGroups.map((g, i) => (
            <article key={g.id} id={`feature-${g.id}`} className="feature-tile mb-5 break-inside-avoid rounded-lg border bg-card p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <EntertainmentIcon icon={g.icon} tone={g.tone} />
                <span aria-hidden="true" className="font-display text-3xl font-extrabold text-primary/20">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="title-glow mt-4 font-display text-lg font-bold sm:text-xl">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.summary}</p>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                {g.points.map((p) => (
                  <li key={p} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /><span className="min-w-0">{p}</span></li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="premium-panel rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold">Supported platforms</h3>
            <p className="mt-1 text-sm text-muted-foreground">Watermark-free engines</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {watermarkFreeSources.map((s) => (
                <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground"><BadgeCheck className="size-3.5" aria-hidden="true" />{s}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">Also supports</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {otherSources.map((s) => <li key={s} className="rounded-full border bg-card px-3 py-1.5 text-xs font-semibold">{s}</li>)}
            </ul>
          </div>
          <div className="premium-panel rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold">Download formats</h3>
            <p className="mt-1 text-sm text-muted-foreground">Video, audio and cover photos</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {downloadFormats.map((f) => <li key={f} className="rounded-full border bg-card px-3 py-1.5 text-xs font-semibold tabular-nums">{f}</li>)}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Available qualities and formats depend on each video's source. Only download content you own or have permission to save.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
