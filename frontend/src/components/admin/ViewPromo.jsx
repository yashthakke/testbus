import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaTrash,
  FaToggleOn,
  FaToggleOff,
  FaWallet,
  FaCopy,
  FaChevronDown,
  FaLink,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "../../assets/admin/AdminViewPromo.css";

const PromoCodesView = () => {
  const [promoCodes, setPromoCodes] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  useEffect(() => {
    fetchPromos();
  }, []);

  const fetchPromos = async () => {
    try {
      const res = await axios.get("http://localhost:3000/admin/viewpromo", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPromoCodes(res.data.data || []);
    } finally {
      setLoading(false);
    }
  };

  const togglePromo = async (promo) => {
    await axios.patch(
      `http://localhost:3000/admin/promo/${promo._id}`,
      { active: !promo.active },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchPromos();
  };

  const deletePromo = async (id) => {
    if (!window.confirm("Delete this promo?")) return;
    await axios.delete(`http://localhost:3000/admin/promo/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchPromos();
  };

  const copyCode = (code) => navigator.clipboard.writeText(code);
  const copyLink = (code) =>
    navigator.clipboard.writeText(`${window.location.origin}/apply-promo/${code}`);

  const generateUsageData = (count = 0) =>
    Array.from({ length: 7 }, (_, i) => ({
      day: `D-${7 - i}`,
      usage: Math.floor(Math.random() * (count / 7 + 2)) + 1,
    }));

  const filtered = promoCodes.filter(
    (p) =>
      p.code.toLowerCase().includes(search.toLowerCase()) ||
      p.type.toLowerCase().includes(search.toLowerCase())
  );

  const columns = {
    active: filtered.filter((p) => p.active),
    expired: filtered.filter(
      (p) => p.endDate && new Date(p.endDate) < new Date()
    ),
    inactive: filtered.filter((p) => !p.active),
    hot: filtered.filter((p) => p.discount >= 50),
  };

  if (loading) return <p className="loading">Loading promos...</p>;

  return (
    <div className="promo-wrapper">
      <h2>🧩 Promo Board</h2>

      <input
        className="search-input"
        placeholder="Search promo..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="kanban">
        {Object.entries(columns).map(([key, list]) => (
          <div className="kanban-column" key={key}>
            <h3 className={`kanban-title ${key}`}>
              {key === "active" && "✅ Active"}
              {key === "expired" && "⏳ Expired"}
              {key === "inactive" && "❌ Inactive"}
              {key === "hot" && "🔥 Hot Deals"}
            </h3>

            {list.map((promo) => (
              <motion.div
                key={promo._id}
                className="kanban-item"
                whileHover={{ scale: 1.02 }}
              >
                <div className="row">
                  <strong>{promo.code}</strong>
                  <span>{promo.discount}%</span>
                </div>

                <div className="row small">
                  <span>{promo.type}</span>
                  {promo.walletCredit && (
                    <span className="wallet">
                      <FaWallet /> Wallet
                    </span>
                  )}
                </div>

                <div className="row small">
                  {promo.type === "date_range"
                    ? promo.endDate
                      ? `${Math.max(
                          0,
                          Math.floor(
                            (new Date(promo.endDate) - new Date()) / 86400000
                          )
                        )} days left`
                      : "-"
                    : promo.daysOfWeek?.map((d) => days[d]).join(", ")}
                </div>

                <div className="actions">
                  <FaCopy onClick={() => copyCode(promo.code)} />
                  <FaLink onClick={() => copyLink(promo.code)} />
                  <span onClick={() => togglePromo(promo)}>
                    {promo.active ? (
                      <FaToggleOn color="green" />
                    ) : (
                      <FaToggleOff color="red" />
                    )}
                  </span>
                  <FaTrash
                    className="delete"
                    onClick={() => deletePromo(promo._id)}
                  />
                  <FaChevronDown
                    onClick={() =>
                      setExpanded((p) => ({
                        ...p,
                        [promo._id]: !p[promo._id],
                      }))
                    }
                  />
                </div>

                <AnimatePresence>
                  {expanded[promo._id] && (
                    <motion.div
                      className="expanded"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <p>{promo.description || "No description"}</p>

                      <ResponsiveContainer width="100%" height={100}>
                        <LineChart
                          data={generateUsageData(promo.usageCount)}
                        >
                          <XAxis dataKey="day" hide />
                          <YAxis hide />
                          <Tooltip />
                          <Line
                            type="monotone"
                            dataKey="usage"
                            stroke="#1976d2"
                            strokeWidth={2}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromoCodesView;
