
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Code,
  ExternalLink,
  MessageCircle,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "marvaniyabhavik@gmail.com",
    link: "mailto:marvaniyabhavik@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 81286 50667",
    link: "tel:+918128650667",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Ahmedabad, Gujarat, India",
    link: "https://maps.google.com/?q=Ahmedabad+Gujarat",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus({ type: "", message: "" });
  }

  function openWhatsApp() {
    const text = encodeURIComponent(
      `New portfolio enquiry\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
    );
    window.open(`https://wa.me/918128650667?text=${text}`, "_blank", "noopener,noreferrer");
  }

  function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    openWhatsApp();
    setStatus({
      type: "success",
      message: "WhatsApp is opening with your message.",
    });
    setLoading(false);
  }

  async function handleEmailSubmit(event) {
    const form = event.currentTarget.closest("form");
    if (!form?.reportValidity()) return;

    setLoading(true);

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("_replyto", formData.email);
    payload.append("subject", formData.subject);
    payload.append("message", formData.message);
    payload.append("_subject", `Portfolio enquiry: ${formData.subject}`);
    payload.append("_template", "table");
    payload.append("_captcha", "false");

    try {
      const response = await fetch("https://formsubmit.co/ajax/marvaniyabhavik@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
      });

      if (!response.ok) {
        throw new Error(`Email delivery failed with status ${response.status}`);
      }

      const result = await response.json();
      if (!result.success) {
        throw new Error(result.message || "Email delivery was not accepted");
      }

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setStatus({
        type: "success",
        message: "Message delivered to Gmail successfully.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error
          ? error.message
          : "Unable to deliver the message right now.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="contact-tag">GET IN TOUCH</span>

          <h2>
            <span className="contact-heading-prefix">Let&apos;s</span>{" "}
            <span className="contact-heading-accent">Connect</span>
          </h2>

          <p>
            Have a project, internship, or full-time opportunity in mind?
            I&apos;d be glad to discuss how we can build something meaningful together.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Start a conversation</h3>

            <p className="contact-info-description">
              Open to AI/ML, Data Science, Data Analytics, Python development,
              and collaborative product ideas.
            </p>

            <div className="contact-details">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.link}
                    className="contact-detail"
                    key={item.title}
                    target={item.title === "Location" ? "_blank" : undefined}
                    rel={item.title === "Location" ? "noreferrer" : undefined}
                  >
                    <div className="contact-detail-icon">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/bhavikmarvaniya06"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code size={21} />
              </a>

              <a
                href="https://www.linkedin.com/in/bhavik-marvaniya/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <ExternalLink size={21} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-input-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Project, role, or collaboration"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about the opportunity or idea..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-submit-actions">
                <button
                  type="submit"
                  className="contact-submit contact-submit-whatsapp"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send via WhatsApp"}
                  <MessageCircle size={18} />
                </button>

                <button
                  type="button"
                  className="contact-submit contact-submit-email"
                  onClick={handleEmailSubmit}
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send to Gmail"}
                  <Send size={18} />
                </button>
              </div>

              {status.message && (
                <div
                  className={
                    status.type === "success"
                      ? "contact-success"
                      : "contact-error"
                  }
                  role="status"
                >
                  {status.type === "success" && (
                    <CheckCircle size={18} />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
