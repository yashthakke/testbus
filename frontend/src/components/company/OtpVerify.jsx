import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "../../assets/company/OtpVerify.css";

export const OtpVerify = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const OTP_LENGTH = 5;
  const inputsRef = useRef([]);
  const [otpValues, setOtpValues] = useState(Array(OTP_LENGTH).fill(""));

  // Timer state
  const [timeLeft, setTimeLeft] = useState(60);
  const [loadingVerify, setLoadingVerify] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  // Countdown logic
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otpValues];
    newOtp[index] = value.slice(-1);
    setOtpValues(newOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.join("").length === OTP_LENGTH) {
      verifyOtp(newOtp.join(""));
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").trim().slice(0, OTP_LENGTH);
    if (!/^\d+$/.test(paste)) return;

    const digits = paste.split("");
    setOtpValues(digits);
    digits.forEach((digit, idx) => {
      inputsRef.current[idx].value = digit;
    });

    if (digits.length === OTP_LENGTH) {
      verifyOtp(digits.join(""));
    }
  };

  const verifyOtp = async (code) => {
    try {
      setLoadingVerify(true);
      await axios.post("http://localhost:3000/company/verifyotp", {
        email,
        otp: code,
      });

      Swal.fire({ icon: "success", title: "Verified!" }).then(() => {
        navigate("/login");
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Invalid OTP",
        text: err.response?.data?.message || "Try again",
      });
    } finally {
      setLoadingVerify(false);
    }
  };

  const resendOtp = async () => {
    try {
      setResendLoading(true);
      setTimeLeft(60);
      await axios.post("http://localhost:3000/api/resend-otp", { email });
      Swal.fire({ icon: "success", title: "OTP Sent" });
    } catch {
      Swal.fire({ icon: "error", title: "Failed to resend" });
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="otp-container">
      <div className="otp-form">
        <h2>Verify OTP</h2>
        <p className="email-display">{email}</p>

        <div className="otp-code-container" onPaste={handlePaste}>
          {Array.from({ length: OTP_LENGTH }).map((_, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              inputMode="numeric"
              ref={(el) => (inputsRef.current[index] = el)}
              value={otpValues[index]}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}
        </div>

        <div className="timer-display">
          {timeLeft > 0
            ? `Resend available in ${timeLeft}s`
            : "You can resend now"}
        </div>

        <button
          className="otp-submit-btn"
          disabled={loadingVerify || otpValues.some((d) => !d)}
          onClick={() => verifyOtp(otpValues.join(""))}
        >
          {loadingVerify ? "Verifying…" : "Verify OTP"}
        </button>

        <button
          className="otp-resend-btn"
          disabled={timeLeft > 0 || resendLoading}
          onClick={resendOtp}
        >
          {resendLoading ? "Sending…" : "Resend OTP"}
        </button>
      </div>
    </div>
  );
};

