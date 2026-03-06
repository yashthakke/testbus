import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../assets/admin/ViewallCompany.css";

const Viewallcompany = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmAction, setConfirmAction] = useState({ show: false, type: "", id: null });

  // Fetch companies
  const fetchCompanies = async () => {
    try {
      const response = await axios.get("http://localhost:3000/admin/companies");
      setCompanies(response.data.data || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching companies:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  // Handle approval/rejection after confirmation
  const handleAction = async () => {
    const { id, type } = confirmAction;
    try {
      const url =
        type === "approve"
          ? `http://localhost:3000/admin/approved/${id}`
          : `http://localhost:3000/admin/reject/${id}`;

      const response = await axios.put(url);
      const updatedCompany = response.data.data;

      setCompanies((prev) =>
        prev.map((c) => (c._id === updatedCompany._id ? updatedCompany : c))
      );
    } catch (error) {
      console.error(`Error during ${confirmAction.type}:`, error);
    } finally {
      setConfirmAction({ show: false, type: "", id: null });
    }
  };

  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="dots-loader">
          <div></div><div></div><div></div>
        </div>
      </div>
    );
  }

  if (!companies.length) {
    return <div className="companies-container"><h2>No companies found</h2></div>;
  }

  return (
    <div className="companies-container">
      <h2>All Companies</h2>
      <div className="cards-wrapper">
        {companies.map((company) => (
          <div className="company-card" key={company._id}>
            <div className="card-header">
              <h3>{company.companyName}</h3>
              <span className={`status ${company.verificationStatus.toLowerCase()}`}>
                {company.verificationStatus.replace("_", " ")}
              </span>
            </div>
            <div className="card-body">
              <p><strong>Owner:</strong> {company.ownerName}</p>
              <p><strong>Email:</strong> {company.email}</p>
              <p><strong>Mobile:</strong> {company.mobile}</p>
              <p><strong>Type:</strong> {company.companyType}</p>
              <p><strong>Headquarters:</strong> {company.headquartersCity}</p>
              <p><strong>Fleet Size:</strong> {company.fleetSize}</p>
            </div>
            {company.verificationStatus === "PENDING_VERIFICATION" && (
              <div className="card-actions">
                <button
                  className="approve-btn"
                  onClick={() => setConfirmAction({ show: true, type: "approve", id: company._id })}
                >
                  Approve
                </button>
                <button
                  className="reject-btn"
                  onClick={() => setConfirmAction({ show: true, type: "reject", id: company._id })}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Confirmation Modal */}
      {confirmAction.show && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Confirm {confirmAction.type === "approve" ? "Approval" : "Rejection"}</h3>
            <p>Are you sure you want to {confirmAction.type} this company?</p>
            <div className="modal-actions">
              <button className="confirm-btn" onClick={handleAction}>
                Yes
              </button>
              <button className="cancel-btn" onClick={() => setConfirmAction({ show: false, type: "", id: null })}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Viewallcompany;
