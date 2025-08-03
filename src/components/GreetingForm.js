import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const GreetingForm = () => {
  const [name, setName] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const navigate = useNavigate();

  const handleGenerate = () => {
    if (name.trim()) {
      const url = `${window.location.origin}/greet?name=${encodeURIComponent(name.trim())}`;
      setGeneratedLink(url);
    }
  };

  const handleGoToGreeting = () => {
    navigate(`/greet?name=${encodeURIComponent(name.trim())}`);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🎉 Friendship Day Message Generator 🎉</h2>
      <input
        type="text"
        placeholder="Enter your friend's name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
      />
      <div style={styles.buttonGroup}>
        <button onClick={handleGenerate} style={styles.button}>Generate Link</button>
        <button onClick={handleGoToGreeting} style={{ ...styles.button, backgroundColor: "#0e6ba8" }}>
          See Preview
        </button>
      </div>
      {generatedLink && (
        <div style={styles.resultBox}>
          <p>📎 Share this link with your friend:</p>
          <a href={generatedLink} target="_blank" rel="noopener noreferrer" style={styles.link}>
            {generatedLink}
          </a>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    marginTop: "80px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif"
  },
  heading: {
    fontSize: "28px",
    marginBottom: "30px",
    color: "#064273"
  },
  input: {
    padding: "12px 16px",
    width: "250px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  buttonGroup: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "10px"
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#0582ca",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  resultBox: {
    marginTop: "30px",
    backgroundColor: "#f0faff",
    padding: "20px",
    borderRadius: "10px",
    width: "90%",
    maxWidth: "600px",
    margin: "30px auto",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  },
  link: {
    wordBreak: "break-all",
    color: "#0077cc",
    textDecoration: "none",
    fontWeight: "bold"
  }
};

export default GreetingForm;
