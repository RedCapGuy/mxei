"use client";

import { useState } from "react";
import portfolio from "../data/portfolio";
import Reveal from "./Reveal";

export default function Portfolio() {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <section>
      <Reveal>
        <h2>Portfolio</h2>
      </Reveal>

      <div className="portfolio-grid">
        {portfolio.map((item, i) => (
          <Reveal key={i}>
            <div
              className="portfolio-card"
              onClick={() => setActiveItem(item)}
            >
              <img src={item.image} alt={item.title} />
              <div className="portfolio-overlay">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {activeItem && (
        <div className="modal-backdrop" onClick={() => setActiveItem(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={activeItem.image} alt={activeItem.title} />
            <div className="modal-text">
              <h3>{activeItem.title}</h3>
              <p>{activeItem.description}</p>
            </div>
            <button
              className="modal-close"
              onClick={() => setActiveItem(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

