import React, { useEffect, useState } from "react";
import {
  FaFilePdf,
  FaFileImage,
  FaRedo,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
} from "react-icons/fa";
import Swal from "sweetalert2";
import "../../assets/company/CompanyKycReupload.css";

export const CompanyKycReupload = () => {
  const [kycData, setKycData] = useState([]);
  const [activeTimelineKyc, setActiveTimelineKyc] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const token = localStorage.getItem("token");

  /* =========================
     FETCH KYC
  ========================= */
  const fetchKyc = async () => {
    const res = await fetch("http://localhost:3000/kyc/myKyc", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setKycData(data.kyc || []);
  };

  useEffect(() => {
    fetchKyc();
  }, []);

  /* =========================
     PROGRESS
  ========================= */
  let approved = 0,
    rejected = 0,
    pending = 0;

  kycData.forEach((k) =>
    k.documents.forEach((d) => {
      if (d.status === "APPROVED") approved++;
      else if (d.status === "REJECTED") rejected++;
      else pending++;
    })
  );

  const total = approved + rejected + pending || 1;

  /* =========================
     ICON
  ========================= */
  const getIcon = (url) =>
    url?.includes(".pdf") ? <FaFilePdf /> : <FaFileImage />;

  /* =========================
     REUPLOAD (FIXED)
  ========================= */
  const reupload = async (kycId, fileId) => {
    const { value: file } = await Swal.fire({
      title: "Re-upload Document",
      input: "file",
      inputAttributes: {
        accept: ".jpg,.jpeg,.png,.pdf",
      },
      showCancelButton: true,
    });

    if (!file) return;

    const formData = new FormData();
    formData.append("kycId", kycId);
    formData.append("fileId", fileId);
    formData.append("documents", file); // ✅ FIXED

    const res = await fetch("http://localhost:3000/kyc/reupload", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      Swal.fire("Error", data.message, "error");
      return;
    }

    Swal.fire("Success", "Document re-uploaded", "success");
    fetchKyc();
  };

  /* =========================
     TIMELINE
  ========================= */
  const loadTimeline = async (kycId) => {
    if (activeTimelineKyc === kycId) {
      setActiveTimelineKyc(null);
      setTimeline([]);
      return;
    }

    const res = await fetch(
      `http://localhost:3000/kyc/timeline/${kycId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();
    setTimeline(data.data || []);
    setActiveTimelineKyc(kycId);
  };

  return (
    <div className="company-kyc-container">
      <h2>My KYC Documents</h2>

      {/* =========================
          PROGRESS
      ========================= */}
      <div className="progress-box">
        <span>Approved: {approved}</span>
        <span>Rejected: {rejected}</span>
        <span>Pending: {pending}</span>

        <div className="progress-bar">
          <div
            className="progress-approved"
            style={{ width: `${(approved / total) * 100}%` }}
          />
          <div
            className="progress-rejected"
            style={{ width: `${(rejected / total) * 100}%` }}
          />
          <div
            className="progress-pending"
            style={{ width: `${(pending / total) * 100}%` }}
          />
        </div>
      </div>

      {/* =========================
          KYC CARDS
      ========================= */}
      <div className="kyc-grid">
        {kycData.map((k) => (
          <div key={k._id} className="kyc-card">
            <h4>{k.documentType}</h4>

            {k.documents.map((d) => (
              <div key={d._id} className="kyc-doc">
                <div className="doc-info">
                  {getIcon(d.fileUrl)}
                  <a href={d.fileUrl} target="_blank" rel="noreferrer">
                    View
                  </a>
                </div>

                <div className={`status ${d.status}`}>
                  {d.status === "APPROVED" && <FaCheckCircle />}
                  {d.status === "REJECTED" && <FaTimesCircle />}
                  {d.status === "PENDING" && <FaClock />}
                </div>

                {d.status === "REJECTED" && (
                  <div className="reupload-section">
                    <p className="reason">{d.rejectionReason}</p>
                    <button onClick={() => reupload(k._id, d._id)}>
                      <FaRedo /> Re-upload
                    </button>
                  </div>
                )}
              </div>
            ))}

            <button
              className="timeline-btn"
              onClick={() => loadTimeline(k._id)}
            >
              <FaClock /> Timeline
            </button>

            {/* =========================
                TIMELINE
            ========================= */}
            {activeTimelineKyc === k._id && (
              <ul className="timeline">
                {timeline.map((t) => (
                  <li key={t._id}>
                    <b>{t.action}</b>
                    <br />
                    <small>{new Date(t.createdAt).toLocaleString()}</small>
                    {t.remarks && <p>{t.remarks}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
