import { useNavigate } from "react-router-dom";

export default function Setup() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>Setup</h2>
      <p>City, number of cards, and vibes go here.</p>

      <button onClick={() => navigate("/invite")} style={{ padding: "0.75rem", cursor: "pointer" }}>
        Next
      </button>
    </main>
  );
}
