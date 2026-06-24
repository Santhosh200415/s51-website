import React from "react";
import "./Work.css";
import Navbar from "../components/Navbar";

function Work() {
  return (
    <>
      <Navbar />

      <div className="work">

        {/* HERO */}

        <section className="work-hero">

          <span>Selected Work</span>

          <h1>
            Creating measurable impact
            through strategy, technology
            and execution.
          </h1>

          <p>
            Explore how we help organizations transform
            operations, accelerate growth, and build
            future-ready businesses.
          </p>

        </section>

        {/* PROJECT 1 */}

        <section className="project-showcase">

          <div className="project-image">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978"
              alt=""
            />
          </div>

          <div className="project-content">

            <span>Digital Transformation</span>

            <h2>
              Enterprise Process Modernization
            </h2>

            <p>
              Redesigned operational workflows and
              implemented digital systems to improve
              efficiency, scalability and visibility.
            </p>

            <div className="project-stats">
              <div>
                <h3>40%</h3>
                <p>Faster Operations</p>
              </div>

              <div>
                <h3>3x</h3>
                <p>Productivity Growth</p>
              </div>
            </div>

          </div>

        </section>

        {/* PROJECT 2 */}

        <section className="project-showcase reverse">

          <div className="project-image">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f"
              alt=""
            />
          </div>

          <div className="project-content">

            <span>Technology Consulting</span>

            <h2>
              Cloud Migration Strategy
            </h2>

            <p>
              Developed and executed a cloud-first
              transformation roadmap for improved
              reliability and performance.
            </p>

            <div className="project-stats">
              <div>
                <h3>99.9%</h3>
                <p>Availability</p>
              </div>

              <div>
                <h3>50%</h3>
                <p>Cost Reduction</p>
              </div>
            </div>

          </div>

        </section>

        {/* PROJECT 3 */}

        <section className="project-showcase">

          <div className="project-image">
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a"
              alt=""
            />
          </div>

          <div className="project-content">

            <span>Business Growth</span>

            <h2>
              Market Expansion Strategy
            </h2>

            <p>
              Supported business growth initiatives
              through customer insights, market research
              and execution planning.
            </p>

            <div className="project-stats">
              <div>
                <h3>5+</h3>
                <p>New Markets</p>
              </div>

              <div>
                <h3>120%</h3>
                <p>Revenue Growth</p>
              </div>
            </div>

          </div>

        </section>

      </div>
    </>
  );
}

export default Work;