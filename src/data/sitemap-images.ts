import { appScreenshots } from "@/data/screenshots";
import { downloadSteps } from "@/data/download-guide";
import { scanSteps, previousSteps } from "@/data/install-guide";

// Use the same image sources as the rendered pages, never an asset-folder glob.
const appImages = appScreenshots.map((screenshot) => ({ loc: screenshot.src }));
const guideImages = [...downloadSteps, ...scanSteps, ...previousSteps].map((step) => ({ loc: step.src }));

export const sitemapImagesByPage: Record<string, { loc: string }[]> = {
  "/": [...appImages, ...guideImages],
  "/app-details": appImages,
};