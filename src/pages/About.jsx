import React from "react";
import Navbar from "../components/Navbar";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      {/* HERO */}

      <section className="about-hero">

        <div className="about-overlay"></div>

        <div className="about-hero-content">

          <span>Who We Are</span>

          <h1>
            Building the future
            through strategy,
            technology, and
            meaningful innovation.
          </h1>

          <p>
            We help organizations transform complexity
            into opportunity, align vision with execution,
            and create sustainable growth in an ever-changing world.
          </p>

        </div>

      </section>

      {/* STATS */}

      <section className="about-stats">

        <div className="stat-card">
          <h2>700+</h2>
          <p>Professionals</p>
        </div>

        <div className="stat-card">
          <h2>620+</h2>
          <p>Clients Worldwide</p>
        </div>

        <div className="stat-card">
          <h2>1156+</h2>
          <p>Projects Delivered</p>
        </div>

        <div className="stat-card">
          <h2>45+</h2>
          <p>Global Collaborations</p>
        </div>

      </section>

      {/* STORY */}

      <section className="about-story">

        <div className="story-left">

          <span>Our Story</span>

        </div>

        <div className="story-right">

          <h2>
            We believe every challenge
            contains an opportunity.
          </h2>

          <p>
            The modern business landscape moves faster
            than ever before. Markets shift, technologies
            evolve, and customer expectations continue
            to rise.
          </p>

          <p>
            Our role is to help organizations navigate
            uncertainty with confidence, transforming
            challenges into strategic advantages and
            opportunities for growth.
          </p>

        </div>

      </section>

      {/* BELIEFS */}

      <section className="beliefs">

        <span>What We Believe</span>

        <div className="belief-grid">

          <div>
            <h3>Think Long Term</h3>

            <p>
              Sustainable success is built through vision,
              discipline, and consistency.
            </p>
          </div>

          <div>
            <h3>People Drive Progress</h3>

            <p>
              Great organizations are powered by
              exceptional teams and leadership.
            </p>
          </div>

          <div>
            <h3>Innovation Creates Value</h3>

            <p>
              Innovation should solve meaningful problems
              and create measurable outcomes.
            </p>
          </div>

          <div>
            <h3>Execution Matters</h3>

            <p>
              Strategy only succeeds when translated
              into action and results.
            </p>
          </div>

        </div>

      </section>

      {/* APPROACH */}

      <section className="approach">

        <span>Our Approach</span>

        <h2>
          A proven framework for
          solving complex challenges
          and accelerating growth.
        </h2>

        <div className="approach-list">

          <div>
            <h3>01 — Discover</h3>

            <p>
              Understand the organization,
              market dynamics, opportunities,
              and business goals.
            </p>
          </div>

          <div>
            <h3>02 — Define</h3>

            <p>
              Establish priorities, align stakeholders,
              and build a clear strategic direction.
            </p>
          </div>

          <div>
            <h3>03 — Transform</h3>

            <p>
              Design and implement innovative
              solutions that create measurable value.
            </p>
          </div>

          <div>
            <h3>04 — Scale</h3>

            <p>
              Enable sustainable growth through
              technology, optimization, and execution.
            </p>
          </div>

        </div>

      </section>

      {/* LEADERSHIP QUOTE */}

      <section className="about-quote">

        <h2>
          “Organizations that embrace change
          today create the opportunities
          of tomorrow.”
        </h2>

      </section>

      {/* CTA */}

      <section className="about-cta">

        <div className="about-cta-content">

          <span>Let's Build Together</span>

          <h2>
            Building organizations
            designed for what comes next.
          </h2>

          <p>
            From digital transformation and technology
            solutions to strategy, innovation, and growth,
            we're ready to help you move forward.
          </p>

          <button>
            Start A Conversation
          </button>

        </div>

      </section>

    </>
  );
}

export default About;