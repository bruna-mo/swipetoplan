import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function generateCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export default function Invite() {
  const navigate = useNavigate();
  const [setup, setSetup] = useState(null);
  const [code] = useState(generateCode());

  useEffect(() => {
    const data = localStorage.getItem("swipetoplan_setup");
    if (!data) {
      navigate("/setup");
      return;
    }
    setSetup(JSON.parse(data));
  }, [navigate]);

  const copyLink = async () => {
    const link = `${window.location.origin}/game?session=${code}`;
    await navigator.clipboard.writeText(link);
    alert("Link copiado!");
  };

  if (!setup) return null;

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: 600 }}>
      <h2>Invite your group</h2>

      <p><strong>City:</strong> {setup.city}</p>
      <p><strong>Attractions:</strong> {setup.cardCount}</p>
      <p><strong>Vibes:</strong> {setup.vibes.join(", ")}</p>

      <div style={{ marginTop: "1.5rem" }}>
        <p><strong>Session code</strong></p>
        <code style={{ padding: "0.5rem", background: "#f2f2f2" }}>{code}</code>
      </div>

      <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
        <button onClick={copyLink} style={{ padding: "0.6rem", cursor: "pointer" }}>
          Copy invite link
        </button>

        <button
          onClick={() => navigate("/game")}
          style={{ padding: "0.6rem", cursor: "pointer" }}
        >
          Start game
        </button>
      </div>
    </main>
  );
}
