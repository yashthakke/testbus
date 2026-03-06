import React from "react";
import Swal from "sweetalert2";
import { useForm, useFieldArray } from "react-hook-form";

export const StaffForm = ({ companyId, busId, renderSeats }) => {
  const token = localStorage.getItem("token");

  const { register, control, handleSubmit, reset } = useForm({
    defaultValues: {
      staffList: [
        {
          fullName: "",
          role: "CONDUCTOR",
          mobile: "",
          status: "ACTIVE"
        }
      ]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "staffList"
  });

  const onSubmit = async (data) => {
    try {
      Swal.fire({
        title: "Submitting Staff...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
      });

      for (const staff of data.staffList) {
        const response = await fetch("http://localhost:3000/buses/staff", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...staff,
            companyId,
            busId // optional: only if backend needs it
          })
        });

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Failed to save staff");
        }
      }

      Swal.fire("Success", "Staff saved successfully!", "success");
      reset();
    } catch (error) {
      Swal.fire("Error", error.message || "Something went wrong", "error");
    }
  };

  return (
    <div className="wizard-card">
      <h2>Staff Details & Preview</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map((field, index) => (
          <div key={field.id} className="staff-row">
            {/* Full Name */}
            <input
              placeholder="Full Name"
              {...register(`staffList.${index}.fullName`, {
                required: "Name is required"
              })}
            />

            {/* Role */}
            <select {...register(`staffList.${index}.role`)}>
              <option value="CONDUCTOR">CONDUCTOR</option>
              <option value="HELPER">HELPER</option>
              <option value="CLEANER">CLEANER</option>
            </select>

            {/* Mobile */}
            <input
              placeholder="Mobile"
              {...register(`staffList.${index}.mobile`, {
                required: "Mobile is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter valid 10-digit mobile"
                }
              })}
            />

            {/* Status */}
            <select {...register(`staffList.${index}.status`)}>
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>

            <button type="button" onClick={() => remove(index)}>
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            append({
              fullName: "",
              role: "CONDUCTOR",
              mobile: "",
              status: "ACTIVE"
            })
          }
        >
          + Add Staff
        </button>

        {/* Bus Preview */}
       

        <button type="submit" style={{ marginTop: "15px" }}>
          Submit Staff
        </button>
      </form>
    </div>
  );
};
