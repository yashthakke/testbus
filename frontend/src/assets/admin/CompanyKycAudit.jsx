import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  FaFilePdf,
  FaFileImage,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaEye,
  FaDownload,
} from "react-icons/fa";

import "../../assets/admin/CompKyc.css";

export const CompanyKycAudit = () => {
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
      <h2>Company KYC Audit Log</h2>

      {kycList.map((kyc) => {
        const totalDocs = kyc.documents?.length || 0;
        const approvedDocs = kyc.documents?.filter(
          (d) => d.status === "APPROVED"
        ).length;
        const progress = totalDocs ? (approvedDocs / totalDocs) * 100 : 0;

        return (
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

            {/* Progress bar */}
            <div className="progress my-2" style={{ height: "12px" }}>
              <div
                className="progress-bar bg-success"
                role="progressbar"
                style={{ width: `${progress}%` }}
                aria-valuenow={progress}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                {Math.round(progress)}%
              </div>
            </div>

            {/* Documents */}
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
                          downloadDocument(
                            doc.url,
                            `${kyc.company?.companyName}_${doc._id}`
                          )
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

                {doc.status === "REJECTED" && doc.rejectionReason && (
                  <p className="reject-reason">❌ {doc.rejectionReason}</p>
                )}
              </div>
            ))}

            {/* Audit log */}
            <div className="audit-log mt-2">
              <h6>Audit Log</h6>
              {kyc.documents?.map((doc) => (
                <p key={doc._id} className="audit-entry">
                  {new Date(doc.uploadedAt).toLocaleString()} - {doc.status}
                  {doc.rejectionReason && ` (${doc.rejectionReason})`}
                </p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
