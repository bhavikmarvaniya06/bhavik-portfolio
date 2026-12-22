
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  BrainCircuit,
  BarChart3,
  Globe,
  Wrench,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

const icons = {
  Programming: Code2,
  "AI / ML": BrainCircuit,
  "Python Ecosystem": BarChart3,
  Backend: Database,
  Frontend: Globe,
  Database,
  "Cloud & Deployment": Wrench,
  Tools: Wrench,
};

export default function Skills() {
  const { portfolio } = usePortfolio();
  const skills = portfolio?.skills || [];

  const groups = skills.reduce((result, skill) => {
    const category = skill.category || "Other";

    if (!result[category]) result[category] = [];
    result[category].push(skill);

    return result;
  }, {});

  return (
    <section className="skills-section" id="skills">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">MY EXPERTISE</span>
          <h2>
            Technical <span>Skills</span>
          </h2>
          <p>
            A focused toolkit for turning data into decisions, models into
            products, and ideas into reliable experiences.
          </p>
        </motion.div>

        <div className="skills-grid">
          {Object.entries(groups).map(([category, items], index) => {
            const Icon = icons[category] || Code2;

            return (
              <motion.div
                className="skill-card"
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="skill-card-heading">
                  <div className="skill-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{category}</h3>
                </div>

                <div className="skill-tags">
                  {items.map((skill) => (
                    <span className="skill-tag" key={skill._id}>
                      {skill.name}
                    </span>
                  ))}
                </div>
                {items[0]?.description && (
                  <p className="skill-summary">{items.map((skill) => skill.description).filter(Boolean)[0]}</p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
