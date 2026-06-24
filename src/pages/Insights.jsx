import React from "react";
import "./Insights.css";
import Navbar from "../components/Navbar";

function Insights() {
  return (
    <>
      <Navbar />

      <div className="insights">

        {/* HERO */}

        <section className="insight-hero">

          <span>Insights</span>

          <h1>
            Ideas shaping
            the future of
            business.
          </h1>

          <p>
            Perspectives on strategy, leadership,
            innovation, transformation, technology,
            and growth from our team.
          </p>

        </section>

        {/* FEATURED INSIGHT */}

        <section className="featured-insight">

          <div className="featured-content">

            <span>Featured Insight</span>

            <h2>
              Why the most successful
              organizations are redesigning
              for adaptability.
            </h2>

            <p>
              In a rapidly changing world,
              organizations that build adaptive
              capabilities outperform competitors
              and create long-term resilience.
            </p>

            <button>Read Article</button>

          </div>

        </section>

        {/* ARTICLES */}

        <section className="articles-section">

          <div className="section-header">

            <span>Latest Articles</span>

            <h2>
              Thinking &
              Perspectives
            </h2>

          </div>

          <div className="articles-grid">

            <div className="article-card">

              <div className="article-image"></div>

              <div className="article-content">

                <span>Strategy</span>

                <h3>
                  Why adaptability has become
                  the most valuable business capability.
                </h3>

                <p>
                  Organizations that adapt faster create
                  sustainable advantages in changing markets.
                </p>

              </div>

            </div>

            <div className="article-card">

              <div className="article-image"></div>

              <div className="article-content">

                <span>Leadership</span>

                <h3>
                  The future belongs to organizations
                  that learn faster.
                </h3>

                <p>
                  Continuous learning enables innovation,
                  resilience, and long-term growth.
                </p>

              </div>

            </div>

            <div className="article-card">

              <div className="article-image"></div>

              <div className="article-content">

                <span>Innovation</span>

                <h3>
                  Innovation starts with asking
                  better questions.
                </h3>

                <p>
                  The best solutions emerge from deeper
                  curiosity and bold thinking.
                </p>

              </div>

            </div>

            <div className="article-card">

              <div className="article-image"></div>

              <div className="article-content">

                <span>Technology</span>

                <h3>
                  How AI is transforming
                  business decision making.
                </h3>

                <p>
                  Data-driven intelligence is changing
                  how organizations operate and scale.
                </p>

              </div>

            </div>

            <div className="article-card">

              <div className="article-image"></div>

              <div className="article-content">

                <span>Growth</span>

                <h3>
                  Building scalable organizations
                  for the next decade.
                </h3>

                <p>
                  Sustainable growth requires systems,
                  culture, and strategic focus.
                </p>

              </div>

            </div>

            <div className="article-card">

              <div className="article-image"></div>

              <div className="article-content">

                <span>Transformation</span>

                <h3>
                  Digital transformation
                  beyond technology.
                </h3>

                <p>
                  Successful transformation starts with
                  people, leadership, and execution.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* QUOTE */}

        <section className="insight-quote">

          <h2>
            “The organizations that thrive
            tomorrow are the ones willing
            to rethink today.”
          </h2>

        </section>

        {/* CTA */}

        <section className="insight-cta">

          <span>Stay Connected</span>

          <h2>
            Explore ideas that
            drive meaningful change.
          </h2>

          <button>
            View All Insights
          </button>

        </section>

      </div>
    </>
  );
}

export default Insights;