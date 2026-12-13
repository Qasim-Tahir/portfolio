import portfolio from "../../content/portfolio.json";
import { motion } from "framer-motion";
import {
  Users,
  FileCode2,
  Bot,
  ShieldCheck,
  Rocket,
  ArrowRight,
  Mic,
  UserCheck,
  BrainCircuit,
  BarChart3,
  Activity,
} from "lucide-react";

const WORKFLOW_STEPS = [
  { label: "Stakeholder Needs", icon: <Users size={18} /> },
  { label: "Engineering Spec", icon: <FileCode2 size={18} /> },
  { label: "Claude-Code-Directed Build", icon: <Bot size={18} /> },
  { label: "Review, Debug & Secure", icon: <ShieldCheck size={18} /> },
  { label: "Production Deploy", icon: <Rocket size={18} /> },
];

const HIGHLIGHT_ICONS = [
  <FileCode2 size={20} />,
  <Mic size={20} />,
  <UserCheck size={20} />,
  <BrainCircuit size={20} />,
  <BarChart3 size={20} />,
  <Activity size={20} />,
];
const HIGHLIGHTS = portfolio.profile.highlights.map((item, index) => ({ ...item, icon: HIGHLIGHT_ICONS[index] }));

export default function Experience() {
  return (
    <section tabIndex={-1} id="experience">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
          Work <span className="accent">at TST</span>
        </h2>
        <p
          className="dim"
          style={{
            fontSize: "1.1rem",
            marginBottom: "3rem",
            maxWidth: "650px",
          }}
        >
          As an {portfolio.profile.role} at {portfolio.profile.employer} ({portfolio.profile.tenure}),
          I translate stakeholder requirements into specs and ship production
          AI systems end to end.
        </p>
      </motion.div>

      {/* Workflow Diagram */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="card"
        style={{
          padding: "clamp(1.5rem, 5vw, 2.5rem)",
          marginBottom: "2.5rem",
        }}
      >
        <h4
          style={{
            fontSize: "0.85rem",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--text-dim)",
            marginBottom: "1.75rem",
          }}
        >
          Stakeholder-to-Production Workflow
        </h4>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.75rem",
          }}
        >
          {WORKFLOW_STEPS.map((step, i) => (
            <div
              key={step.label}
              style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "1rem 1.25rem",
                  background: "var(--glass)",
                  border: "1px solid var(--glass-border)",
                  borderRadius: "16px",
                  minWidth: "130px",
                  textAlign: "center",
                }}
              >
                <span style={{ color: "var(--accent)" }}>{step.icon}</span>
                <span
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "var(--fg)",
                  }}
                >
                  {step.label}
                </span>
              </div>
              {i < WORKFLOW_STEPS.length - 1 && (
                <ArrowRight size={16} className="dim" />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Highlight Cards */}
      <div className="experience-grid">
        {HIGHLIGHTS.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card experience-card"
            style={{
              padding: "clamp(1.5rem, 4vw, 2rem)",
              justifyContent: "flex-start",
              gap: "1rem",
              height: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              <span style={{ color: "var(--accent)", flexShrink: 0, display: "flex" }}>{item.icon}</span>
              <h3 style={{ fontSize: "1.15rem", lineHeight: 1.3 }}>{item.title}</h3>
            </div>
            <p className="dim" style={{ fontSize: "0.95rem", lineHeight: 1.65 }}>
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
