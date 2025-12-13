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
  "Coffee enthusiast",
];

export default function Setup() {
  const navigate = useNavigate();

  const [city, setCity] = useState("");
  const [cardCount, setCardCount] = useState(30);
  const [vibes, setVibes] = useState([]);

  const toggleVibe = (vibe) => {
    setVibes((prev) =>
      prev.includes(vibe) ? prev.filter((v) => v !== vibe) : [...prev, vibe]
    );
  };

  const handleNext = () => {
    const sessionData = { city, cardCount, vibes };
    localStorage.setItem("swipetoplan_setup", JSON.stringify(sessionData));
    navigate("/invite");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Setup your plan</h2>

        <label>
          City
          <input value={city} onChange={(e) => setCity(e.target.value)} />
        </label>

        <h3>Number of attractions</h3>
        <div className="row">
          {[30, 60, 90].map((n) => (
            <button
              key={n}
              onClick={() => setCardCount(n)}
              className={cardCount === n ? "btnPrimary" : ""}
              type="button"
            >
              {n}
            </button>
          ))}
        </div>

        <h3>What are you into?</h3>
        <div className="row">
          {VIBES.map((vibe) => {
            const active = vibes.includes(vibe);
            return (
              <button
                key={vibe}
                onClick={() => toggleVibe(vibe)}
                className={`chip ${active ? "chipActive" : ""}`}
                type="button"
              >
                {vibe}
              </button>
            );
          })}
        </div>

        <div className="spacer" />

        <button
          onClick={handleNext}
          disabled={!city || vibes.length === 0}
          className="btnPrimary"
          style={{ width: "100%" }}
          type="button"
        >
          Next
        </button>
      </div>
    </div>
  );
}
