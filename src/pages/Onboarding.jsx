import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h1>SwipeToPlan</h1>
        <p>A collaborative decision-making game for groups</p>

        <div style={{ marginTop: "1.25rem", display: "grid", gap: 12, maxWidth: 420 }}>
          <label>
            First name
            <input />
          </label>

          <label>
            Email
            <input />
          </label>

          <button className="btnPrimary" onClick={() => navigate("/setup")}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
