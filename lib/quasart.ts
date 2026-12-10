import { siteConfig } from "./site-config";

/**
 * Every link to quasart.studio goes through this, so visits can be traced back
 * to the place on this site they came from (utm_campaign = the placement).
 * Open these links with target="_blank" rel="noopener" (see components/quasart-link.tsx).
 */
export type QuasartPlacement =
  | "home-services"
  | "home-work"
  | "work-page"
  | "work-detail"
  | "about-page"
  | "how-i-work"
  | "contact"
  | "footer";

export function quasartUrl(placement: QuasartPlacement, path = "/") {
  const url = new URL(path, siteConfig.quasartUrl);
  url.searchParams.set("utm_source", "zaydinani");
  url.searchParams.set("utm_medium", "website");
  url.searchParams.set("utm_campaign", placement);
  return url.toString();
}
