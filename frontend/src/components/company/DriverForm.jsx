import React from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

export const DriverForm = ({ companyId }) => {
  const token = localStorage.getItem("token");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    try {
      Swal.fire({
        title: "Submitting Driver...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
      });

      const response = await fetch("http://localhost:3000/drivers", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...data,
          companyId
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to save driver");
      }

      Swal.fire("Success", "Driver saved successfully!", "success");
      reset();
    } catch (error) {
      Swal.fire("Error", error.message || "Something went wrong", "error");
    }
  };

  return (
    <div className="wizard-card">
      <h2>Driver Details</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Full Name */}
        <input
          placeholder="Driver Full Name"
          {...register("fullName", {
            required: "Driver name is required"
          })}
        />
        {errors.fullName && <span className="error">{errors.fullName.message}</span>}

        {/* Mobile */}
        <input
          placeholder="Mobile Number"
          {...register("mobile", {
            required: "Mobile number is required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Enter a valid 10-digit mobile number"
            }
          })}
        />
        {errors.mobile && <span className="error">{errors.mobile.message}</span>}

        {/* License Number */}
        <input
          placeholder="License Number"
          {...register("licenseNumber", {
            required: "License number is required"
          })}
        />
        {errors.licenseNumber && (
          <span className="error">{errors.licenseNumber.message}</span>
        )}

        {/* License Expiry */}
        <input
          type="date"
          {...register("licenseExpiryDate", {
            required: "License expiry date is required"
          })}
        />
        {errors.licenseExpiryDate && (
          <span className="error">{errors.licenseExpiryDate.message}</span>
        )}

        {/* Experience Years */}
        <input
          type="number"
          placeholder="Experience (Years)"
          {...register("experienceYears", {
            min: { value: 0, message: "Experience cannot be negative" }
          })}
        />
        {errors.experienceYears && (
          <span className="error">{errors.experienceYears.message}</span>
        )}

        {/* Status */}
        <select {...register("status")} defaultValue="ACTIVE">
          <option value="ACTIVE">ACTIVE</option>
          <option value="ON_LEAVE">ON LEAVE</option>
          <option value="SUSPENDED">SUSPENDED</option>
        </select>

        <button type="submit" style={{ marginTop: "10px" }}>
          Submit Drivers
        </button>
      </form>
    </div>
  );
};
