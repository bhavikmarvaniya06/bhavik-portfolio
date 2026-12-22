import { useEffect } from "react";
import gsap from "gsap";

export default function MotionEngine() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const cleanups = [];
    const progress = document.querySelector(".motion-scroll-progress");
    const cursorGlow = document.querySelector(".motion-cursor-glow");

    const updateScrollProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, percent))})`;

      document.documentElement.style.setProperty(
        "--page-scroll",
        `${Math.round(percent * 1000) / 1000}`
      );
    };
    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", updateScrollProgress));

    if (cursorGlow) {
      let glowFrame;
      const moveGlow = (event) => {
        cancelAnimationFrame(glowFrame);
        glowFrame = requestAnimationFrame(() => {
          cursorGlow.style.transform = `translate3d(${event.clientX - 180}px, ${event.clientY - 180}px, 0)`;
        });
      };
      window.addEventListener("pointermove", moveGlow, { passive: true });
      cleanups.push(() => {
        cancelAnimationFrame(glowFrame);
        window.removeEventListener("pointermove", moveGlow);
      });
    }

    const revealTargets = document.querySelectorAll(
      ".about-card, .section-heading, .experience-heading, .projects-heading, .skill-card, .project-card, .timeline-item, .contact-info, .contact-form-wrapper"
    );

    revealTargets.forEach((target, index) => {
      gsap.set(target, {
        opacity: 0,
        y: 32,
        scale: target.classList.contains("skill-card") ||
          target.classList.contains("project-card") ? 0.96 : 1,
      });
      target.style.setProperty("--reveal-index", `${index % 6}`);
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          gsap.to(entry.target, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.82,
            delay: Number(entry.target.style.getPropertyValue("--reveal-index") || 0) * 0.045,
            ease: "power3.out",
            clearProps: "transform",
          });
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealTargets.forEach((target) => revealObserver.observe(target));
    cleanups.push(() => revealObserver.disconnect());

    document.querySelectorAll(".skill-card, .project-card, .timeline-card").forEach((card) => {
      const tilt = (event) => {
        if (event.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--card-rx", `${y * -5}deg`);
        card.style.setProperty("--card-ry", `${x * 7}deg`);
        card.style.setProperty("--spot-x", `${50 + x * 40}%`);
        card.style.setProperty("--spot-y", `${50 + y * 40}%`);
      };
      const reset = () => {
        card.style.setProperty("--card-rx", "0deg");
        card.style.setProperty("--card-ry", "0deg");
      };
      card.addEventListener("pointermove", tilt);
      card.addEventListener("pointerleave", reset);
      cleanups.push(() => {
        card.removeEventListener("pointermove", tilt);
        card.removeEventListener("pointerleave", reset);
      });
    });

    const portrait = document.querySelector(".portrait-stage");
    const heroContent = document.querySelector(".hero-content");
    const updateHeroParallax = () => {
      if (window.innerWidth < 1050) return;
      const offset = Math.min(window.scrollY, window.innerHeight);
      gsap.to(portrait, { y: offset * 0.08, duration: 0.25, overwrite: true });
      gsap.to(heroContent, { y: offset * 0.035, duration: 0.25, overwrite: true });
    };
    window.addEventListener("scroll", updateHeroParallax, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", updateHeroParallax));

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

  return (
    <>
      <div className="motion-scroll-progress" aria-hidden="true" />
      <div className="motion-cursor-glow" aria-hidden="true" />
    </>
  );
}
