
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Database,
  ChartNoAxesColumnIncreasing,
  Code,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import heroFallback from "../assets/home-image.png";
import { useEffect, useRef } from "react";

export default function Hero() {
  const { portfolio, loading } = usePortfolio();

  const hero = portfolio?.hero || {};
  const heroRef = useRef(null);

  useEffect(() => {
    const element = heroRef.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tilt = (event) => {
      if (reducedMotion) return;
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.setProperty("--tilt-x", `${y * -7}deg`);
      element.style.setProperty("--tilt-y", `${x * 9}deg`);
      element.style.setProperty("--light-x", `${50 + x * 30}%`);
      element.style.setProperty("--light-y", `${50 + y * 30}%`);
    };
    const reset = () => {
      element.style.setProperty("--tilt-x", "0deg");
      element.style.setProperty("--tilt-y", "0deg");
    };
    element.addEventListener("pointermove", tilt);
    element.addEventListener("pointerleave", reset);
    return () => {
      element.removeEventListener("pointermove", tilt);
      element.removeEventListener("pointerleave", reset);
    };
  }, []);

  if (loading) return <section className="hero-section" id="home" />;

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid-floor" />
      <div className="hero-mountains" />
      <div className="hero-stars" />
      <div className="hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="greeting">AI × Data × Digital Products</p>

          <h1 className="cinematic-name" aria-label={hero.name || "BHAVIK MARVANIYA"}>
            {(() => {
              const name = (hero.name || "BHAVIK MARVANIYA").trim();
              const [firstName, ...lastNameParts] = name.split(/\s+/);
              const lastName = lastNameParts.join(" ");

              return (
                <>
                  <span className="name-line name-first" style={{ "--letter-index": 0 }}>
                    {firstName}
                  </span>
                  {lastName && (
                    <span className="name-line name-last" style={{ "--letter-index": firstName.length }}>
                      {lastName}
                    </span>
                  )}
                </>
              );
            })()}
          </h1>

          <p className="hero-role">{hero.headline || "AI/ML Developer | Data Science | Python | Analytics"}</p>

          <p className="hero-description">
            {hero.subtitle ||
              "MCA (AIML) Student focused on Machine Learning, Data Analytics and building impactful AI-powered applications."}
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work
              <span>→</span>
            </a>

            {hero.resumeUrl && (
              <a
                href={hero.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="secondary-btn"
              >
                Download CV
                <span>↓</span>
              </a>
            )}

          </div>

        </motion.div>

        <motion.div
          className="brain-area"
          ref={heroRef}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="globe-halo" />
          <div className="orbit-ring ring-a" />
          <div className="orbit-ring ring-b" />
          <div className="orbit-ring ring-c" />

          <div className="portrait-stage">
            <img
              src={heroFallback}
              alt={hero.name || "Profile"}
              className="hero-portrait"
            />
          </div>

          <div className="tech-label label-stack"><Code size={19} /><span>Full Stack<br />Development</span></div>
          <div className="tech-label label-ai"><BrainCircuit size={19} /><span>AI / ML<br />Engineering</span></div>
          <div className="tech-label label-problem"><ChartNoAxesColumnIncreasing size={19} /><span>Problem<br />Solving</span></div>
          <div className="tech-label label-product"><Database size={19} /><span>Product<br />Building</span></div>
          <div className="platform-platform" />
        </motion.div>
      </div>
    </section>
  );
}
