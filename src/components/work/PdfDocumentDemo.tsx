"use client";

import { useId, useState } from "react";
import example from "@/resources/pdf-document-demo.json";
import styles from "./PdfDocumentDemo.module.scss";

const pdfUrl = `/demos/pdf-document-intelligence/${example.source_pdf}`;

export function PdfDocumentDemo() {
  const [revealed, setRevealed] = useState(false);
  const id = useId();
  const titleId = `${id}-title`;
  const answerId = `${id}-answer`;

  return (
    <section className={styles.demo} aria-labelledby={titleId}>
      <p className={styles.eyebrow}>Precomputed PDF Q&A</p>
      <h3 id={titleId}>Explore the synthetic document</h3>
      <p className={styles.notice}>
        Precomputed example — displays saved illustrative data. No model or backend request is made.
      </p>
      <p className={styles.links}>
        <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
          View the synthetic PDF
        </a>
        <a href={pdfUrl} download={example.source_pdf}>
          Download PDF
        </a>
      </p>
      <p className={styles.label}>Saved question</p>
      <button
        type="button"
        className={styles.question}
        aria-expanded={revealed}
        aria-controls={answerId}
        onClick={() => setRevealed((previous) => !previous)}
      >
        {example.question}
        <span>{revealed ? "Hide saved answer" : "Reveal saved answer"}</span>
      </button>
      <div id={answerId} className={styles.answer} hidden={!revealed} aria-live="polite">
        <h4>Saved illustrative answer</h4>
        <p>{example.answer}</p>
        {example.citations.map((citation) => (
          <figure
            className={styles.source}
            key={`${citation.document_name}-${citation.physical_page_number}`}
          >
            <figcaption>
              {citation.document_name} · Physical PDF page {citation.physical_page_number}
            </figcaption>
            <blockquote>{citation.snippet}</blockquote>
          </figure>
        ))}
        <p className={styles.label}>{example.notice}</p>
      </div>
    </section>
  );
}
