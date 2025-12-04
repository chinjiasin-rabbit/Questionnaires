import React from "react";

function Question8({
  q,
  answers,
  handleAnswer,
  q8Actions,
  toggleQ8Action,
  q8Custom,
  setQ8Custom,
  q8ShowOpposite,
  setQ8ShowOpposite,
}) {
  if (!q) return null;

  const branches = ["Valid", "Invalid"];

  // Determine the opposite branch
  const chosenBranch = answers[q.id];
  const oppositeBranch =
    chosenBranch === "Valid" ? "Invalid" : chosenBranch === "Invalid" ? "Valid" : null;

  return (
    <div>
      {/* Main Question */}
      <div className="box-container">
        <h3 dangerouslySetInnerHTML={{ __html: q.text }} />
        <div className="radio-group horizontal">
          {branches.map((branch) => (
            <label key={branch}>
              <input
                type="radio"
                name={`q${q.id}`}
                checked={answers[q.id] === branch}
                onChange={() => handleAnswer(q.id, branch)}
                className="blue-radio"
              />
              {branch}
            </label>
          ))}
        </div>
      </div>

      {/* Custom action input */}
      {chosenBranch && (
        <div className="box-container" style={{ marginTop: 10 }}>
          <label style={{ display: "block", marginBottom: 6 }}>
            Other (optional):
          </label>
          <input
            type="text"
            placeholder="Enter custom action for this branch"
            value={q8Custom[chosenBranch] || ""}
            onChange={(e) =>
              setQ8Custom((prev) => ({
                ...prev,
                [chosenBranch]: e.target.value,
              }))
            }
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 6,
              border: "1px solid #ccc",
            }}
          />
        </div>
      )}

      {/* Opposite branch toggle (still commented out)
      {chosenBranch && oppositeBranch && (
        <div className="box-container" style={{ marginTop: 10 }}>
          <h4 style={{ color: "red" }}>
            * Do you also want to show actions for the <strong>{oppositeBranch}</strong> branch? (Optional)
          </h4>
          <div className="radio-group horizontal">
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="radio"
                name="q8_show_opp"
                checked={q8ShowOpposite === "Yes"}
                onChange={() => setQ8ShowOpposite("Yes")}
                className="blue-radio"
              />
              Yes
            </label>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="radio"
                name="q8_show_opp"
                checked={q8ShowOpposite === "No"}
                onChange={() => setQ8ShowOpposite("No")}
                className="blue-radio"
              />
              No
            </label>
          </div>
        </div>
      )}*/}
    </div>
  );
}

export default Question8;