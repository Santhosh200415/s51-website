import "./Services.css";
import React from "react";

function Services() {
  const services = [
    {
      number: "01",
      title: "Business Strategy",
      description:
        "Helping organizations identify opportunities, navigate challenges, and create sustainable growth strategies."
    },
    {
      number: "02",
      title: "Digital Transformation",
      description:
        "Reimagining processes, technology, and customer experiences to build future-ready organizations."
    },
    {
      number: "03",
      title: "AI & Technology Advisory",
      description:
        "Guiding businesses in leveraging data, artificial intelligence, and emerging technologies for competitive advantage."
    },
    {
      number: "04",
      title: "Brand & Market Positioning",
      description:
        "Creating distinctive brands, compelling narratives, and meaningful market presence."
    },
    {
      number: "05",
      title: "Experience Design",
      description:
        "Designing digital experiences that connect with users and drive measurable business outcomes."
    },
    {
      number: "06",
      title: "Growth & Innovation",
      description:
        "Helping ambitious organizations scale, innovate, and unlock new opportunities."
    }
  ];

  return (
    <section className="services-section">
      <div className="services-container">

        <div className="services-header">
          <span>Capabilities</span>

          <h2>
            Helping organizations move forward
            with clarity, confidence, and purpose.
          </h2>

          <p>
            We partner with leaders and organizations
            to solve complex challenges, uncover opportunities,
            and create meaningful transformation.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-item" key={index}>

              <span className="service-number">
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;