import { useState } from "react";
import { useNavigate } from "react-router-dom";

const VIBES = [
  "Outdoors",
  "Bohemian",
  "Foody",
  "Artsy",
  "Educational",
  "Child friendly",
  "Unique to this destination",
  "Coffee enthusiast"
];

export default function Setup() {
  const navigate = useNavigate();

  const [city, setCity] = useState("");
  const [cardCount, setCardCount] = useState(30);
  const [vibes, setVibes] = useState([]);

  const toggleVibe = (vibe) => {
    setVibes((prev) =>
      prev.includes(vibe)
        ? prev.filter((v) => v !== vibe)
        : [...prev, vibe]
    );
  };

  const handleNext = () => {
    const sessionData = { city, cardCount, vibes };
    localStorage.setItem("swipetoplan_setup", JSON.stringify(sessionData));
    navigate("/invite");
  };

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: 600 }}>
      <h2>Setup your plan</h2>

      <label>
        City
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ width: "100%", padding: "0.6rem", marginTop: "0.25rem" }}
        />
      </label>

      <h3 style={{ marginTop: "1.5rem" }}>Number of attractions</h3>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        {[30, 60, 90].map((n) => (
          <button
            key={n}
            onClick={() => setCardCount(n)}
            style={{
              padding: "0.6rem 1rem",
              background: cardCount === n ? "#000" : "#eee",
              color: cardCount === n ? "#fff" : "#000",
              border: "none",
              cursor: "pointer"
            }}
          >
            {n}
          </button>
        ))}
      </div>

      <h3 style={{ marginTop: "1.5rem" }}>What are you into?</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {VIBES.map((vibe) => (
          <button
            key={vibe}
            onClick={() => toggleVibe(vibe)}
            style={{
              padding: "0.5rem 0.75rem",
              borderRadius: "999px",
              border: "1px solid #ccc",
              background: vibes.includes(vibe) ? "#000" : "#fff",
              color: vibes.includes(vibe) ? "#fff" : "#000",
              cursor: "pointer"
            }}
          >
            {vibe}
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={!city || vibes.length === 0}
        style={{
          marginTop: "2rem",
          padding: "0.75rem",
          width: "100%",
          cursor: "pointer"
        }}
      >
        Next
      </button>
    </main>
  );
}
