import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiRefreshCw,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import "../../assets/admin/registerUser.css";

const RegisterUser = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    passwordHash: "",
    gender: "MALE",
    preferredLanguage: "EN",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState({ label: "", value: 0 });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "password") evaluateStrength(value);
  };

  const evaluateStrength = (password) => {
    let score = 0;
    if (password.length >= 6) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 25;
    if (/[^A-Za-z0-9]/.test(password)) score += 25;

    let label = "Weak";
    if (score >= 75) label = "Strong";
    else if (score >= 50) label = "Medium";

    setStrength({ label, value: score });
  };

  const generatePassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < 15; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData({ ...formData, password });
    evaluateStrength(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const confirm = await Swal.fire({
      title: "Confirm Registration",
      text: "Is the information correct and want to register??",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Register",
    });

    if (!confirm.isConfirmed) return;

    try {
      setLoading(true);
      await axios.post("http://localhost:3000/users/register", formData);
      Swal.fire("Success", "User registered successfully", "success");
    } catch {
      Swal.fire("Error", "Registration failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2>Create New User</h2>

      <form className="register-form" onSubmit={handleSubmit}>
        {/* Full Name */}
        <div className="field">
          <FiUser className="input-icon" />
          <input required name="fullName" onChange={handleChange} />
          <label>Full Name</label>
        </div>

        {/* Email */}
        <div className="field">
          <FiMail className="input-icon" />
          <input type="email" required name="email" onChange={handleChange} />
          <label>Email</label>
        </div>

        {/* Mobile */}
        <div className="field">
          <FiPhone className="input-icon" />
          <input name="mobile" onChange={handleChange} />
          <label>Mobile</label>
        </div>

        {/* Password */}
        <div className="field password-field">
          <FiLock className="input-icon" />
          <input
            type={showPassword ? "text" : "password"}
            required
            name="passwordHash"
            value={formData.password}
            onChange={handleChange}
          />
          <label>Password</label>

          <span
            className="eye-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </span>

          <span className="generate-btn" onClick={generatePassword}>
            <FiRefreshCw />
          </span>
        </div>

        {/* Strength Bar */}
        {formData.password && (
          <>
            <div className="strength-bar">
              <div
                className={`strength-fill ${strength.label.toLowerCase()}`}
                style={{ width: `${strength.value}%` }}
              ></div>
            </div>
            <p className={`strength-text ${strength.label.toLowerCase()}`}>
              {strength.label} Password
            </p>
          </>
        )}

        {/* Gender */}
        <div className="field">
          <select name="gender" onChange={handleChange}>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
          <label className="select-label">Gender</label>
        </div>

        {/* Language */}
        <div className="field">
          <select name="preferredLanguage" onChange={handleChange}>
            <option value="EN">English</option>
            <option value="ES">Spanish</option>
            <option value="FR">French</option>
          </select>
          <label className="select-label">Language</label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? <div className="loader"></div> : "Register User"}
        </button>
      </form>
    </div>
  );
};

export default RegisterUser;
