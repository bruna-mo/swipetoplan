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
    alert("Link copied!");
  };

  if (!setup) return null;

  return (
    <div className="container">
      <div className="card">
        <h2>Invite your group</h2>

        <p><strong>City:</strong> {setup.city}</p>
        <p><strong>Attractions:</strong> {setup.cardCount}</p>
        <p><strong>Vibes:</strong> {setup.vibes.join(", ")}</p>

        <div className="spacer" />

        <p><strong>Session code</strong></p>
        <code style={{ padding: "8px 12px", borderRadius: 10, display: "inline-block" }}>
          {code}
        </code>

        <div className="spacer" />

        <div className="row">
          <button onClick={copyLink}>
            Copy invite link
          </button>

          <button
            className="btnPrimary"
            onClick={() => navigate("/game")}
          >
            Start game
          </button>
        </div>
      </div>
    </div>
  );
}
