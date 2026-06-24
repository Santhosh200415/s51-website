import Navbar from "../components/Navbar";
import Services from "../components/Services";
import "./Home.css";
import React from "react";
function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}

      <section className="home-hero">

        <span>Strategy. Transformation. Growth.</span>

        <h1>
          Helping organizations
          navigate complexity
          and create meaningful change.
        </h1>

        <p>
          We partner with ambitious leaders and
          organizations to solve complex challenges,
          uncover opportunities, and build businesses
          designed for what comes next.
        </p>

      </section>

      {/* INTRO */}

      <section className="intro-section">

        <div className="intro-left">
          <span>Who We Are</span>
        </div>

        <div className="intro-right">

          <h2>
            Every organization reaches a moment
            where clarity becomes its greatest asset.
          </h2>

          <p>
            Growth brings complexity. Markets evolve.
            Customer expectations shift. Technology
            accelerates.
          </p>

          <p>
            We help organizations navigate those moments
            with confidence, bringing together strategy,
            experience, innovation, and execution.
          </p>

        </div>

      </section>

      <Services />

      {/* THINKING */}

      <section className="thinking-section">

        <span>How We Think</span>

        <h2>
          Better questions create
          better outcomes.
        </h2>

        <div className="thinking-grid">

          <div>
            <h3>Discover</h3>

            <p>
              Understanding context before
              pursuing solutions.
            </p>
          </div>

          <div>
            <h3>Challenge</h3>

            <p>
              Questioning assumptions and
              uncovering opportunities.
            </p>
          </div>

          <div>
            <h3>Create</h3>

            <p>
              Designing meaningful solutions
              that drive progress.
            </p>
          </div>

        </div>

      </section>

      {/* VALUE */}

      <section className="value-section">

        <span>Where We Create Value</span>

        <div className="value-grid">

          <div>
            <h3>Business Transformation</h3>
            <p>
              Helping organizations evolve with
              changing market realities.
            </p>
          </div>

          <div>
            <h3>Customer Experience</h3>
            <p>
              Creating meaningful interactions
              that strengthen relationships.
            </p>
          </div>

          <div>
            <h3>Innovation Strategy</h3>
            <p>
              Identifying opportunities for
              sustainable growth.
            </p>
          </div>

          <div>
            <h3>Digital Evolution</h3>
            <p>
              Building future-ready capabilities
              through technology.
            </p>
          </div>

        </div>

      </section>

      {/* PERSPECTIVES */}

      <section className="perspectives">

        <span>Perspectives</span>

        <h2>
          Ideas that inspire action.
        </h2>

        <div className="perspective-list">

          <div>
            The organizations that thrive tomorrow
            are building adaptability today.
          </div>

          <div>
            Innovation begins with understanding,
            not technology.
          </div>

          <div>
            Sustainable growth requires clarity,
            alignment, and action.
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="final-cta">

        <h2>
          Every meaningful partnership
          starts with a conversation.
        </h2>

        <p>
          Let's explore what's possible.
        </p>

        <button>
          Start A Conversation →
        </button>

      </section>
    </>
  );
}

export default Home;