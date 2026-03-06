import React, { useState } from "react";
import axios from "axios";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import Swal from "sweetalert2";
import "../../assets/admin/registerUser.css"; // reuse same CSS
import { useNavigate } from "react-router-dom";

const LoginUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Make sure the URL matches your backend
      const response = await axios.post("http://localhost:3000/users/login", formData);
      setLoading(false);

      // Store token in localStorage
      localStorage.setItem("token", response.data.token);

      // Optional: Store user's role or fullName if backend sends it
      if (response.data.role) localStorage.setItem("role", response.data.role);
      if (response.data.fullName) localStorage.setItem("fullName", response.data.fullName);

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: `Welcome back, ${response.data.fullName || "User"}!`,
        timer: 1800,
        showConfirmButton: false
      });
      navigate("/userhome");

      // Optional: Redirect after login
      // window.location.href = "/dashboard";

    } catch (err) {
      setLoading(false);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: err.response?.data?.message || "Server error",
      });
    }
  };

  return (
    <div className="register-container">
      <h2>User Login</h2>
      <form className="register-form" onSubmit={handleSubmit}>

        {/* EMAIL */}
        <div className="field">
          <input
            type="email"
            name="email"
            placeholder=" "
            value={formData.email}
            onChange={handleChange}
            required
          />
          <label>Email</label>
          <span className="input-icon"><FiMail /></span>
        </div>

        {/* PASSWORD */}
        <div className="field">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder=" "
            value={formData.password}
            onChange={handleChange}
            required
          />
          <label>Password</label>
          <span className="input-icon"><FiLock /></span>
          <span
            className="eye-toggle"
            onClick={() => setShowPassword(prev => !prev)}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        {/* SUBMIT */}
        <button type="submit" disabled={loading}>
          {loading ? <div className="loader"></div> : "Login"}
        </button>

      </form>
    </div>
  );
};

export default LoginUser;
