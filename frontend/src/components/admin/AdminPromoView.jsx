import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../assets/admin/AdminCreatePromo.css";

const AdminPromoView = () => {
  const [form, setForm] = useState({
    code: "",
    type: "first_time",
    discount: "",
    claimOnce: true,
    walletCredit: false,
    active: true,
    maxClaims: "",
    daysOfWeek: [],
    startDate: "",
    endDate: "",
    colorTag: "#ff0000",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [promoCodes, setPromoCodes] = useState([]);

  const promoTypes = [
    { label: "First-Time", value: "first_time" },
    { label: "Date Range", value: "date_range" },
    { label: "Weekly", value: "weekly" },
    { label: "Special", value: "special" },
  ];

  const days = [
    { label: "Sun", value: 0 },
    { label: "Mon", value: 1 },
    { label: "Tue", value: 2 },
    { label: "Wed", value: 3 },
    { label: "Thu", value: 4 },
    { label: "Fri", value: 5 },
    { label: "Sat", value: 6 },
  ];

  // Fetch all promo codes
  const fetchPromoCodes = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await axios.get("http://localhost:3000/admin/promo", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPromoCodes(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPromoCodes();
  }, []);

  // Compute weekly start/end dates dynamically
  const getWeeklyDateRange = () => {
    if (form.type !== "weekly" || form.daysOfWeek.length === 0) return { startDate: "", endDate: "" };
    const today = new Date();
    const nextDates = form.daysOfWeek.map((day) => {
      const diff = (day + 7 - today.getDay()) % 7;
      const next = new Date(today);
      next.setDate(today.getDate() + diff);
      return next;
    });
    const sorted = nextDates.sort((a, b) => a - b);
    return {
      startDate: sorted[0].toISOString().split("T")[0],
      endDate: sorted[sorted.length - 1].toISOString().split("T")[0],
    };
  };

  const { startDate: weeklyStartDate, endDate: weeklyEndDate } = getWeeklyDateRange();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "daysOfWeek") {
      const day = parseInt(value);
      setForm((prev) => {
        const daysSelected = prev.daysOfWeek.includes(day)
          ? prev.daysOfWeek.filter((d) => d !== day)
          : [...prev.daysOfWeek, day];
        return { ...prev, daysOfWeek: daysSelected };
      });
    } else if (type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("adminToken");

      let submitForm = { ...form };

      if (form.type === "weekly") {
        submitForm.startDate = weeklyStartDate;
        submitForm.endDate = weeklyEndDate;
      }

      const res = await axios.post("http://localhost:3000/admin/promo", submitForm, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage(res.data.message);
      setForm({
        code: "",
        type: "first_time",
        discount: "",
        claimOnce: true,
        walletCredit: false,
        active: true,
        maxClaims: "",
        daysOfWeek: [],
        startDate: "",
        endDate: "",
        colorTag: "#ff0000",
      });

      // Refresh promo codes table
      fetchPromoCodes();
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-promo-container">
      <h2>Create Promo Code</h2>
      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit} className="promo-form">
        <div className="form-group">
          <label>Code:</label>
          <input type="text" name="code" value={form.code} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Type:</label>
          <select name="type" value={form.type} onChange={handleChange}>
            {promoTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Discount (₹):</label>
          <input type="number" name="discount" value={form.discount} onChange={handleChange} required />
        </div>

        <div className="form-checkbox">
          <label>
            <input type="checkbox" name="claimOnce" checked={form.claimOnce} onChange={handleChange} />
            Claim Only Once
          </label>
        </div>

        <div className="form-checkbox">
          <label>
            <input type="checkbox" name="walletCredit" checked={form.walletCredit} onChange={handleChange} />
            Credit to Wallet
          </label>
        </div>

        <div className="form-checkbox">
          <label>
            <input type="checkbox" name="active" checked={form.active} onChange={handleChange} />
            Active
          </label>
        </div>

        <div className="form-group">
          <label>Max Claims:</label>
          <input type="number" name="maxClaims" value={form.maxClaims} onChange={handleChange} />
        </div>

        {/* Weekly */}
        {form.type === "weekly" && (
          <div className="form-group">
            <label>Select Days:</label>
            <div className="days-checkboxes">
              {days.map((d) => (
                <label key={d.value}>
                  <input
                    type="checkbox"
                    name="daysOfWeek"
                    value={d.value}
                    checked={form.daysOfWeek.includes(d.value)}
                    onChange={handleChange}
                  />
                  {d.label}
                </label>
              ))}
            </div>
            <p>
              <strong>Weekly Start:</strong> {weeklyStartDate || "-"} <br />
              <strong>Weekly End:</strong> {weeklyEndDate || "-"}
            </p>
          </div>
        )}

        {/* Date range / special */}
        {(form.type === "date_range" || form.type === "special") && (
          <div className="form-group">
            <label>Start Date:</label>
            <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
            <label>End Date:</label>
            <input type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
          </div>
        )}

        <div className="form-group color-picker-group">
          <label>Color Tag:</label>
          <input type="color" name="colorTag" value={form.colorTag} onChange={handleChange} />
          <div className="color-preview" style={{ backgroundColor: form.colorTag }}></div>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Promo"}
        </button>
      </form>

      {/* Promo Codes Table */}
      <h3>All Promo Codes</h3>
      <table className="promo-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Type</th>
            <th>Discount</th>
            <th>Active</th>
            <th>Claim Once</th>
            <th>Max Claims</th>
            <th>Days / Date Range</th>
            <th>Color</th>
          </tr>
        </thead>
        <tbody>
          {promoCodes.length === 0 ? (
            <tr>
              <td colSpan="8">No promo codes found</td>
            </tr>
          ) : (
            promoCodes.map((promo) => (
              <tr key={promo._id}>
                <td>{promo.code}</td>
                <td>{promo.type}</td>
                <td>{promo.discount}</td>
                <td>{promo.active ? "Yes" : "No"}</td>
                <td>{promo.claimOnce ? "Yes" : "No"}</td>
                <td>{promo.maxClaims || "-"}</td>
                <td>
                  {promo.type === "weekly"
                    ? promo.daysOfWeek?.map((d) => days[d]?.label).join(", ")
                    : `${promo.startDate?.split("T")[0]} to ${promo.endDate?.split("T")[0]}`}
                </td>
                <td>
                  <div style={{ width: "20px", height: "20px", backgroundColor: promo.colorTag }}></div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPromoView;
