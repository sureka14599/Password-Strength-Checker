import { useState } from "react";
import "./PasswordChecker.css";

export default function PasswordChecker() {
  const [password, setPassword] = useState("");

  const checks = {
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
    length: password.length >= 8
  };

  const passedCount = Object.values(checks).filter(Boolean).length;

  let strength = "Weak";
  let strengthClass = "weak";

  if (passedCount >= 4) {
    strength = "Strong";
    strengthClass = "strong";
  } else if (passedCount >= 3) {
    strength = "Medium";
    strengthClass = "medium";
  }

  const isStrong = strength === "Strong";

  const acceptPassword = () => {
    alert("✅ Password accepted successfully!");
  };

  return (
    <div className="password-wrapper">
      <div className="card password-card">
        <div className="card-body">
          <h4 className="text-center fw-bold mb-3">
            🔐 Password Strength Checker
          </h4>

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* STRENGTH INDICATOR */}
          <div className={`strength-box ${strengthClass}`}>
            Strength: <strong>{strength}</strong>
          </div>

          {/* CONDITIONS */}
          <ul className="list-group mt-3">
            <Condition label="At least 8 characters" ok={checks.length} />
            <Condition label="Lowercase letter" ok={checks.lowercase} />
            <Condition label="Uppercase letter" ok={checks.uppercase} />
            <Condition label="Number" ok={checks.number} />
            <Condition label="Symbol" ok={checks.symbol} />
          </ul>

          {/* ACCEPT BUTTON */}
          <button
            className="btn btn-success w-100 mt-3"
            disabled={!isStrong}
            onClick={acceptPassword}
          >
            <i className="bi bi-check-circle"></i> Accept Password
          </button>
        </div>
      </div>
    </div>
  );
}

function Condition({ label, ok }) {
  return (
    <li className="list-group-item d-flex justify-content-between">
      {label}
      <i
        className={`bi ${
          ok
            ? "bi-check-circle-fill text-success"
            : "bi-x-circle-fill text-danger"
        }`}
      ></i>
    </li>
  );
}
