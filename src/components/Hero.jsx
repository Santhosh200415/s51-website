import desktopVideo from "../assets/hero-video.mp4";
import mobileVideo from "../assets/hero-mobile.mp4";
import React from "react";

function Hero() {
  return (
    <section className="hero">

      <video
        className="video desktop-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={desktopVideo} type="video/mp4" />
      </video>

      <video
        className="video mobile-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={mobileVideo} type="video/mp4" />
      </video>

    </section>
  );
}

export default Hero;