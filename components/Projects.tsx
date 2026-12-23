"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/site";

export default function Projects() {
  const [open, setOpen] = useState<string | null>(projects[0].id);
  const reduce = useReducedMotion();

  return (
    <ul className="projects">
      {projects.map((p) => {
        const isOpen = open === p.id;
        return (
          <li key={p.id} className="project">
            <div className="project-left">
              <h3>
                <button
                  type="button"
                  className="project-btn"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${p.id}`}
                  onClick={() => setOpen(isOpen ? null : p.id)}
                >
                  <motion.span className="plus" aria-hidden="true" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: reduce ? 0 : 0.2 }}>
                    +
                  </motion.span>
                  <span>{p.title}</span>
                </button>
              </h3>
              <span className="status" data-kind={p.statusKind}>
                {p.status}
              </span>
            </div>

            <div className="project-right">
              <p className="project-sum">{p.summary}</p>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`panel-${p.id}`}
                    className="project-more"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.28, ease: "easeOut" }}
                  >
                    <ul className="details">
                      {p.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <ul className="tags">
                      {p.stack.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
