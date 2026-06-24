import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Capabilities from "./pages/Capabilities";
import Work from "./pages/Work";
import Insights from "./pages/Insights";
import Contact from "./pages/Contact";

import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/capabilities"
          element={<Capabilities />}
        />

        <Route
          path="/work"
          element={<Work />}
        />

        <Route
          path="/insights"
          element={<Insights />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* 404 */}

        <Route
          path="*"
          element={
            <div
              style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                textAlign: "center",
              }}
            >
              <h1
                style={{
                  fontSize: "4rem",
                  color: "#111",
                }}
              >
                404
              </h1>

              <p
                style={{
                  color: "#666",
                }}
              >
                Page Not Found
              </p>
            </div>
          }
        />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;