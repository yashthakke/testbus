import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";
import "../../assets/admin/login.css"; // CSS file

const AdminLogin = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const validation = {
    email: {
      required: "Email is required",
      pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
    },
    password: {
      required: "Password is required",
      minLength: { value: 6, message: "Password must be at least 6 characters" }
    }
  };

  const submitdata = async (data) => {
    try {
      const response = await axios.post('http://localhost:3000/admin/login', data);
      const { token, role } = response.data;
      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("authType", role || "admin");
      }
      alert("🎉 Login successful");
      navigate("/adminHome");
    } catch (error) {
      alert("Login failed: " + (error.response?.data?.message || "Unknown error"));
    }
  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={handleSubmit(submitdata)}>
        <div className="login-title">Admin Login</div>

        <div className="input-group">
          <FiMail className="input-icon" />
          <input type="email" placeholder="Email" {...register("email", validation.email)} />
        </div>
        {errors.email && <div className="error">{errors.email.message}</div>}

        <div className="input-group">
          <FiLock className="input-icon" />
          <input type="password" placeholder="Password" {...register("password", validation.password)} />
        </div>
        {errors.password && <div className="error">{errors.password.message}</div>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default AdminLogin;
