
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

const baseLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Education",
  "Contact",
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const [lightMode, setLightMode] = useState(
    () => localStorage.getItem("portfolio-theme") === "light"
  );

  const { portfolio } = usePortfolio();
  const links = useMemo(
    () =>
      portfolio?.certifications?.length
        ? [...baseLinks.slice(0, 6), "Certifications", "Contact"]
        : baseLinks,
    [portfolio?.certifications?.length]
  );

  useEffect(() => {
    document.body.classList.toggle("light-theme", lightMode);

    localStorage.setItem(
      "portfolio-theme",
      lightMode ? "light" : "dark"
    );
  }, [lightMode]);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.toLowerCase()))
      .filter(Boolean);

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 24);
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = "home";

      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section.id;
      });

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [links]);

  const resumeUrl = portfolio?.hero?.resumeUrl;

  return (
    <>
      <motion.nav
        className={`navbar${scrolled ? " is-scrolled" : ""}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <a href="#home" className="logo">
          <span className="logo-box">BM</span>
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {links.map((link, index) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className={activeSection === link.toLowerCase() ? "active" : ""}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: 0.18 + index * 0.035,
                ease: "easeOut",
              }}
            >
              {link}
            </motion.a>
          ))}
        </div>

        <div className="navbar-actions">
          <span className="availability"><i /> Available for Opportunities</span>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setLightMode((previous) => !previous)}
            aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
            title={lightMode ? "Dark mode" : "Light mode"}
          >
            {lightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {resumeUrl ? (
            <a href={resumeUrl} className="resume-btn" target="_blank" rel="noreferrer">
              Let&apos;s Connect <span>↗</span>
            </a>
          ) : (
            <a href="#contact" className="resume-btn">Let&apos;s Connect <span>↗</span></a>
          )}
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </motion.nav>

      <aside className="section-rail" aria-label="Section navigation">
        {links.map((link, index) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className={activeSection === link.toLowerCase() ? "active" : ""}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <i />
            <small>{link}</small>
          </a>
        ))}
      </aside>
    </>
  );
}
