import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import "../../assets/company/AddTripPrice.css";

export const AddTripPrice = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [baseFare, setBaseFare] = useState("");
  const [taxPercentage, setTaxPercentage] = useState(0);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [loading, setLoading] = useState(false);

  /* ================================
     SAVE BASE PRICING CONFIG
  ================================= */
  const savePricing = async () => {
    if (!baseFare || Number(baseFare) <= 0) {
      Swal.fire("Error", "Base fare must be greater than 0", "error");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:3000/trips/createPrice/${tripId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            baseFare: Number(baseFare),
            taxPercentage: Number(taxPercentage),
            discountPercentage: Number(discountPercentage)
          })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to save pricing");
      }

      Swal.fire(
        "Success",
        "Base pricing saved successfully",
        "success"
      ).then(() => navigate(-1));

    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-trip-price-page">
      <h2>Add Trip Pricing</h2>

      {/* BASE FARE */}
      <div className="form-section">
        <label>
          Base Fare (₹)
          <input
            type="number"
            min="1"
            placeholder="Enter base fare"
            value={baseFare}
            onChange={(e) => setBaseFare(e.target.value)}
          />
        </label>
      </div>

      {/* DISCOUNT */}
      <div className="form-section">
        <label>
          Discount (%)
          <input
            type="number"
            min="0"
            max="100"
            value={discountPercentage}
            onChange={(e) => setDiscountPercentage(e.target.value)}
          />
        </label>
      </div>

      {/* TAX */}
      <div className="form-section">
        <label>
          Tax (%)
          <input
            type="number"
            min="0"
            max="100"
            value={taxPercentage}
            onChange={(e) => setTaxPercentage(e.target.value)}
          />
        </label>
      </div>

      {/* ACTION */}
      <button
        className="save-btn"
        onClick={savePricing}
        disabled={loading}
      >
        {loading ? "Saving..." : "Save Pricing"}
      </button>
    </div>
  );
};
