import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <>
      <header>
        <a className="brand" href="#" aria-label="ClaimCheck home">
          <span className="brand-mark">✓</span>
          ClaimCheck
        </a>
        <nav>
          <a href="#how-it-works">How it works</a>
          <a href="#safety">Safety</a>
          <a className="nav-button" href="#report">Report an item</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div>
            <div className="eyebrow">Verified reunions</div>
            <h1>Lost. Found. <span>Verified.</span></h1>
            <p className="lead">
              Reunite people with what matters. ClaimCheck uses private ownership
              checks and protected messaging, so every handoff is safe.
            </p>
            <div className="actions" id="report">
              <a className="action primary" href="mailto:hello@claimcheck.example?subject=I found an item">
                I found something
              </a>
              <a className="action secondary" href="mailto:hello@claimcheck.example?subject=I lost an item">
                I'm looking for something
              </a>
            </div>
          </div>

          <div className="visual" aria-label="Example found item">
            <div className="card found-card">
              <div className="photo" role="img" aria-label="Green backpack" />
              <h3>Green backpack</h3>
              <p>Found near Central Station · 2h ago</p>
            </div>
            <div className="card verified-card">
              <div className="check">✓</div>
              <div>
                <strong>Ownership verified</strong>
                <span>Protected handoff confirmed</span>
              </div>
            </div>
          </div>
        </section>

        <section className="steps" id="how-it-works">
          <article className="step">
            <span className="step-number">01</span>
            <div><h2>Report securely</h2><p>Add an item and keep identifying details private.</p></div>
          </article>
          <article className="step" id="safety">
            <span className="step-number">02</span>
            <div><h2>Verify ownership</h2><p>Use private questions to confirm the right owner.</p></div>
          </article>
          <article className="step">
            <span className="step-number">03</span>
            <div><h2>Arrange a reunion</h2><p>Coordinate a safe, protected handoff.</p></div>
          </article>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
