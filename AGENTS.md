<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules

- Keep search identity and canonical origin in site configuration, and external downloader destinations in one browser-safe data module shared by the page and footer; this prevents conflicting metadata and invented platform URLs.

- Installation guide images and bilingual instructions live together in a browser-safe data module; uploaded guide images use CDN pointers to preserve originals without repository binaries.

- Lower-page decorative surfaces share the premium-panel CSS treatment and semantic effect tokens; this keeps red accents consistent without touching download behavior.

- All release/download data (version numbers, dates, sizes, APK URLs, release notes) lives only in `src/data/versions.ts`; the page renders from it and never hardcodes versions.
- `downloadUrl` must stay `null` until the user supplies a real APK link; the download button shows an honest "coming soon" notice instead of a fake link. Site config (nav, tagline, social URLs) lives in `src/data/site.ts`, and empty social URLs are never rendered as links.
- Real SO PLAYER screenshots live in `src/assets/screen-*.jpg` (copied from the user's uploads, unaltered); the old generated `screen-*.png` stand-ins are unused. New screenshots replace the JPGs keeping the same file names.
- Keep shared feature descriptions in `src/data/features.ts`; provide Services and Privacy Policy as separate content routes so each can have its own metadata.
- Use the shared EntertainmentIcon for category and feature artwork; interactive previews must display original app screenshots, not simulate app playback.
- Google sign-in uses the generated managed OAuth helper and Cloud Auth only, without a separate profiles table; keep browsing and APK downloads public.
- All APK buttons use the shared download control and public streaming endpoint; only files allowlisted in version data may be fetched through the server-side Drive connector, so visitors never receive credentials or a Drive interstitial.
- Uploaded APKs live in the private 'apk' storage bucket; the public APK route only signs paths allowlisted in version data, so large files download directly without public buckets.
- Terms and download-safety content use one browser-safe legal data module and a shared document layout; separate leaf routes provide their own metadata and sitemap entries.
- Image sitemap inventory comes from the screenshot and guide data used by each page, not filesystem globs; only include images actually displayed on that page and omit lastmod without page-specific evidence.
- App Details is a public content route using shared release and screenshot data; qualify platform availability and do not invent performance or app privacy claims.
- The owner's full app description (feature groups, platforms, formats, search feature list) lives in `src/data/app-profile.ts` and is rendered by the shared FeatureShowcase; pages and structured data read from it so the app is described the same way everywhere.
- Full Privacy Policy text lives in `src/data/privacy-policy-content.ts` (imported only by the policy page); `src/data/privacy.ts` holds just the shared date and contact email, so the footer does not carry the whole policy. Usage rules (allowed, limits, consequences) live in `src/data/legal.ts`. App data practices the owner has not confirmed are written as not yet confirmed, never inferred.
