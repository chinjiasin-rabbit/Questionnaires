import React from "react";

function Question3({ q, answers, handleAnswer }) {
  const handleSelect = (opt) => {
    handleAnswer(q.id, opt);
    
    // Clear API details if switching to "No"
    if (opt === "No") {
      handleAnswer("q3_apiDetails", "");
    }
  };

  const handleApiDetailsChange = (e) => {
    const value = e.target.value;
    handleAnswer("q3_apiDetails", value);
  };

  // Check if API details field should be shown
  const shouldShowApiDetails = answers[q.id] === "Yes";

  // Check if the textbox is empty (for validation styling)
  const isTextboxEmpty = !answers.q3_apiDetails || answers.q3_apiDetails.trim() === "";

  return (
    <div className="box-container">
      {/* Question Title */}
      <h3 dangerouslySetInnerHTML={{ __html: q.text }} />

      {/* Yes/No Radio Buttons */}
      <div className="radio-group">
        {q.options.map((opt) => (
          <label key={opt} className="radio-label">
            <input
              type="radio"
              name={`q${q.id}`}
              checked={answers[q.id] === opt}
              onChange={() => handleSelect(opt)}
              className="blue-radio"
            />
            {opt}
          </label>
        ))}
      </div>

      {/* API Details Textbox - Only shown when "Yes" is selected */}
      {shouldShowApiDetails && (
        <div style={{ marginTop: 20 }}>
          <h4 style={{ marginBottom: 10, fontSize: "16px" }}>
            Compulsory fill in API details{" "}
            <span style={{ color: "#d32f2f", fontWeight: "bold", fontSize: "20px" }}>
              *
            </span>
          </h4>

          <textarea
            placeholder="Enter API details here... (Required)"
            value={answers.q3_apiDetails || ""}
            onChange={handleApiDetailsChange}
            rows={5}
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "14px",
              fontFamily: "Arial, sans-serif",
              borderRadius: "6px",
              border: `2px solid ${isTextboxEmpty ? "#ff9800" : "#4caf50"}`,
              resize: "vertical",
              boxSizing: "border-box",
              outline: "none",
              transition: "all 0.3s ease",
              backgroundColor: isTextboxEmpty ? "#fff8f0" : "#ffffff",
            }}
            onFocus={(e) => {
              if (isTextboxEmpty) {
                e.target.style.borderColor = "#f44336";
                e.target.style.boxShadow = "0 0 0 3px rgba(244, 67, 54, 0.1)";
              }
            }}
            onBlur={(e) => {
              e.target.style.borderColor = isTextboxEmpty ? "#ff9800" : "#4caf50";
              e.target.style.boxShadow = "none";
            }}
            // ✅ Make Enter behave normally inside textarea
            onKeyDown={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default Question3;
