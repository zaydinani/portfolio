/**
 * First-visit intro: the "Zayd Inani" wordmark fades in, a green line draws
 * under it, then the whole overlay fades away (about 0.95s in total).
 *
 * How it stays light:
 * - `introScript` runs inline in <head> before the first paint. It shows the
 *   intro only once per browser session (sessionStorage) and never when the
 *   visitor prefers reduced motion. Otherwise nothing renders at all.
 * - The overlay is pure CSS (see `.intro` in globals.css): no JavaScript has to
 *   load before it can disappear, it never blocks clicks, and the real page is
 *   already rendered underneath it.
 */
export const introScript = `try{var s=window.sessionStorage;if(!s.getItem("intro-seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-intro","");s.setItem("intro-seen","1")}}catch(e){}`;

export function Intro() {
  return (
    <div className="intro" aria-hidden>
      <div className="intro-mark">
        <span className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">Zayd Inani</span>
        <span className="intro-line" />
      </div>
    </div>
  );
}
