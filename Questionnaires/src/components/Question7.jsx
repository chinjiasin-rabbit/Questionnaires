import React from "react";

function Question7({
  answers,
  handleAnswer,
  q7Actions,
  toggleQ7Action,
  q7Custom,
  setQ7Custom,
  q7ShowOpposite,
  setQ7ShowOpposite,
}) {
  const subQuestions = [
    {
      id: "q7_1",
      label: "6.1 Is post-inspection data uploaded?",
      compulsoryAction: "Trigger MES script to upload machine inspection results to server",
      optionalActions: [],
    },
    {
      id: "q7_2",
      label: "6.2 Is there a post-inspection request for board exit?",
      compulsoryAction: "Trigger MES script to run barcode validation",
      optionalActions: [],
    },
    {
      id: "q7_3",
      label: "6.3 Has post-inspection barcode verification been performed?",
      compulsoryAction: "Trigger MES script to run barcode validation",
      optionalActions: [],
    },
  ];

  return (
    <div>
      <h3>6. Post-Inspection Section</h3>

      {subQuestions.map((sq) => {
        // const oppositeBranch = answers[sq.id] === "Yes" ? "No" : "Yes";
        // const actions = answers[sq.id] === "Yes"
        //   ? [sq.compulsoryAction, ...(q7Actions[sq.id] || [])]
        //   : ["Release board from AOI", ...(q7Actions[sq.id] || [])];

        return (
          <div key={sq.id} className="box-container">
            <h4>{sq.label}</h4>
            <div className="radio-group horizontal">
              <label>
                <input
                  type="radio"
                  name={sq.id}
                  checked={answers[sq.id] === "Yes"}
                  onChange={() => handleAnswer(sq.id, "Yes")}
                  className="blue-radio"
                />
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name={sq.id}
                  checked={answers[sq.id] === "No"}
                  onChange={() => handleAnswer(sq.id, "No")}
                  className="blue-radio"
                />
                No
              </label>
            </div>

            {answers[sq.id] && (
              <>
                {/* Optional Custom Action Input */}
                <div className="box-container" style={{ marginTop: 10 }}>
                  <label style={{ display: "block", marginBottom: 6 }}>
                    Other (optional):
                  </label>
                  <input
                    type="text"
                    placeholder="Enter custom action"
                    value={q7Custom[sq.id] || ""}
                    onChange={(e) =>
                      setQ7Custom((prev) => ({
                        ...prev,
                        [sq.id]: e.target.value,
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
              </>
            )}

            {/* Opposite branch toggle (still commented out)
            {answers[sq.id] && (
              <div className="box-container" style={{ marginTop: 10 }}>
                <h4 style={{ color: "red" }}>
                  * Do you also want to see actions for the{" "}
                  <strong></strong> branch? (Optional)
                </h4>
                <div className="radio-group horizontal">
                  <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <input
                      type="radio"
                      name={`${sq.id}_showOpp`}
                      checked={q7ShowOpposite === "Yes"}
                      onChange={() => setQ7ShowOpposite("Yes")}
                      className="blue-radio"
                    />
                    Yes
                  </label>
                  <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <input
                      type="radio"
                      name={`${sq.id}_showOpp`}
                      checked={q7ShowOpposite === "No"}
                      onChange={() => setQ7ShowOpposite("No")}
                      className="blue-radio"
                    />
                    No
                  </label>
                </div>
              </div>
            )}*/}
          </div>
        );
      })}
    </div>
  );
}

export default Question7;
