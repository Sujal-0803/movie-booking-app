import { useParams, Link } from "react-router-dom";
import movies from "../data";

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find(
    (m) => m.id === Number(id)
  );

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <img
          src={movie.image}
          alt={movie.title}
          style={styles.image}
        />

        <div style={styles.content}>
          <h1>{movie.title}</h1>
          <p style={styles.description}>
            {movie.description}
          </p>

          <h3>⭐ Rating: {movie.rating}</h3>
          <h3>🎟 Ticket Price: {movie.price}</h3>
          <h3>🕒 Showtime: 7:30 PM</h3>
          <Link to={`/book/${movie.id}`}>

            <button style={styles.button}>
              Book Seat
            </button>
          </Link>
        </div>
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
    width: "900px",
    display: "flex",
    background: "#1b1b1b",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 0 20px rgba(0,255,255,0.15)",
  },

  image: {
    width: "400px",
    height: "100%",
    objectFit: "cover",
  },

  content: {
    padding: "35px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "15px",
  },

  description: {
    lineHeight: "28px",
    color: "#cccccc",
  },

  button: {
    marginTop: "20px",
    padding: "15px",
    background: "#00ffff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default MovieDetails;