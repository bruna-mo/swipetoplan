import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MOCK_ATTRACTIONS } from "../data/mockAttractions";

export default function Game() {
  const navigate = useNavigate();
  const [setup, setSetup] = useState(null);
  const [index, setIndex] = useState(0);
  const [votes, setVotes] = useState([]);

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

    const filtered = MOCK_ATTRACTIONS.filter((a) =>
      a.tags.some((t) => setup.vibes.includes(t))
    );

    return filtered.slice(0, Math.min(setup.cardCount, filtered.length));
  }, [setup]);

  const current = deck[index];
  const total = deck.length;

  const submitVote = (vote) => {
    if (!current) return;

    setVotes((prev) => [...prev, { attractionId: current.id, vote }]);

    const nextIndex = index + 1;

    if (nextIndex >= total) {
      localStorage.setItem(
        "swipetoplan_votes",
        JSON.stringify([...votes, { attractionId: current.id, vote }])
      );
      navigate("/results");
      return;
    }

    setIndex(nextIndex);
  };

  if (!setup) return null;

  if (total === 0) {
    return (
      <div className="container">
        <div className="card">
          <h2>No matches</h2>
          <p>None of the mock attractions match your selected vibes yet.</p>
          <button className="btnPrimary" onClick={() => navigate("/setup")}>
            Back to setup
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2 style={{ margin: 0 }}>Vote</h2>
          <p style={{ margin: 0 }}>{index + 1} / {total}</p>
        </div>

        <div className="spacer" />

        <div style={{ border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
          <img
            src={current.imageUrl}
            alt={current.name}
            style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }}
          />
          <div style={{ padding: "1rem" }}>
            <h3 style={{ margin: "0 0 10px" }}>{current.name}</h3>

            <div className="row">
              {current.tags.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="spacer" />

        <div className="row" style={{ gap: 12 }}>
          <button onClick={() => submitVote("no")} style={{ flex: 1 }}>
            👎 Pass
          </button>

          <button className="btnPrimary" onClick={() => submitVote("yes")} style={{ flex: 1 }}>
            👍 Want
          </button>
        </div>
      </div>
    </div>
  );
}

