import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export const BusRouteForm = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: { staffIds: [] }
  });

  const busId = watch("busId");
  const routeId = watch("routeId");
  const journeyDate = watch("journeyDate");
  const departureTime = watch("departureTime");
  const staffIds = watch("staffIds") || [];

  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [staff, setStaff] = useState([]);
  const [bookedDrivers, setBookedDrivers] = useState([]);

  // Fetch buses, routes, drivers, staff
  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` };

    fetch("http://localhost:3000/buses/viewbuses", { headers })
      .then(res => res.json())
      .then(data => setBuses(data.data || []))
      .catch(console.error);

    fetch("http://localhost:3000/buses/alltrips", { headers })
      .then(res => res.json())
      .then(data => setRoutes(data.data || []))
      .catch(console.error);

    fetch("http://localhost:3000/buses/viewdriver", { headers })
      .then(res => res.json())
      .then(data => setDrivers(data.data || []))
      .catch(console.error);

    fetch("http://localhost:3000/buses/viewstaff", { headers })
      .then(res => res.json())
      .then(data => setStaff(data.data || []))
      .catch(console.error);
  }, [token]);

  // Fetch booked drivers for selected date
  useEffect(() => {
    if (!journeyDate) return;

    fetch(`http://localhost:3000/booked-drivers?journeyDate=${journeyDate}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setBookedDrivers(data.data || []));
  }, [journeyDate, token]);

  // Staff handlers
  const addStaff = e => {
    const id = e.target.value;
    if (!id || staffIds.includes(id)) return;
    setValue("staffIds", [...staffIds, id]);
  };

  const removeStaff = id => setValue("staffIds", staffIds.filter(s => s !== id));

  // Submit handler
  const onSubmit = async form => {
    try {
      Swal.fire({ title: "Creating Trip...", didOpen: () => Swal.showLoading() });

      const payload = {
        busId: form.busId,
        routeId: form.routeId,
        journeyDate: form.journeyDate,
        departureTime: form.departureTime,
        driverId: form.driverId,
        staffIds: form.staffIds
      };

      const res = await fetch("http://localhost:3000/buses/createbustrip", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.message);

      Swal.fire("Success", "Bus trip created successfully", "success").then(() => {
        navigate("/companyhome");
      });
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  const isComplete = busId && routeId && journeyDate && departureTime && staffIds.length;

  const selectedRoute = routes.find(r => r._id === routeId);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Bus Trip</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Bus & Route & Journey Date */}
          <div style={styles.row}>
            <div style={styles.group}>
              <label>Bus</label>
              <select {...register("busId", { required: true })} style={styles.select}>
                <option value="">Select Bus</option>
                {buses.map(bus => (
                  <option key={bus._id} value={bus._id}>
                    {bus.busNumber} ({bus.busType || "Unknown"})
                  </option>
                ))}
              </select>
              {errors.busId && <small style={styles.error}>Bus required</small>}
            </div>

            <div style={styles.group}>
              <label>Route</label>
              <select {...register("routeId", { required: true })} style={styles.select}>
                <option value="">Select Route</option>
                {routes.map(route => (
                  <option key={route._id} value={route._id}>
                    {route.sourceCity} → {route.destinationCity}
                  </option>
                ))}
              </select>
              {errors.routeId && <small style={styles.error}>Route required</small>}
            </div>

            <div style={styles.group}>
              <label>Journey Date</label>
              <input type="date" {...register("journeyDate", { required: true })} style={styles.input} />
              {errors.journeyDate && <small style={styles.error}>Journey date required</small>}
            </div>
          </div>

          {/* Driver & Staff */}
          <div style={styles.row}>
            <div style={styles.group}>
              <label>Driver</label>
              <select {...register("driverId", { required: true })} style={styles.select}>
                <option value="">Select Driver</option>
                {drivers.map(d => (
                  <option key={d._id} value={d._id} disabled={bookedDrivers.includes(d._id)}>
                    {d.fullName} {bookedDrivers.includes(d._id) ? "(Booked)" : ""}
                  </option>
                ))}
              </select>
              {errors.driverId && <small style={styles.error}>Driver required</small>}
            </div>

            <div style={styles.group}>
              <label>Add Staff</label>
              <select onChange={addStaff} value="" style={styles.select}>
                <option value="">Select Staff</option>
                {staff.map(s => (
                  <option key={s._id} value={s._id}>
                    {s.fullName} ({s.role})
                  </option>
                ))}
              </select>
              <div style={styles.tags}>
                {staffIds.map(id => {
                  const m = staff.find(x => x._id === id);
                  return m ? (
                    <span key={id} style={styles.tag}>
                      {m.fullName} <button type="button" style={styles.removeBtn} onClick={() => removeStaff(id)}>×</button>
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          </div>

          {/* Departure Time */}
          <div style={styles.row}>
            <div style={styles.group}>
              <label>Departure Time</label>
              <input type="time" {...register("departureTime", { required: true })} style={styles.input} />
              {errors.departureTime && <small style={styles.error}>Departure time required</small>}
            </div>
          </div>

          {/* Selected Route Info */}
          {selectedRoute && (
            <div style={styles.routeInfo}>
              <p><strong>Distance:</strong> {selectedRoute.distanceKm || "N/A"} km</p>
              <p><strong>Estimated Duration:</strong> {selectedRoute.estimatedDurationMinutes || "N/A"} min</p>
            </div>
          )}

          <button type="submit" style={{ ...styles.btn, opacity: isComplete ? 1 : 0.6 }} disabled={!isComplete}>
            Create Trip
          </button>
        </form>
      </div>
    </div>
  );
};

// CSS Styles
const styles = {
  page: { minHeight: "100vh", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 },
  card: { background: "#fff", width: "100%", maxWidth: 780, padding: 32, borderRadius: 16, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" },
  title: { marginBottom: 24, textAlign: "center", color: "#0f172a", fontSize: 28, fontWeight: 600 },
  row: { display: "flex", gap: 16, marginBottom: 20, flexWrap: "wrap" },
  group: { flex: 1, display: "flex", flexDirection: "column" },
  input: { padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", outline: "none", fontSize: 16 },
  select: { padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", outline: "none", fontSize: 16, background: "#fff", cursor: "pointer" },
  btn: { width: "100%", padding: 14, background: "#16a34a", color: "#fff", border: 0, borderRadius: 10, cursor: "pointer", fontSize: 16, fontWeight: 500, transition: "0.2s" },
  tags: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 },
  tag: { background: "#e5e7eb", padding: "4px 10px", borderRadius: 8, display: "flex", alignItems: "center", gap: 6 },
  removeBtn: { border: "none", background: "transparent", cursor: "pointer", color: "#ef4444", fontWeight: 600 },
  error: { color: "#ef4444", marginTop: 4, fontSize: 13 },
  routeInfo: { background: "#f1f5f9", padding: 12, borderRadius: 8, marginBottom: 20, fontSize: 14 }
};
