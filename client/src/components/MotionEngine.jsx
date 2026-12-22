import { useEffect } from "react";
import gsap from "gsap";

export default function MotionEngine() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const cleanups = [];
    document.querySelectorAll(".primary-btn, .secondary-btn, .resume-btn").forEach((button) => {
      const move = (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        gsap.to(button, { x: x * 0.12, y: y * 0.12, duration: 0.3, ease: "power3.out" });
      };
      const reset = () => gsap.to(button, { x: 0, y: 0, duration: 0.45, ease: "power3.out" });
      button.addEventListener("pointermove", move);
      button.addEventListener("pointerleave", reset);
      cleanups.push(() => {
        button.removeEventListener("pointermove", move);
        button.removeEventListener("pointerleave", reset);
        gsap.killTweensOf(button);
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
