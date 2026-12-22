import { useEffect } from "react";

const TARGETS = [
  "[data-walk]",
  "[data-grow]",
  "[data-rise]",
  ".stage",
  ".cycle-item",
  ".cell",
  ".spot",
  ".spot-wide",
  ".spot-clock",
  ".row",
  ".row-dark",
  ".h2",
  ".h3",
  ".statement",
  ".lead",
  ".copy",
  ".strong",
  ".kicker",
  ".btns",
  ".link",
].join(",");

const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

// Content already on screen when the site first loads was drawn before this
// script ran, so replaying its entrance would make it blink.
let firstLoad = true;

/**
 * Plays an entrance once as each piece scrolls into view. Nothing is hidden
 * beforehand, so the page reads normally without JavaScript or with
 * "reduce motion" switched on.
 */
export function useMotion(page: string) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;

    const skipVisible = firstLoad;
    const running: Animation[] = [];
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const el = target as HTMLElement | SVGElement;
        const options = { easing: EASE, fill: "backwards" as const };

        if (el.dataset.walk) {
          running.push(
            el.animate(
              [
                { transform: `translateX(${el.dataset.walk}px)`, opacity: 0 },
                { opacity: 1, offset: 0.4 },
                { transform: "none", opacity: 1 },
              ],
              { ...options, duration: 1500, delay: 500 },
            ),
          );
        } else if (el.dataset.grow !== undefined) {
          running.push(
            el.animate(
              [
                { clipPath: "inset(-20% 100% -20% 0)" },
                { clipPath: "inset(-20% 0 -20% 0)" },
              ],
              { ...options, duration: 1000, delay: 150 },
            ),
          );
        } else if (el.dataset.rise !== undefined) {
          running.push(
            el.animate(
              [{ transform: "translateY(50px)" }, { transform: "none" }],
              {
                ...options,
                duration: 1400,
              },
            ),
          );
        } else {
          running.push(
            el.animate(
              [
                { opacity: 0, transform: "translateY(28px)" },
                { opacity: 1, transform: "none" },
              ],
              { ...options, duration: 700, delay: Math.min(order++, 6) * 80 },
            ),
          );
        }
      }
    });

    document.querySelectorAll(`main :is(${TARGETS})`).forEach((el) => {
      // Text in the opening section has its own CSS entrance, and an item
      // inside another animated item moves with its parent.
      if (el.closest("[data-intro]")) return;
      if (el.closest("svg") ? false : el.parentElement?.closest(TARGETS))
        return;
      if (skipVisible && el.getBoundingClientRect().top < window.innerHeight)
        return;
      observer.observe(el);
    });
    const settled = window.setTimeout(() => (firstLoad = false), 0);

    const stop = () => {
      window.clearTimeout(settled);
      observer.disconnect();
      running.forEach((a) => a.cancel());
    };
    reduced.addEventListener("change", stop);
    return () => {
      reduced.removeEventListener("change", stop);
      stop();
    };
  }, [page]);
}
