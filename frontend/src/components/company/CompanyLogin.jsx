import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import axios from "axios";
import Swal from "sweetalert2";
import "../../assets/company/CompanyLogin.css";
import { useNavigate } from "react-router-dom";

const CompanyLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [remainingMsg, setRemainingMsg] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setServerError("");
      setRemainingMsg("");

      const response = await axios.post(
        "http://localhost:3000/company/login",
        data
      );

      // Store token and user data
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
    

      Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: "Redirecting to dashboard...",
        showConfirmButton: false,
        timer: 1500,
      }).then(() => {
        navigate("/companyhome");
      });
    } catch (error) {
      const resData = error.response?.data || {};
      const msg = resData.message || "Login failed. Please try again.";

      setServerError(msg);

      // Show remaining attempts warning
      if (resData.remainingAttempts !== undefined) {
        setRemainingMsg(
          `⚠ Only ${resData.remainingAttempts} attempt(s) left before account lockout!`
        );
      }

      // SweetAlert for lockout or failure
      if (resData.locked) {
        Swal.fire({
          icon: "error",
          title: "Account Locked",
          text: msg,
        });
      } else if (resData.remainingAttempts <= 2 && resData.remainingAttempts > 0) {
        Swal.fire({
          icon: "warning",
          title: "Warning",
          text: `Only ${resData.remainingAttempts} attempts left before lockout!`,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: msg,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit(onSubmit)}>
        <h2>Company Login</h2>

        {/* Email Field */}
        <div className="input-group">
          <FiMail />
          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: "Email is required" })}
          />
        </div>
        {errors.email && <p className="error">{errors.email.message}</p>}

        {/* Password Field */}
        <div className="input-group">
          <FiLock />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            {...register("password", { required: "Password is required" })}
          />
          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>
        {errors.password && <p className="error">{errors.password.message}</p>}

        {/* Remember Me */}
        <label className="remember-me">
          <input type="checkbox" {...register("rememberMe")} />
          Remember Me
        </label>

        {/* Remaining warning message */}
        {remainingMsg && <p className="warning-msg">{remainingMsg}</p>}

        {/* Server error message */}
        {serverError && <p className="error server-error">{serverError}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in…" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default CompanyLogin;
