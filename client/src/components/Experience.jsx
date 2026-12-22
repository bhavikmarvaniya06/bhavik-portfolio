
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function Experience() {
  const { portfolio } = usePortfolio();

  const education = portfolio?.education || [];
  const certifications = portfolio?.certifications || [];

  const journey = [
    ...education.map((item) => ({
      type: "Education",
      title: item.degree,
      organization: item.institution,
      period: item.startDate
        ? `${item.startDate} - ${item.endDate || "Present"}`
        : item.endDate || "",
      description: item.description,
      icon: GraduationCap,
    })),
  ];

  return (
    <section className="experience-section" id="education">
      <div className="experience-container">
        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="experience-tag">EDUCATION</span>

          <h2>Academic <span>Journey</span></h2>

          <p>
            Formal education that builds my foundation in computing,
            Artificial Intelligence and practical software development.
          </p>
        </motion.div>

        <div className="experience-timeline">
          {journey.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="timeline-item"
                key={`${item.type}-${index}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="timeline-icon">
                  <Icon size={22} />
                </div>

                <div className="timeline-card">
                  <span className="timeline-type">{item.type}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.organization}</h4>
                  <span className="timeline-period">{item.period}</span>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {journey.length === 0 && (
          <div className="timeline-card">
            <span className="timeline-type">Education</span>
            <h3>IMCA</h3>
            <h4>LJ University</h4>
            <span className="timeline-period">2023 - 2028</span>
            <p>
              Currently pursuing Integrated Master of Computer Applications (IMCA) with a focus on Artificial Intelligence, Machine Learning and practical software development.
            </p>
          </div>
        )}

        {certifications.length > 0 && (
          <div className="certification-list" id="certifications">
            <h2>Certifications</h2>

            {certifications.map((item) => (
              <div key={item._id} className="timeline-card">
                <Award size={22} />
                <h3>{item.name}</h3>
                <p>{item.issuer}</p>
                <span>{item.issueDate}</span>

                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Certificate
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
