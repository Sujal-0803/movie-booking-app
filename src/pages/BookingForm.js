import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/success", {
      state: formData,
    });
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h1 style={styles.heading}>
          Book Your Movie Seat
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Enter Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="text"
          name="mobile"
          placeholder="Enter Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0f0f0f",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  form: {
    width: "420px",
    background: "#1b1b1b",
    padding: "40px",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    boxShadow: "0 0 20px rgba(0,255,255,0.15)",
  },

  heading: {
    textAlign: "center",
    color: "#00ffff",
    marginBottom: "10px",
  },

  input: {
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #333",
    background: "#2b2b2b",
    color: "white",
    fontSize: "16px",
    outline: "none",
  },

  button: {
    padding: "15px",
    border: "none",
    borderRadius: "10px",
    background: "#00ffff",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
  },
};
export default BookingForm;