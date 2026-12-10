
import { useState } from "react";

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    console.log("Booking details:", formData);
    alert("Booking form submitted. Backend integration is next.");
  }

  return (
    <main className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Book a Space</h2>

        <label htmlFor="space">Choose a Space</label>
        <select
          id="space"
          name="space"
          value={formData.space}
          onChange={handleChange}
          required
        >
          <option value="">Select a space</option>
          <option value="study-room-1">Study Room 1</option>
          <option value="study-room-2">Study Room 2</option>
          <option value="meeting-room">Meeting Room</option>
        </select>

        <label htmlFor="date">Booking Date</label>
        <input
          id="date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          min={new Date().toISOString().split("T")[0]}
          required
        />

        <label htmlFor="startTime">Start Time</label>
        <input
          id="startTime"
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End Time</label>
        <input
          id="endTime"
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Booking</button>
      </form>
    </main>
  );
}

export default SpaceBookingPage;
