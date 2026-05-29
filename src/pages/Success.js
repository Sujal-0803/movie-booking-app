import { useLocation, Link } from "react-router-dom";

function Success() {
  const location = useLocation();
  const data = location.state;
  const bookingId =
    "MOV" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.success}>
          Seat Booked Successfully
        </h1>

        <div style={styles.bookingBox}>
          <h2>
            Booking ID
          </h2>

          <h1 style={styles.bookingId}>
            {bookingId}
          </h1>
        </div>

        <div style={styles.details}>
          <h2>Customer Details</h2>

          <div style={styles.row}>
            <span>Name</span>
            <span>{data.name}</span>
          </div>

          <div style={styles.row}>
            <span>Email</span>
            <span>{data.email}</span>
          </div>

          <div style={styles.row}>
            <span>Mobile</span>
            <span>{data.mobile}</span>
          </div>
        </div>

        <Link to="/">
          <button style={styles.button}>
            Back To Home
          </button>
        </Link>
      </div>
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
    padding: "20px",
    color: "white",
  },

  card: {
    width: "550px",
    background: "#1b1b1b",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 0 20px rgba(0,255,255,0.15)",
  },

  success: {
    textAlign: "center",
    color: "#00ff99",
    marginBottom: "30px",
  },

  bookingBox: {
    background: "#2b2b2b",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
  },

  bookingId: {
    color: "#00ffff",
    letterSpacing: "2px",
    marginTop: "10px",
  },

  details: {
    marginTop: "30px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    background: "#2b2b2b",
    padding: "15px",
    borderRadius: "10px",
    marginTop: "15px",
  },

  button: {
    width: "100%",
    marginTop: "30px",
    padding: "15px",
    border: "none",
    borderRadius: "10px",
    background: "#00ffff",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Success;