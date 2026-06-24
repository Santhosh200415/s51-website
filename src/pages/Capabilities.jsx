import React from "react";
import "./Capabilities.css";
import Navbar from "../components/Navbar";

function Capabilities() {
  return (
    <>
      <Navbar />

      <div className="capabilities">

        {/* HERO */}

        <section className="cap-hero">
          <span>Capabilities</span>

          <h1>
            Combining strategy,
            creativity, technology,
            and execution to drive growth.
          </h1>

          <p>
            We help ambitious organizations navigate change,
            unlock opportunities, and build lasting competitive
            advantages through integrated consulting, design,
            digital transformation, and technology solutions.
          </p>
        </section>

        {/* CAPABILITIES GRID */}

        <section className="cap-grid">

          <div className="cap-item">
            <h2>Business Strategy</h2>
            <p>
              Market analysis, growth strategy, transformation
              planning, organizational alignment, and business
              model innovation designed for sustainable success.
            </p>
          </div>

          <div className="cap-item">
            <h2>Brand & Marketing</h2>
            <p>
              Brand positioning, identity systems, storytelling,
              content strategy, digital marketing, and customer
              engagement that creates meaningful connections.
            </p>
          </div>

          <div className="cap-item">
            <h2>Experience Design</h2>
            <p>
              User experience design, customer journey mapping,
              product design, interface systems, and service
              experiences that improve engagement and retention.
            </p>
          </div>

          <div className="cap-item">
            <h2>Technology & Innovation</h2>
            <p>
              Software development, AI solutions, automation,
              cloud infrastructure, enterprise platforms, and
              digital ecosystems built for scale.
            </p>
          </div>

          <div className="cap-item">
            <h2>Data & Intelligence</h2>
            <p>
              Business intelligence, analytics, dashboards,
              reporting systems, and actionable insights that
              support smarter decision-making.
            </p>
          </div>

          <div className="cap-item">
            <h2>Transformation</h2>
            <p>
              End-to-end transformation programs focused on
              operational excellence, efficiency improvement,
              innovation, and long-term value creation.
            </p>
          </div>

        </section>

        {/* PROCESS */}

        <section className="cap-process">

          <div className="process-header">
            <span>Our Approach</span>

            <h2>
              A proven framework
              for delivering impact.
            </h2>
          </div>

          <div className="process-grid">

            <div className="process-card">
              <span>01</span>
              <h3>Discover</h3>
              <p>
                Researching challenges, identifying opportunities,
                understanding customers, and defining objectives.
              </p>
            </div>

            <div className="process-card">
              <span>02</span>
              <h3>Strategize</h3>
              <p>
                Building actionable roadmaps, aligning priorities,
                and creating measurable plans for success.
              </p>
            </div>

            <div className="process-card">
              <span>03</span>
              <h3>Create</h3>
              <p>
                Designing solutions, experiences, systems, and
                technologies that solve real business problems.
              </p>
            </div>

            <div className="process-card">
              <span>04</span>
              <h3>Execute</h3>
              <p>
                Delivering projects through collaboration,
                agility, technical expertise, and precision.
              </p>
            </div>

            <div className="process-card">
              <span>05</span>
              <h3>Optimize</h3>
              <p>
                Measuring performance, refining strategies,
                and continuously improving outcomes.
              </p>
            </div>

            <div className="process-card">
              <span>06</span>
              <h3>Scale</h3>
              <p>
                Supporting growth through innovation,
                automation, and operational excellence.
              </p>
            </div>

          </div>

        </section>

        {/* INDUSTRIES */}

        <section className="industries-section">

          <span>Industries</span>

          <h2>
            Deep expertise across
            modern industries.
          </h2>

          <div className="industries-grid">

            <div className="industry-card">
              <div className="industry-icon">💻</div>
              <h3>Technology</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🏥</div>
              <h3>Healthcare</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🏦</div>
              <h3>Financial Services</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🛒</div>
              <h3>Retail & E-Commerce</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🏭</div>
              <h3>Manufacturing</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🎓</div>
              <h3>Education</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🏢</div>
              <h3>Real Estate</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🚚</div>
              <h3>Logistics</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">⚡</div>
              <h3>Energy</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🏨</div>
              <h3>Hospitality</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🏛️</div>
              <h3>Government</h3>
            </div>

            <div className="industry-card">
              <div className="industry-icon"> 💡 </div>
              <h3>Startups</h3>
            </div>

          </div>

        </section>

        {/* RESULTS */}

        <section className="cap-results">

          <span>Results</span>

          <h2>
            Delivering measurable
            business outcomes.
          </h2>

          <div className="results-grid">

            <div>
              <h3>Growth</h3>
              <p>
                Accelerating revenue, customer acquisition,
                and market expansion opportunities.
              </p>
            </div>

            <div>
              <h3>Efficiency</h3>
              <p>
                Streamlining operations and improving
                productivity through technology.
              </p>
            </div>

            <div>
              <h3>Innovation</h3>
              <p>
                Building future-ready capabilities that
                create competitive advantages.
              </p>
            </div>

            <div>
              <h3>Transformation</h3>
              <p>
                Helping organizations adapt and thrive
                in rapidly changing markets.
              </p>
            </div>

          </div>

        </section>

        {/* CTA */}

        <section className="cap-cta">

          <span>Partner With Us</span>

          <h2>
            Building what's next,
            together.
          </h2>

          <p>
            From strategy and branding to technology
            and transformation, we help organizations
            create lasting impact and sustainable growth.
          </p>

          <button>
            Start A Conversation
          </button>

        </section>

      </div>
    </>
  );
}

export default Capabilities;