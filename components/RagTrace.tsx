"use client";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const QUERY = "My calf stopped gaining weight on the usual ration. What should I check?";
const REWRITTEN = "causes of stalled daily weight gain in fattening calves; ration energy and intake checks";
const ANSWER =
  "Check intake first. Uneven consumption after a concentrate increase points to acidosis [2]. If intake is normal, compare the calf with the expected daily gain for its weight band [3], then revisit the energy density of the ration [1].";
const STAGES = ["Rewrite", "Retrieve", "Fuse", "Rerank", "Answer"];

type Chunk = { id: string; src: string; text: string; dense: number; bm25: number; rerank: number };

const CHUNKS: Chunk[] = [
  { id: "a", src: "feed-formulation.pdf", text: "Balance roughage and concentrate; raise energy density when daily gain plateaus.", dense: 0.81, bm25: 0.52, rerank: 0.93 },
  { id: "b", src: "calf-diseases.pdf", text: "Acidosis: reduced or uneven intake and loose faeces after a fast concentrate increase.", dense: 0.78, bm25: 0.31, rerank: 0.88 },
  { id: "c", src: "housing-guide.pdf", text: "Stocking density and lying space influence rest and growth rate.", dense: 0.74, bm25: 0.22, rerank: 0.41 },
  { id: "e", src: "calf-diseases.pdf", text: "Respiratory disease: nasal discharge, cough, raised temperature.", dense: 0.72, bm25: 0.12, rerank: 0.18 },
  { id: "f", src: "growth-benchmarks.pdf", text: "Expected daily gain for fattening calves by weight band and age.", dense: 0.7, bm25: 0.44, rerank: 0.79 },
  { id: "d", src: "feed-prices.csv", text: "Silage and barley price per ton, refreshed weekly.", dense: 0.69, bm25: 0.48, rerank: 0.22 },
];

function rankMap(key: "dense" | "bm25") {
  const sorted = [...CHUNKS].sort((a, b) => b[key] - a[key]);
  return Object.fromEntries(sorted.map((c, i) => [c.id, i + 1])) as Record<string, number>;
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export default function RagTrace() {
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const [stage, setStage] = useState(-1);
  const [typed, setTyped] = useState(0);
  const [ans, setAns] = useState(0);

  const scored = useMemo(() => {
    const rd = rankMap("dense");
    const rb = rankMap("bm25");
    const fused = CHUNKS.map((c) => ({ ...c, fused: 1 / (60 + rd[c.id]) + 1 / (60 + rb[c.id]) }));
    const max = Math.max(...fused.map((f) => f.fused));
    return fused.map((f) => ({ ...f, fusedNorm: f.fused / max }));
  }, []);

  useEffect(() => {
    let dead = false;
    if (reduce) {
      setTyped(QUERY.length);
      setStage(4);
      setAns(ANSWER.length);
      return;
    }
    const wait = async (ms: number) => {
      await sleep(ms);
      return dead;
    };
    (async () => {
      setTyped(0);
      setStage(-1);
      setAns(0);
      if (await wait(600)) return;
      for (let i = 1; i <= QUERY.length; i++) {
        if (await wait(24)) return;
        setTyped(i);
      }
      if (await wait(450)) return;
      setStage(0);
      if (await wait(1300)) return;
      setStage(1);
      if (await wait(1500)) return;
      setStage(2);
      if (await wait(1600)) return;
      setStage(3);
      if (await wait(1900)) return;
      setStage(4);
      for (let i = 1; i <= ANSWER.length; i += 3) {
        if (await wait(20)) return;
        setAns(Math.min(i + 2, ANSWER.length));
      }
    })();
    return () => {
      dead = true;
    };
  }, [run, reduce]);

  const rows = [...scored].sort((a, b) =>
    stage >= 3 ? b.rerank - a.rerank : stage === 2 ? b.fused - a.fused : b.dense - a.dense,
  );
  const keptOrder = [...scored].sort((a, b) => b.rerank - a.rerank).slice(0, 3).map((c) => c.id);

  return (
    <figure className="trace" aria-label="Animated trace of a retrieval-augmented question">
      <div className="trace-q">
        <span className="trace-label">Question</span>
        <p>
          {QUERY.slice(0, typed)}
          {stage < 0 && <span className="caret" aria-hidden="true" />}
        </p>
      </div>

      {stage >= 0 && (
        <motion.div
          className="trace-rw"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="trace-label">Rewritten for search</span>
          <p>{REWRITTEN}</p>
        </motion.div>
      )}

      <ol className="stages" aria-label="Pipeline stages">
        {STAGES.map((s, i) => (
          <li key={s} className={i <= stage ? "on" : ""} aria-current={i === stage ? "step" : undefined} data-now={i === stage}>
            {s}
          </li>
        ))}
      </ol>

      {stage >= 1 && (
        <ul className="chunks">
          {rows.map((c) => {
            const kept = stage >= 3 && keptOrder.includes(c.id);
            const dim = stage >= 3 && !kept;
            const label = stage >= 3 ? "reranker" : stage === 2 ? "RRF" : "cosine";
            const value = stage >= 3 ? c.rerank.toFixed(2) : stage === 2 ? c.fused.toFixed(4) : c.dense.toFixed(2);
            const pct = (stage >= 3 ? c.rerank : stage === 2 ? c.fusedNorm : c.dense) * 100;
            return (
              <motion.li
                key={c.id}
                layout={!reduce}
                transition={{ type: "spring", stiffness: 380, damping: 38 }}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: dim ? 0.4 : 1, y: 0 }}
                className={`chunk${kept ? " kept" : ""}`}
              >
                <div>
                  <span className="chunk-src">{c.src}</span>
                  <p className="chunk-text">
                    <span>{c.text}</span>
                    {kept && stage >= 4 && <sup className="cite"> [{keptOrder.indexOf(c.id) + 1}]</sup>}
                  </p>
                </div>
                <div className="score" aria-label={`${label} score ${value}`}>
                  <span className="score-val">{value}</span>
                  <span className="score-bar">
                    <motion.span animate={{ width: `${pct}%` }} transition={{ duration: reduce ? 0 : 0.5 }} />
                  </span>
                  <span className="score-label">{label}</span>
                </div>
              </motion.li>
            );
          })}
        </ul>
      )}

      {stage >= 4 && (
        <div className="trace-a">
          <span className="trace-label">Answer</span>
          <p>{ANSWER.slice(0, ans)}</p>
        </div>
      )}

      <figcaption>
        <span>
          Illustrative trace of the vet-RAG pipeline in my graduation project: hybrid search, RRF fusion, then bge-reranker-v2-m3.
        </span>
        <button type="button" className="link-btn" onClick={() => setRun((r) => r + 1)}>
          Replay trace
        </button>
      </figcaption>
    </figure>
  );
}
