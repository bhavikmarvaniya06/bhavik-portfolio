
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function About() {
  const { portfolio } = usePortfolio();
  const about = portfolio?.about || {};

  return (
    <motion.section
      id="about"
      className="about-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <div className="about-card">
        <div className="about-content">
          <h2>{about.title || "About Me"}</h2>

          <p>
            {about.description ||
              "I'm Bhavik Marvaniya, an aspiring AI/ML Developer and Python Developer with a strong interest in building intelligent applications and solving real-world problems through technology."}
          </p>

          <div className="about-beyond">
            <h3>{about.beyondTitle || "Beyond the Code"}</h3>
            <p>
              {about.beyondDescription ||
                "I enjoy exploring new technologies, solving challenging problems, understanding how intelligent systems work, and turning ideas into working products."}
            </p>
            {about.beyondGoal && (
              <strong>{about.beyondGoal}</strong>
            )}
          </div>

          <a href="#contact" className="about-btn">
            Let's Connect <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </motion.section>
  );
}
