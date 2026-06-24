import React from "react";
import Navbar from "../components/Navbar";
import "./contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact-page">

        {/* HERO */}

        <section className="contact-hero">

          <span>Contact</span>

          <h1>
            Start a conversation
            about what comes next.
          </h1>

          <p>
            Whether you're exploring a new opportunity,
            planning a transformation initiative, or
            looking for a fresh perspective, we'd love
            to hear from you.
          </p>

        </section>

        {/* CONTACT CONTENT */}

        <section className="contact-content">

          {/* LEFT SIDE */}

          <div className="contact-info">

            <h2>Let's Connect</h2>

            <p>
              We partner with ambitious organizations
              seeking growth, innovation, transformation,
              and measurable business impact.
            </p>

            <div className="contact-details">

              <div>
                <h4>Email</h4>
                <p>hello@manovate.co.in</p>
              </div>

              <div>
                <h4>Phone</h4>
                <p>+91 72999 29590</p>
              </div>

              <div>
                <h4>Location</h4>
                <p>
                  Chennai, Tamil Nadu,
                  India
                </p>
              </div>

              <div>
                <h4>Business Hours</h4>
                <p>
                  Monday - Saturday
                  <br />
                  9:00 AM - 6:00 PM
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="contact-form">

            <form>

              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Email Address"
              />

              <input
                type="text"
                placeholder="Company Name"
              />

              <input
                type="text"
                placeholder="Subject"
              />

              <textarea
                placeholder="Tell us about your project, requirements, or business goals..."
              ></textarea>

              <button type="submit">
                Send Message
              </button>

            </form>

          </div>

        </section>

        {/* EXTRA SECTION */}

        <section
          style={{
            padding: "180px 8%",
            textAlign: "center",
            background: "#fff8f3"
          }}
        >

          <span
            style={{
              color: "#ff6b00",
              textTransform: "uppercase",
              letterSpacing: "2px"
            }}
          >
            Partnership Starts Here
          </span>

          <h2
            style={{
              fontSize: "clamp(3rem,6vw,5rem)",
              margin: "25px 0",
              color: "#111"
            }}
          >
            Let's build something
            meaningful together.
          </h2>

          <p
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              color: "#666",
              lineHeight: "1.8"
            }}
          >
            From digital transformation and technology
            solutions to strategy and growth initiatives,
            our team is ready to help you move forward.
          </p>

        </section>

      </div>
    </>
  );
}

export default Contact;