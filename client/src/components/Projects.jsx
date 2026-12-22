
import { motion } from "framer-motion";
import { useState } from "react";
import { Layers, ExternalLink, Code } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function Projects() {
  const { portfolio } = usePortfolio();
  const projects = portfolio?.projects || [];
  const [selectedProject, setSelectedProject] = useState(null);

  const tiltProject = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--project-rx", `${y * -9}deg`);
    card.style.setProperty("--project-ry", `${x * 11}deg`);
  };

  const resetProject = (event) => {
    event.currentTarget.style.setProperty("--project-rx", "0deg");
    event.currentTarget.style.setProperty("--project-ry", "0deg");
  };

  return (
    <motion.section
      id="projects"
      className="projects-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <div className="projects-heading">
        <h2>
          <Layers size={25} />
          Featured Projects
        </h2>

        <a href="#projects">
          View All Projects
          <ExternalLink size={16} />
        </a>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={project._id}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ y: -6, scale: 1.015 }}
            onPointerMove={tiltProject}
            onPointerLeave={resetProject}
            onClick={() => setSelectedProject(project)}
          >
            <div className="project-image">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              )}
            </div>

            <div className="project-content">
              <div className="project-title">
                <h3>{project.title}</h3>
              </div>

              <p>{project.description}</p>

              <div className="tech-tags">
                {(project.technologies || []).slice(0, 8).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="project-actions">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-button project-github"
                      aria-label={`View ${project.title} source on GitHub`}
                    >
                      <Code size={15} />
                      GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-button project-demo"
                    >
                      Live Demo
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {projects.length === 0 && (
        <p className="admin-info">
          Verified project case studies will be published here. Project names, URLs and implementation details remain unpublished until they can be confirmed.
        </p>
      )}
      {selectedProject && (
        <div className="project-modal" role="dialog" aria-modal="true" onClick={() => setSelectedProject(null)}>
          <motion.div
            className="project-modal-card"
            initial={{ opacity: 0, scale: 0.82, rotateX: 12 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="project-modal-close" onClick={() => setSelectedProject(null)}>×</button>
            {selectedProject.imageUrl && <img src={selectedProject.imageUrl} alt={selectedProject.title} />}
            <h3>{selectedProject.title}</h3>
            <p>{selectedProject.description}</p>
            <div className="tech-tags">{(selectedProject.technologies || []).map((tech) => <span key={tech}>{tech}</span>)}</div>
            {(selectedProject.githubUrl || selectedProject.liveUrl) && (
              <div className="project-actions project-modal-actions">
                {selectedProject.githubUrl && (
                  <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="project-button project-github">
                    <Code size={15} />
                    GitHub
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="project-button project-demo">
                    Live Demo
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </motion.section>
  );
}
