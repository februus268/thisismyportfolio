import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
        if (!isIntersecting) {
          target.classList.remove("reveal-in", "reveal-from-top");
          continue;
        }

        target.classList.toggle("reveal-from-top", boundingClientRect.top < (rootBounds?.top ?? 0));
        target.classList.add("reveal-in");
      }
    }, { rootMargin: "-48px 0px 16px" });

    function clearReveal() {
      observer.disconnect();
      for (const target of targets) target.classList.remove("reveal-in", "reveal-from-top");
    }

    function syncMotionPreference() {
      if (reducedMotion.matches) {
        clearReveal();
        return;
      }

      for (const target of targets) observer.observe(target);
    }

    syncMotionPreference();
    reducedMotion.addEventListener("change", syncMotionPreference);
    return () => {
      reducedMotion.removeEventListener("change", syncMotionPreference);
      clearReveal();
    };
  }, []);
}
