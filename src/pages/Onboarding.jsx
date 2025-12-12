import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>SwipeToPlan</h1>
      <p>A collaborative decision-making game for groups</p>

      <div style={{ marginTop: "1.5rem", display: "grid", gap: "0.75rem", maxWidth: 420 }}>
        <label>
          First name
          <input style={{ width: "100%", padding: "0.6rem", marginTop: "0.25rem" }} />
        </label>

        <label>
          Email
          <input style={{ width: "100%", padding: "0.6rem", marginTop: "0.25rem" }} />
        </label>

        <button
          onClick={() => navigate("/setup")}
          style={{ padding: "0.75rem", cursor: "pointer" }}
        >
          Next
        </button>
      </div>
    </main>
  );
}
