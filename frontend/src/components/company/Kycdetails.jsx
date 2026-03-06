import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import Swal from "sweetalert2";
import "../../assets/company/KYC.css";

export const Kycdetails = () => {
  const { register, handleSubmit, control, watch, reset } = useForm({
    defaultValues: {
      documentsList: [{ documentType: "", files: [] }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "documentsList",
  });

  const watchDocs = watch("documentsList");

  const onSubmit = async (data) => {
    const token = localStorage.getItem("token");
    if (!token) {
      Swal.fire("Unauthorized", "Please login first", "error");
      return;
    }

    const confirm = await Swal.fire({
      title: "Submit KYC Documents?",
      text: "Please verify documents before submission.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Submit",
    });

    if (!confirm.isConfirmed) return;

    try {
      Swal.fire({
        title: "Uploading Documents...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      const formData = new FormData();
      const documentsData = [];

      data.documentsList.forEach((doc) => {
        documentsData.push({
          documentType: doc.documentType,
          fileCount: doc.files.length,
        });

        Array.from(doc.files).forEach((file) =>
          formData.append("documents", file)
        );
      });

      formData.append("documentsData", JSON.stringify(documentsData));
      if (data.documentExpiry)
        formData.append("documentExpiry", data.documentExpiry);
      if (data.remarks) formData.append("remarks", data.remarks);

      const res = await fetch("http://localhost:3000/kyc/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message);

      Swal.fire("Success", result.message, "success");
      reset();
    } catch (err) {
      Swal.fire("Error", err.message || "Upload failed", "error");
    }
  };

  return (
    <div className="kyc-page">
      <h1 className="kyc-title">KYC Document Submission</h1>
      <p className="kyc-subtitle">
        Upload required documents for verification
      </p>

      <form className="kyc-card" onSubmit={handleSubmit(onSubmit)}>
        {fields.map((field, index) => (
          <div className="doc-block" key={field.id}>
            <div className="form-row">
              <label>Document Type</label>
              <select
                {...register(`documentsList.${index}.documentType`, {
                  required: true,
                })}
              >
                <option value="">Select document</option>
                <option value="PAN">PAN</option>
                <option value="GST_CERT">GST Certificate</option>
                <option value="BUS_RC">Bus RC</option>
                <option value="INSURANCE">Insurance</option>
                <option value="BANK_STATEMENT">Bank Statement</option>
                <option value="ADDRESS_PROOF">Address Proof</option>
              </select>
            </div>

            <div className="form-row">
              <label>Upload Files</label>
              <input
                type="file"
                multiple
                className="file-input"
                accept=".jpg,.jpeg,.png,.pdf"
                {...register(`documentsList.${index}.files`, {
                  required: true,
                })}
              />
            </div>

            {watchDocs?.[index]?.files?.length > 0 && (
              <ul className="file-list">
                {Array.from(watchDocs[index].files).map((f, i) => (
                  <li key={i}>{f.name}</li>
                ))}
              </ul>
            )}

            {fields.length > 1 && (
              <button
                type="button"
                className="btn btn-remove"
                onClick={() => remove(index)}
              >
                Remove Document
              </button>
            )}
          </div>
        ))}

        <div className="form-footer">
          <button
            type="button"
            className="btn btn-add"
            onClick={() => append({ documentType: "", files: [] })}
          >
            + Add Another Document
          </button>
        </div>

        <div className="form-row">
          <label>Document Expiry (Optional)</label>
          <input type="date" {...register("documentExpiry")} />
        </div>

        <div className="form-row">
          <label>Remarks (Optional)</label>
          <textarea rows="3" {...register("remarks")} />
        </div>

        <button type="submit" className="btn btn-submit">
          Submit KYC
        </button>
      </form>
    </div>
  );
};
