import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  FaFilePdf,
  FaFileImage,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaEye,
  FaDownload,
} from "react-icons/fa";

import "../../assets/admin/CompKyc.css";

export const CompanyKyc = () => {
  const [kycList, setKycList] = useState([]);
  const token = localStorage.getItem("token");

  /* =========================
     FETCH KYC DATA
  ========================= */
  const fetchKyc = async () => {
    try {
      const res = await fetch("http://localhost:3000/kyc/view-kyc", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setKycList(data.data || []);
    } catch (err) {
      console.error("Fetch KYC error:", err);
    }
  };

  useEffect(() => {
    fetchKyc();
  }, []);

  /* =========================
     APPROVE / REJECT
  ========================= */
  const handleAction = async (kycId, fileId, action) => {
    let remarks = null;

    if (action === "REJECTED") {
      const result = await Swal.fire({
        title: "Rejection Reason",
        input: "text",
        inputPlaceholder: "Enter reason",
        showCancelButton: true,
      });
      if (!result.isConfirmed) return;
      remarks = result.value;
    }

    try {
      const res = await fetch(
        "http://localhost:3000/kyc/permissionkyc",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ kycId, fileId, action, remarks }),
        }
      );

      const data = await res.json();
      if (res.ok) {
        Swal.fire("Success", "Status updated", "success");
        fetchKyc();
      } else {
        Swal.fire("Error", data.message || "Something went wrong", "error");
      }
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  /* =========================
     FILE ICON
  ========================= */
  const getFileIcon = (url) => {
    if (!url) return <FaFileImage color="gray" />;
    return url.toLowerCase().includes(".pdf") ? (
      <FaFilePdf color="red" />
    ) : (
      <FaFileImage color="teal" />
    );
  };

  const getStatusIcon = (status) => {
    if (status === "APPROVED") return <FaCheckCircle color="green" />;
    if (status === "REJECTED") return <FaTimesCircle color="red" />;
    return <FaClock color="orange" />;
  };

  /* =========================
     VIEW DOCUMENT
  ========================= */
  const viewDocument = (url) => {
    if (!url) return;
    Swal.fire({
      title: "Document Preview",
      html: url.endsWith(".pdf")
        ? `<iframe src="${url}" width="100%" height="500px"></iframe>`
        : `<img src="${url}" alt="Document" style="max-width:100%;"/>`,
      width: "80%",
      showCloseButton: true,
      showConfirmButton: false,
    });
  };

  /* =========================
     DOWNLOAD DOCUMENT
  ========================= */
  const downloadDocument = (url, name) => {
    if (!url) return;
    const link = document.createElement("a");
    link.href = url;
    link.download = name || "document";
    link.click();
  };

  return (
    <div className="kyc-admin-container">
      <h2>Company KYC Verification</h2>

      {kycList.map((kyc) => (
        <div className="kyc-card" key={kyc._id}>
          <div className="kyc-header">
            <h4>{kyc.company?.companyName || "Company Name"}</h4>
            <span className={`status ${kyc.status}`}>
              {getStatusIcon(kyc.status)} {kyc.status}
            </span>
          </div>

          <p className="doc-type">
            Document Type: <b>{kyc.documentType}</b>
          </p>

          {/* Safely render documents */}
          {kyc.documents?.map((doc) => (
            <div className="kyc-doc" key={doc._id}>
              <div className="doc-left">
                {getFileIcon(doc.url)}
                {doc.url ? (
                  <>
                    <button
                      className="btn-link doc-link"
                      onClick={() => viewDocument(doc.url)}
                    >
                      View <FaEye />
                    </button>
                    <button
                      className="btn-link doc-link"
                      onClick={() =>
                        downloadDocument(doc.url, `${kyc.company?.companyName}_${doc._id}`)
                      }
                    >
                      Download <FaDownload />
                    </button>
                  </>
                ) : (
                  <span className="text-muted">No document</span>
                )}
              </div>

              <div className="doc-status">
                {getStatusIcon(doc.status)} {doc.status}
              </div>

              {/* Approve / Reject buttons */}
              {doc.status === "PENDING" && (
                <div className="doc-actions">
                  <button
                    className="approve-btn"
                    onClick={() =>
                      handleAction(kyc._id, doc._id, "APPROVED")
                    }
                  >
                    <FaCheckCircle /> Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() =>
                      handleAction(kyc._id, doc._id, "REJECTED")
                    }
                  >
                    <FaTimesCircle /> Reject
                  </button>
                </div>
              )}

              {doc.status === "REJECTED" && doc.rejectionReason && (
                <p className="reject-reason">❌ {doc.rejectionReason}</p>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
