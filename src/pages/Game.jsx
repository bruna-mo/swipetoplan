import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MOCK_ATTRACTIONS } from "../data/mockAttractions";

export default function Game() {
  const navigate = useNavigate();
  const [setup, setSetup] = useState(null);
  const [index, setIndex] = useState(0);
  const [votes, setVotes] = useState([]); // { attractionId, vote: "yes" | "no" }

  useEffect(() => {
    const data = localStorage.getItem("swipetoplan_setup");
    if (!data) {
      navigate("/setup");
      return;
    }
    setSetup(JSON.parse(data));
  }, [navigate]);

  const deck = useMemo(() => {
    if (!setup) return [];

    // MVP: filtra por vibes (se bater pelo menos 1 tag)
    const filtered = MOCK_ATTRACTIONS.filter((a) =>
      a.tags.some((t) => setup.vibes.includes(t))
    );

    // pega só até o cardCount (no mock temos 10, então vai limitar)
    return filtered.slice(0, Math.min(setup.cardCount, filtered.length));
  }, [setup]);

  const current = deck[index];
  const total = deck.length;

  const submitVote = (vote) => {
    if (!current) return;

    setVotes((prev) => [
      ...prev,
      { attractionId: current.id, vote }
    ]);

    const nextIndex = index + 1;

    if (nextIndex >= total) {
      // salva votos e vai para resultados
      localStorage.setItem("swipetoplan_votes", JSON.stringify([
        ...votes,
        { attractionId: current.id, vote }
      ]));
      navigate("/results");
      return;
    }

    setIndex(nextIndex);
  };

  if (!setup) return null;

  if (total === 0) {
    return (
      <main style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: 600 }}>
        <h2>No matches</h2>
        <p>None of the mock attractions match your selected vibes yet.</p>
        <button onClick={() => navigate("/setup")} style={{ padding: "0.75rem", cursor: "pointer" }}>
          Back to setup
        </button>
      </main>
    );
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: 700 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h2>Vote</h2>
        <p style={{ margin: 0 }}>{index + 1} / {total}</p>
      </div>

      <div style={{ marginTop: "1rem", border: "1px solid #ddd", borderRadius: 16, overflow: "hidden" }}>
        <img
          src={current.imageUrl}
          alt={current.name}
          style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }}
        />
        <div style={{ padding: "1rem" }}>
          <h3 style={{ marginTop: 0 }}>{current.name}</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {current.tags.map((t) => (
              <span key={t} style={{ fontSize: 12, padding: "0.25rem 0.5rem", border: "1px solid #ccc", borderRadius: 999 }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
        <button
          onClick={() => submitVote("no")}
          style={{ flex: 1, padding: "0.9rem", cursor: "pointer" }}
        >
          👎 Pass
        </button>
        <button
          onClick={() => submitVote("yes")}
          style={{ flex: 1, padding: "0.9rem", cursor: "pointer" }}
        >
          👍 Want
        </button>
      </div>
    </main>
  );
}
