import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../Components/Navbar";

import homeImg from "../assets/Home.jpg";
import aboutImg from "../assets/About.jpg";
import servicesImg from "../assets/Services.jpg";
import logo from "../assets/Logo.jpg";

function Home() {

  // BACKEND MESSAGE
  const [backendMessage, setBackendMessage] = useState("");

  // CONTACT FORM
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // LOAD BACKEND TEST
  useEffect(() => {

    fetch("http://localhost:8081/api/test")
      .then((response) => response.text())
      .then((data) => {
        setBackendMessage(data);
      })
      .catch((error) => {
        console.log("Backend Error:", error);
      });

  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setContactData({
      ...contactData,
      [e.target.name]: e.target.value,
    });

  };

  // HANDLE FORM SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:8080/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(contactData),
        }
      );

      const data = await response.text();

      alert(data);

      setContactData({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {

      console.log(error);
      alert("Error connecting backend");

    }

  };

  const inputStyle = {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "14px",
    width: "100%",
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  const sectionStyle = (bg) => ({
    padding: "120px 20px",
    minHeight: "90vh",
    background: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  });

  return (

    <div style={{ fontFamily: "sans-serif" }}>

      <Navbar />

      {/* HERO */}
      <section
        id="home"
        style={{
          backgroundImage: `url(${homeImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          position: "relative",
        }}
      >

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            color: "white",
            textAlign: "center",
            paddingTop: "220px",
          }}
        >

          <h1 style={{ fontSize: "52px" }}>
            <img
              src={logo}
              alt="logo"
              style={{ width: "60px" }}
            />
            martCity
          </h1>

          <p style={{ color: "#cbd5e1" }}>
            Your digital smart ecosystem for modern living
          </p>

          {/* BACKEND STATUS */}
          <h3 style={{ color: "#38bdf8", marginTop: "20px" }}>
            {backendMessage}
          </h3>

        </div>
      </section>

      {/* ABOUT TITLE */}
      <div style={{ textAlign: "center", padding: "80px 20px 40px" }}>
        <h2 style={{ fontSize: "42px" }}>
          What is Smart City?
        </h2>

        <p style={{ color: "#666" }}>
          Understanding the SmartCity ecosystem
        </p>
      </div>

      {/* ABOUT SECTION */}
      <section id="about" style={sectionStyle(aboutImg)}>

        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "50px",
            color: "white",
            alignItems: "center",
          }}
        >

          <div style={{ flex: "1", minWidth: "250px" }}>
            <h3 style={{ fontSize: "34px" }}>
              🌆 What is Smart City?
            </h3>

            <p style={{ color: "#cbd5e1", lineHeight: "1.6" }}>
              A Smart City is an advanced urban system where technology is used
              to connect and improve essential services such as education,
              healthcare, transportation, agriculture, and daily living activities.
            </p>
          </div>

          <div
            style={{
              flex: "2",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >

            {[
              {
                title: "🏙️ Connected Services",
                desc: "All systems connected in one platform.",
              },
              {
                title: "⚙️ Smart Technology",
                desc: "Uses AI & IoT systems.",
              },
              {
                title: "⏱️ Time Saving",
                desc: "Faster service access.",
              },
              {
                title: "🌍 Better Living",
                desc: "Improves quality of life.",
              },
              {
                title: "📊 Data-Based Decisions",
                desc: "Real-time data usage.",
              },
              {
                title: "🌱 Sustainable Development",
                desc: "Eco-friendly systems.",
              },
            ].map((item, i) => (

              <motion.div
                key={i}
                custom={i}
                variants={cardVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{
                  background: "rgba(255,255,255,0.1)",
                  padding: "25px",
                  borderRadius: "12px",
                  backdropFilter: "blur(6px)",
                }}
              >

                <h3>{item.title}</h3>

                <p style={{ color: "#cbd5e1" }}>
                  {item.desc}
                </p>

              </motion.div>

            ))}

          </div>
        </div>
      </section>

      {/* SERVICES TITLE */}
      <div style={{ textAlign: "center", padding: "80px 20px 40px" }}>

        <h2 style={{ fontSize: "42px" }}>
          Smart Services
        </h2>

        <p style={{ color: "#666" }}>
          Everything connected in one platform
        </p>

      </div>

      {/* SERVICES SECTION */}
      <section id="services" style={sectionStyle(servicesImg)}>

        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "50px",
            color: "white",
            alignItems: "center",
          }}
        >

          <div style={{ flex: "1", minWidth: "280px" }}>

            <h3 style={{ fontSize: "34px" }}>
              🚀 Smart Services Overview
            </h3>

            <p style={{ color: "#cbd5e1", lineHeight: "1.7" }}>
              Our Smart City platform connects all essential services in one place.
            </p>

          </div>

          <div
            style={{
              flex: "2",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "25px",
            }}
          >

            {[
              {
                title: "📚 Digital Library",
                desc: "Access books anytime.",
              },
              {
                title: "🏥 Smart Healthcare",
                desc: "Online health tracking.",
              },
              {
                title: "🚜 Smart Farming",
                desc: "AI crop monitoring.",
              },
              {
                title: "🏃 Fitness Tracker",
                desc: "Health monitoring system.",
              },
              {
                title: "🎓 Smart Education",
                desc: "E-learning platform.",
              },
            ].map((item, i) => (

              <motion.div
                key={i}
                custom={i}
                variants={cardVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{
                  background: "rgba(255,255,255,0.12)",
                  padding: "25px",
                  borderRadius: "15px",
                  textAlign: "center",
                  backdropFilter: "blur(8px)",
                }}
              >

                <h3>{item.title}</h3>

                <p style={{ color: "#cbd5e1" }}>
                  {item.desc}
                </p>

              </motion.div>

            ))}

          </div>
        </div>
      </section>

      {/* CONTACT TITLE */}
      <div style={{ textAlign: "center", padding: "80px 20px 40px" }}>

        <h2 style={{ fontSize: "42px" }}>
          Contact Us
        </h2>

        <p style={{ color: "#666" }}>
          Get Support Now
        </p>

      </div>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        style={{
          background: "#0f172a",
          color: "white",
          padding: "120px 20px",
          minHeight: "90vh",
        }}
      >

        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "50px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >

          {/* LEFT */}
          <div style={{ flex: "1", minWidth: "280px", lineHeight: "1.8" }}>

            <h3 style={{ fontSize: "28px" }}>
              Contact Info
            </h3>

            <p>📍 Bengaluru</p>

            <p>📞 +91 9917442288</p>

            <p>📧 enquiry@blearnonline.com</p>

          </div>

          {/* RIGHT FORM */}
          <div
            style={{
              flex: "1",
              minWidth: "300px",
              background: "rgba(255,255,255,0.05)",
              padding: "30px",
              borderRadius: "15px",
              backdropFilter: "blur(8px)",
            }}
          >

            <h3 style={{ marginBottom: "20px" }}>
              Send Message
            </h3>

            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={contactData.name}
                onChange={handleChange}
                style={inputStyle}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={contactData.email}
                onChange={handleChange}
                style={inputStyle}
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                value={contactData.message}
                onChange={handleChange}
                style={{
                  ...inputStyle,
                  resize: "none",
                }}
                required
              />

              <button
                type="submit"
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  border: "none",
                  background: "#38bdf8",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Send Message
              </button>

            </form>
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "60px",
            color: "#94a3b8",
          }}
        >
          © Copyright 2025 SmartCity.
          All rights reserved.
        </div>

      </section>
    </div>
  );
}

export default Home;