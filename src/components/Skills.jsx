import { motion } from "framer-motion";
import { BrainCircuit, Database, Server, Wrench } from "lucide-react";

const SKILLS = [
  {
    category: "AI / ML & Retrieval",
    icon: <BrainCircuit size={20} />,
    items: [
      "LLMs",
      "LangChain",
      "LlamaIndex",
      "LangGraph",
      "HuggingFace",
      "Llama",
      "LlamaCpp",
      "LiveKit",
      "BM25",
      "Ragas",
      "NER",
      "Docling",
      "MCP",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    category: "Databases & Vector DBs",
    icon: <Database size={20} />,
    items: [
      "Neo4j",
      "Qdrant",
      "ChromaDB",
      "FAISS",
      "Pinecone",
      "PostgreSQL",
      "MongoDB",
      "Redis",
    ],
  },
  {
    category: "Languages & Frameworks",
    icon: <Server size={20} />,
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "FastAPI",
      "Flask",
      "Next.js",
      "React",
      "Node.js",
      "Celery",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    category: "Infra & Tools",
    icon: <Wrench size={20} />,
    items: [
      "Docker",
      "Azure",
      "n8n",
      "Groq",
      "uv",
      "Regex",
      "Git",
      "GitHub",
      "Linux",
    ],
  },
];

export default function Skills() {
  return (
    <section tabIndex={-1} id="skills">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 style={{ fontSize: "3rem", marginBottom: "4rem" }}>
          Technical <span className="accent">Arsenal</span>
        </h2>
      </motion.div>

      <div
        className="skills-grid"
        style={{
          display: "grid",
          gap: "2rem",
        }}
      >
        {SKILLS.map((skill, i) => (
          <motion.div
            key={skill.category}
            className={skill.items.length > 8 ? "skill-group skill-group-wide" : "skill-group"}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            style={{
              display: "flex",
              height: "100%",
            }}
          >
            {/* The CSS .card class is now safely on the inner div */}
            <div
              className="card skill-card"
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                gap: "1.5rem",
              }}
            >
              <h3
                style={{
                  fontSize: "1.25rem",
                  color: "var(--fg)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  margin: 0,
                }}
              >
                <span style={{ color: "var(--accent)" }}>{skill.icon}</span>
                {skill.category}
              </h3>

              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "wrap",
                  alignItems: "flex-start",
                  alignContent: "flex-start",
                  gap: "0.6rem",
                }}
              >
                {skill.items.map((item) => (
                  <span key={item} className="tech-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
