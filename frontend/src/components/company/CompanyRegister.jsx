import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiPhone, FiBriefcase, FiMapPin, FiActivity } from "react-icons/fi";
import axios from "axios";
import Swal from "sweetalert2";
import "../../assets/company/CompanyRegister.css";
import { useNavigate } from "react-router-dom";

const CompanyRegister = () => {
     const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm();

  // Validate only current step fields before proceeding
  const nextStep = async () => {
    const fieldsToValidate = step === 1 
      ? ["ownerName", "email", "mobile", "password"] 
      : ["companyName", "registrationNumber"];
    
    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep((s) => s + 1);
  };

  const prevStep = () => setStep((s) => s - 1);

  const onSubmit = async (formData) => {
    try {
      setLoading(true);
      const response = await axios.post("http://localhost:3000/company/signup", formData);
      Swal.fire({
        icon: "success",
        title: "OTP Sent",
        text: "Please verify the OTP sent to your email."
      }).then(() => {
        navigate("/verify-otp", {
          state: { email: formData.email },
        }); 
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: error.response?.data?.message || "Error"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="company-form-container">
      <div className="form-card">
        {/* Progress Indicator */}
        <div className="stepper">
          <div className={`step-circle ${step >= 1 ? "active" : ""}`}>1</div>
          <div className={`step-line ${step === 2 ? "active" : ""}`}></div>
          <div className={`step-circle ${step === 2 ? "active" : ""}`}>2</div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="company-form">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
              >
                <h3>Account Details</h3>
                <div className="input-row">
                  <div className="input-group">
                    <FiUser />
                    <input {...register("ownerName", { required: "Name required" })} placeholder="Owner Name" />
                  </div>
                  <div className="input-group">
                    <FiPhone />
                    <input {...register("mobile", { required: "Mobile required" })} placeholder="Mobile Number" />
                  </div>
                </div>

                <div className="input-group">
                  <FiMail />
                  <input type="email" {...register("email", { required: "Email required" })} placeholder="Email Address" />
                </div>

                <div className="input-group">
                  <FiLock />
                  <input type={showPassword ? "text" : "password"} {...register("passwordHash", { required: "Password required" })} placeholder="Password" />
                  <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </span>
                </div>
                
                <button type="button" className="btn-primary" onClick={nextStep}>Next: Company Info</button>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
              >
                <h3>Company Profile</h3>
                <div className="input-group">
                  <FiBriefcase />
                  <input {...register("companyName", { required: "Company name required" })} placeholder="Company Name" />
                </div>

                <div className="input-row">
                  <input {...register("registrationNumber", { required: "Reg # required" })} placeholder="Reg. Number" />
                  <input {...register("gstNumber")} placeholder="GST (Optional)" />
                </div>

                <div className="input-row">
                  <select {...register("companyType")}>
                    <option value="">Company Type</option>
                    <option value="PRIVATE">Private</option>
                    <option value="GOVERNMENT">Government</option>
                  </select>
                  <input {...register("headquartersCity")} placeholder="HQ City" />
                </div>

                <div className="input-row">
                  <input type="number" {...register("fleetSize")} placeholder="Fleet Size" />
                  <input type="number" {...register("yearsOfOperation")} placeholder="Years" />
                </div>

                <div className="button-group">
                  <button type="button" className="btn-secondary" onClick={prevStep}>Back</button>
                  <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? "Registering..." : "Submit Registration"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
};

export default CompanyRegister;