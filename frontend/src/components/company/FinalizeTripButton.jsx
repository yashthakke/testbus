import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom"; // <-- import this
import "../../assets/company/finalize.css";

const FinalizeTripButton = ({ onSuccess }) => {
  const { tripId } = useParams(); // <-- get tripId from URL
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [seatsCreated, setSeatsCreated] = useState(0);

  const handlePublish = async () => {
    if (!tripId) {
      setMessage("Trip ID is missing!");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(
        `http://localhost:3000/trips/finallizetrip/${tripId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage(res.data.message);
      setSeatsCreated(res.data.seatsCreated);

      if (onSuccess) onSuccess();
    } catch (err) {
      console.error("Error publishing trip:", err);
      setMessage(err.response?.data?.message || "Server Error");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Publish Trip & Generate Seats</h2>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        onClick={handlePublish}
        disabled={loading}
      >
        {loading ? "Publishing..." : "Publish Trip"}
      </button>
      {message && <p className="mt-4">{message}</p>}
      {seatsCreated > 0 && <p className="mt-2">Seats created: {seatsCreated}</p>}
    </div>
  );
};

export default FinalizeTripButton;
