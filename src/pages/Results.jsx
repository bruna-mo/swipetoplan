import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MOCK_ATTRACTIONS } from "../data/mockAttractions";

export default function Results() {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);

  useEffect(() => {
    const rawVotes = localStorage.getItem("swipetoplan_votes");

    if (!rawVotes) {
      navigate("/game");
      return;
    }

    const votes = JSON.parse(rawVotes);

    // Count yes / no per attraction
    const voteMap = {};

    votes.forEach(({ attractionId, vote }) => {
      if (!voteMap[attractionId]) {
        voteMap[attractionId] = { yes: 0, total: 0 };
      }
      voteMap[attractionId].total += 1;
      if (vote === "yes") voteMap[attractionId].yes += 1;
    });

    const ranked = MOCK_ATTRACTIONS.map((a) => {
      const stats = voteMap[a.id] || { yes: 0, total: 0 };
      const score = stats.total
        ? Math.round((stats.yes / stats.total) * 100)
        : 0;

      return {
        ...a,
        score,
        votes: stats,
      };
    }).sort((a, b) => b.score - a.score);

    setResults(ranked);
  }, [navigate]);

  return (
    <div className="container">
      <div className="card">
          <h2>Results</h2>

          {results.length === 0 && <p>No results yet.</p>}

          <ol style={{ paddingLeft: "1.25rem" }}>
            {results.map((a) => (
              <li key={a.id} style={{ marginBottom: "1.25rem" }}>
                <strong>{a.name}</strong>
                <div style={{ fontSize: 14 }}>
                  👍 {a.votes.yes} / {a.votes.total} votes —{" "}
                  <strong>{a.score}%</strong>
                </div>
              </li>
            ))}
          </ol>

          <button
            onClick={() => navigate("/setup")}
            style={{ marginTop: "2rem", padding: "0.75rem", cursor: "pointer" }}
          >
            Start a new plan
          </button>
      </div>
    </div>
  );
}
