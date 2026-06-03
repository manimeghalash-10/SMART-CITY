import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // 🧹 Clear stored login data (if you use it)
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    sessionStorage.clear();

    // ⏳ Redirect after short delay (for UX feel)
    const timer = setTimeout(() => {
      navigate("/");
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>🔒 Logging out...</h2>
        <p>Please wait while we secure your session</p>
        <div style={styles.loader}></div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at top, #0f172a, #020617)",
    color: "white",
    fontFamily: "Segoe UI",
  },
  card: {
    textAlign: "center",
    padding: "30px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 0 20px rgba(0,255,255,0.2)",
  },
  loader: {
    marginTop: "15px",
    width: "40px",
    height: "40px",
    border: "4px solid rgba(255,255,255,0.2)",
    borderTop: "4px solid #00ffff",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginLeft: "auto",
    marginRight: "auto",
  }
};

// ⚠️ Add this globally in CSS if needed
/*
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
*/

export default Logout;