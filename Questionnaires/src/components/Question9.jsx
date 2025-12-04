import React from "react";

function Question9({
  q,
  answers,
  handleAnswer,
  q9Actions,
  toggleQ9Action,
  q9Custom,
  setQ9Custom,
  q9ShowOpposite,
  setQ9ShowOpposite,
}) {
  if (!q) return null;

  const branches = ["Yes", "No"];
  const chosenBranch = answers[q.id];
  const oppositeBranch =
    chosenBranch === "Yes" ? "No" : chosenBranch === "No" ? "Yes" : null;

  return (
    <div>
      {/* Main Question */}
      <div className="box-container">
        <h3 dangerouslySetInnerHTML={{ __html: q.text }} />
        <div className="radio-group horizontal">
          {branches.map((branch) => (
            <label key={branch} className="radio-label">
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
            value={q9Custom[chosenBranch] || ""}
            onChange={(e) =>
              setQ9Custom((prev) => ({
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

      {/* Opposite branch toggle 
      {chosenBranch && oppositeBranch && (
        <div className="box-container" style={{ marginTop: 10 }}>
          <h4 style={{ color: "red" }}>
            * Do you also want to show actions for the <strong>{oppositeBranch}</strong> branch? (Optional)
          </h4>
          <div className="radio-group horizontal">
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="radio"
                name="q9_show_opp"
                checked={q9ShowOpposite === "Yes"}
                onChange={() => setQ9ShowOpposite("Yes")}
                className="blue-radio"
              />
              Yes
            </label>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="radio"
                name="q9_show_opp"
                checked={q9ShowOpposite === "No"}
                onChange={() => setQ9ShowOpposite("No")}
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

export default Question9;
