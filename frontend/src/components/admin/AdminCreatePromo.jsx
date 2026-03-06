import React, { useState } from "react";
import axios from "axios";
import "../../assets/admin/AdminCreatePromo.css";

const AdminCreatePromo = () => {
  const [form, setForm] = useState({
    code: "",
    type: "first_time",
    discount: "",
    claimOnce: true,
    walletCredit: false,
    active: true,
    maxClaims: "",
    startDate: "",
    endDate: "",
    daysOfWeek: [],
    colorTag: "#ff0000",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const promoTypes = [
    { label: "First-Time", value: "first_time" },
    { label: "Date Range", value: "date_range" },
    { label: "Weekly", value: "weekly" },
    { label: "Special", value: "special" },
  ];

  const days = [
    { label: "Sunday", value: 0 },
    { label: "Monday", value: 1 },
    { label: "Tuesday", value: 2 },
    { label: "Wednesday", value: 3 },
    { label: "Thursday", value: 4 },
    { label: "Friday", value: 5 },
    { label: "Saturday", value: 6 },
  ];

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

      // Calculate startDate and endDate for weekly promos dynamically
      let submitForm = { ...form };
      if (form.type === "weekly" && form.daysOfWeek.length > 0) {
        const today = new Date();
        const nextDates = form.daysOfWeek.map((day) => {
          const diff = (day + 7 - today.getDay()) % 7;
          const next = new Date(today);
          next.setDate(today.getDate() + diff);
          return next;
        });
        const sorted = nextDates.sort((a, b) => a - b);
        submitForm.startDate = sorted[0].toISOString().split("T")[0];
        submitForm.endDate = sorted[sorted.length - 1].toISOString().split("T")[0];
      }

      const res = await axios.post("http://localhost:3000/admin/promo", submitForm, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage(res.data.message);

      // Reset form
      setForm({
        code: "",
        type: "first_time",
        discount: "",
        claimOnce: true,
        walletCredit: false,
        active: true,
        maxClaims: "",
        startDate: "",
        endDate: "",
        daysOfWeek: [],
        colorTag: "#ff0000",
      });
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-promo-container" style={{ borderColor: form.colorTag }}>
      <h2 style={{ color: form.colorTag }}>Create Promo Code</h2>
      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit} className="promo-form">
        {/* Code */}
        <div className="form-group">
          <label>Code:</label>
          <input type="text" name="code" value={form.code} onChange={handleChange} required />
        </div>

        {/* Type */}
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

        {/* Discount */}
        <div className="form-group">
          <label>Discount (₹):</label>
          <input type="number" name="discount" value={form.discount} onChange={handleChange} required />
        </div>

        {/* Claim Once */}
        <div className="form-checkbox">
          <label>
            <input type="checkbox" name="claimOnce" checked={form.claimOnce} onChange={handleChange} />
            Claim Only Once
          </label>
        </div>

        {/* Wallet Credit */}
        <div className="form-checkbox">
          <label>
            <input type="checkbox" name="walletCredit" checked={form.walletCredit} onChange={handleChange} />
            Credit Discount to Wallet
          </label>
        </div>

        {/* Active */}
        <div className="form-checkbox">
          <label>
            <input type="checkbox" name="active" checked={form.active} onChange={handleChange} />
            Active
          </label>
        </div>

        {/* Max Claims */}
        <div className="form-group">
          <label>Max Claims (total):</label>
          <input type="number" name="maxClaims" value={form.maxClaims} onChange={handleChange} />
        </div>

        {/* Weekly days */}
        {form.type === "weekly" && (
          <div className="form-group">
            <label>Select Days of Week:</label>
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
          </div>
        )}

        {/* Date ranges */}
        {(form.type === "date_range" || form.type === "special" || form.type === "weekly") && (
          <div className="form-group">
            <label>Start Date:</label>
            <input type="date" name="startDate" value={form.startDate} onChange={handleChange} />
            <label>End Date:</label>
            <input type="date" name="endDate" value={form.endDate} onChange={handleChange} />
          </div>
        )}

        {/* Color Tag */}
        <div className="form-group color-picker-group">
          <label>Color Tag:</label>
          <input type="color" name="colorTag" value={form.colorTag} onChange={handleChange} />
          <div className="color-preview" style={{ backgroundColor: form.colorTag }}></div>
        </div>

        <button type="submit" style={{ backgroundColor: form.colorTag }} disabled={loading}>
          {loading ? "Creating..." : "Create Promo"}
        </button>
      </form>
    </div>
  );
};



export default AdminCreatePromo;
