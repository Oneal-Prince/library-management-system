
import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const spaces = [
  { id: 1, name: "Study Room 1" },
  { id: 2, name: "Study Room 2" },
  { id: 3, name: "Meeting Room" },
];

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    spaceId: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          ...formData,
          spaceId: Number(formData.spaceId),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Booking failed."
        );
      }

      setSuccess("Your space booking was created successfully.");

      setFormData({
        spaceId: "",
        date: "",
        startTime: "",
        endTime: "",
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="booking-page">
      <h1>Book a Library Space</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="spaceId">Select a space</label>
        <select
          id="spaceId"
          name="spaceId"
          value={formData.spaceId}
          onChange={handleChange}
          required
        >
          <option value="">Choose a space</option>
          {spaces.map((space) => (
            <option key={space.id} value={space.id}>
              {space.name}
            </option>
          ))}
        </select>

        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          min={new Date().toISOString().split("T")[0]}
          required
        />

        <label htmlFor="startTime">Start time</label>
        <input
          id="startTime"
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End time</label>
        <input
          id="endTime"
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Space"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </div>
  );
}

export default SpaceBookingPage;
