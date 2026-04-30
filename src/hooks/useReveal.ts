import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const setup = () => {
      const els = document.querySelectorAll<HTMLElement>(".reveal");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );
      els.forEach((el) => io.observe(el));
      return io;
    };

    let io: IntersectionObserver | undefined;
    let handle: number | undefined;

    // Defer setup so it doesn't compete with the first paint on mobile.
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
      .requestIdleCallback;
    if (typeof ric === "function") {
      handle = ric(() => {
        io = setup();
      });
    } else {
      handle = window.setTimeout(() => {
        io = setup();
      }, 200);
    }

    return () => {
      const cic = (window as unknown as { cancelIdleCallback?: (h: number) => void })
        .cancelIdleCallback;
      if (handle != null) {
        if (typeof cic === "function") cic(handle);
        else window.clearTimeout(handle);
      }
      io?.disconnect();
    };
  }, []);
}
