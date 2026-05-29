import { Link } from "react-router-dom";
import movies from "../data";

function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>
        Movie Booking System
      </h1>

      <div style={styles.grid}>
        {movies.map((movie) => (
          <div key={movie.id} style={styles.card}>
            <img
              src={movie.image}
              alt={movie.title}
              style={styles.image}
            />

            <div style={styles.content}>
              <h2>{movie.title}</h2>
              <p>{movie.description}</p>
              <div style={styles.info}>
                <span>⭐ {movie.rating}</span>
                <span>{movie.price}</span>
              </div>
              <Link to={`/movie/${movie.id}`}>
                <button style={styles.button}>
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0f0f0f",
    padding: "40px",
    color: "white",
  },

  heading: {
    textAlign: "center",
    marginBottom: "40px",
    fontSize: "45px",
    color: "#00ffff",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
  },

  card: {
    background: "#1b1b1b",
    borderRadius: "18px",
    overflow: "hidden",
    boxShadow: "0 0 15px rgba(0,255,255,0.15)",
    transition: "0.3s",
  },

  image: {
    width: "100%",
    height: "350px",
    objectFit: "cover",
  },

  content: {
    padding: "18px",
  },

  info: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    marginBottom: "15px",
    color: "#00ffff",
    fontWeight: "bold",
  },

  button: {
    width: "100%",
    padding: "13px",
    background: "#00ffff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
  },
};
export default Home;