import { useNavigate } from "react-router-dom";

export default function Game() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>Game</h2>
      <p>Swipe UI will live here.</p>

      <button onClick={() => navigate("/results")} style={{ padding: "0.75rem", cursor: "pointer" }}>
        Finish (temporary)
      </button>
    </main>
  );
}
