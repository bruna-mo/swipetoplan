import { useNavigate } from "react-router-dom";

export default function Invite() {
  const navigate = useNavigate();
  const code = "TRIP-7K4P"; // placeholder

  const copyLink = async () => {
    const link = `${window.location.origin}/join/${code}`;
    await navigator.clipboard.writeText(link);
    alert("Invite link copied!");
  };

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>Invite</h2>
      <p>Share this link with your group:</p>

      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
        <code style={{ padding: "0.5rem", background: "#f2f2f2" }}>{code}</code>
        <button onClick={copyLink} style={{ padding: "0.6rem", cursor: "pointer" }}>
          Copy invite link
        </button>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <button onClick={() => navigate("/game")} style={{ padding: "0.75rem", cursor: "pointer" }}>
          Start game
        </button>
      </div>
    </main>
  );
}
