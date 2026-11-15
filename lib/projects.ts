import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import data from "@/data/projects.json";

/**
 * Projects for the Work page and Selected Work come from data/projects.json.
 * That file is the source of truth: edit it to add, remove or reorder projects
 * (they appear in the same order as in the file). This module only reads it.
 */

type RawProject = {
  name: string;
  url?: string;
  type: string;
  projectLogo?: string;
  projectCover?: string;
  projectThumbnail?: string;
  projectHeader?: string;
  projectProblem?: string;
  approach?: string[];
  servicesProvided?: string[];
  desktopScreenShots?: string[];
  phoneScreenshots?: string[];
  firstConclusion?: string;
};

/** A screenshot with its real size (read from the file), so it can be shown without layout shift. */
export type Shot = { src: string; width: number; height: number };

export type Project = {
  /** URL part: /work/<slug>. The project's key in the JSON, lowercased. */
  slug: string;
  name: string;
  /** e.g. "Travel Agency" (the JSON's `type`) */
  industry: string;
  /** Live site, when the JSON has a real one (not "#") */
  url?: string;
  logo?: string;
  /** Desktop screenshot used on cards and at the top of the project page */
  cover?: string;
  /** Real size of the cover image */
  coverSize?: { width: number; height: number };
  thumbnail?: string;
  /** projectHeader: what the project is */
  overview: string;
  /** projectProblem */
  problem: string;
  /** approach: what we did */
  approach: string[];
  /** servicesProvided */
  services: string[];
  /** firstConclusion */
  outcome: string;
  desktopShots: Shot[];
  phoneShots: Shot[];
};

/** Keeps a path only if the file really exists in /public (some logos in the JSON don't yet). */
function existing(src?: string) {
  if (!src || !src.startsWith("/")) return undefined;
  return fs.existsSync(path.join(process.cwd(), "public", src)) ? src : undefined;
}

const files = (list?: string[]) => (list ?? []).filter((s) => existing(s));

function measure(src: string): Shot {
  const { width = 1600, height = 1000 } = imageSize(fs.readFileSync(path.join(process.cwd(), "public", src)));
  return { src, width, height };
}

const shots = (list?: string[]): Shot[] => files(list).map(measure);

export const projects: Project[] = Object.entries(data as Record<string, RawProject>).map(([key, p]) => {
  const cover = existing(p.projectCover) ?? files(p.desktopScreenShots)[0];
  return {
  slug: key.toLowerCase(),
  name: p.name,
  industry: p.type,
  url: p.url && p.url !== "#" ? p.url : undefined,
  logo: existing(p.projectLogo),
  cover,
  coverSize: cover ? (({ width, height }) => ({ width, height }))(measure(cover)) : undefined,
  thumbnail: existing(p.projectThumbnail),
  overview: p.projectHeader ?? "",
  problem: p.projectProblem ?? "",
  approach: p.approach ?? [],
  services: p.servicesProvided ?? [],
  outcome: p.firstConclusion ?? "",
  desktopShots: shots(p.desktopScreenShots),
  phoneShots: shots(p.phoneScreenshots),
  };
});

/**
 * How many projects this site shows (Work page and home). The first N entries of
 * data/projects.json are used; the rest of the client work lives on quasart.studio.
 */
export const WORK_PROJECT_COUNT = 3;

/** The projects shown on this site, each with its own /work/<slug> page. */
export const workProjects = projects.slice(0, WORK_PROJECT_COUNT);

/** Only the projects shown on this site have a page. */
export function getProject(slug: string) {
  return workProjects.find((p) => p.slug === slug);
}
