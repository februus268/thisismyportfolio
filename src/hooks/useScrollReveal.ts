import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(document.querySelectorAll("[data-reveal]"))
      .filter((element) => element.getBoundingClientRect().top > window.innerHeight + 24);

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.replace("reveal-pending", "reveal-in");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px 24px 0px" });

    for (const target of targets) {
      target.classList.add("reveal-pending");
      observer.observe(target);
    }

    function clearReveal() {
      observer.disconnect();
      for (const target of targets) target.classList.remove("reveal-pending", "reveal-in");
    }

    function onMotionChange() {
      if (reducedMotion.matches) clearReveal();
    }

    reducedMotion.addEventListener("change", onMotionChange);
    return () => {
      reducedMotion.removeEventListener("change", onMotionChange);
      clearReveal();
    };
  }, []);
}
