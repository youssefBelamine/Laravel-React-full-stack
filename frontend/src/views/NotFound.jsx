import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      textAlign: "center",
      backgroundColor: "#f9f9f9",
      fontFamily: "Arial, sans-serif",
      padding: "0 20px",
    },
    title: {
      fontSize: "6rem",
      fontWeight: "bold",
      color: "#ff4d4f",
      margin: 0,
      position: "relative",
    },
    subtitle: {
      fontSize: "1.2rem",
      margin: "20px 0 40px",
      color: "#333",
    },
    btn: {
      padding: "12px 24px",
      backgroundColor: "#007bff",
      color: "#fff",
      borderRadius: "6px",
      textDecoration: "none",
      fontWeight: "bold",
      transition: "background 0.3s",
    },
    btnHover: {
      backgroundColor: "#0056b3",
    },
  };

  // Handle hover effect
  const [hover, setHover] = useState(false);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>404</h1>
      <p style={styles.subtitle}>
        Oops! The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        style={hover ? { ...styles.btn, ...styles.btnHover } : styles.btn}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        Go Back Home
      </Link>
    </div>
  );
}
