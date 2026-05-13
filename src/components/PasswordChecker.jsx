import { useState } from "react";

import Header from "./Header";

import "../App.css";

export default function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numbers: /[0-9]/.test(password),
    symbols: /[^A-Za-z0-9]/.test(password),
  };

  const passed = Object.values(checks).filter(Boolean).length;
  let strength = "WEAK";
  let strengthColor = "#ff4d4d";

  if (passed === 2) {
    strength = "MEDIUM";
    strengthColor = "#ff9f43";
  }

  if (passed === 3 || passed === 4) {
    strength = "GOOD";
    strengthColor = "#feca57";
  }

  if (passed === 5) {
    strength = "STRONG";
    strengthColor = "#2ecc71";
  }

  const generatePassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!";

    let newPass = "";

    for (let i = 0; i < 12; i++) {
      newPass += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(newPass);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
  };

  return (
    <div className="container">
      <Header />

      {/* INPUT */}

      <div className="input-group">
        <input
          type={show ? "text" : "password"}
          placeholder="Enter your password"
          className="password-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="eye-btn" onClick={() => setShow(!show)}>
          {show ? "HIDE" : "SHOW"}
        </button>
      </div>

      {/* PROGRESS BAR */}

      <div className="strength-bars">
        {[1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="bar"
            style={{
              background: item <= passed ? strengthColor : "#e5e5e5",
            }}
          ></div>
        ))}
      </div>

      {/* GENERATED PASSWORD */}

      <div className="generated-box">
        <div>
          <p
            style={{
              fontWeight: "700",
              color: strengthColor,
              fontSize: "1.1rem",
              marginBottom: "4px",
            }}
          >
            {strength}
          </p>

          <span
            style={{
              color: "#888",
              fontSize: "0.95rem",
            }}
          >
            Password security analysis
          </span>
        </div>
      </div>

      {/* CHECKLIST */}

      <div className="rules">
        <div className="rule">
          <div
            className="circle"
            style={{
              background: checks.length ? "#ff4d4d" : "transparent",
            }}
          ></div>
          8+ Characters
        </div>

        <div className="rule">
          <div
            className="circle"
            style={{
              background: checks.uppercase ? "#ff4d4d" : "transparent",
            }}
          ></div>
          Uppercase
        </div>

        <div className="rule">
          <div
            className="circle"
            style={{
              background: checks.lowercase ? "#ff4d4d" : "transparent",
            }}
          ></div>
          Lowercase
        </div>

        <div className="rule">
          <div
            className="circle"
            style={{
              background: checks.numbers ? "#ff4d4d" : "transparent",
            }}
          ></div>
          Numbers
        </div>

        <div className="rule">
          <div
            className="circle"
            style={{
              background: checks.symbols ? "#ff4d4d" : "transparent",
            }}
          ></div>
          Symbols
        </div>
      </div>

      {/* BUTTONS */}

      <div className="btns">
        <button className="generate-btn" onClick={generatePassword}>
          Generate
        </button>

        <button className="copy-btn" onClick={copyPassword}>
          Copy
        </button>
      </div>
    </div>
  );
}
