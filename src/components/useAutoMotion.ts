import { useEffect, useState, type RefObject } from "react";

export function useAutoMotion(stage: RefObject<HTMLElement | null>) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setEnabled(!reduced.matches);
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(stage.current!);
    preference();
    reduced.addEventListener("change", preference);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", update);
    };
  }, [stage]);

  return { enabled, running: enabled && visible, toggle: () => setEnabled(value => !value) };
}
