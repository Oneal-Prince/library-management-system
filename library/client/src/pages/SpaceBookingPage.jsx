
const API_URL = import.meta.env.VITE_API_URL;
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");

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
      body: JSON.stringify(formData),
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
      space: "",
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
export default SpaceBookingPage;