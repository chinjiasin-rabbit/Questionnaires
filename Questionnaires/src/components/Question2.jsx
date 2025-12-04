import React from "react";

// 1. Accept compulsoryInputId as a prop
function Question2({ q, answers, handleAnswer, q2Custom, setQ2Custom, compulsoryInputId }) {
  // Handle radio button selection (Yes/No)
  const handleSelect = (option) => {
    handleAnswer(q.id, option);

    // Clear API details when switching to "No"
    if (option === "No") {
      setQ2Custom({ Yes: "", No: "" });
    }
  };

  // Handle textarea input change
  const handleApiDetailsChange = (e) => {
    const inputValue = e.target.value;
    setQ2Custom((prev) => ({
      ...prev,
      Yes: inputValue,
    }));
  };

  // Check if we should show the API details textbox
  const shouldShowApiDetails = answers[q.id] === "Yes";

  // Check if the textbox is empty (for validation styling)
  const isTextboxEmpty = !q2Custom.Yes || q2Custom.Yes.trim() === "";

  return (
    <div className="box-container">
      {/* Question Title */}
      <h3 dangerouslySetInnerHTML={{ __html: q.text }} />

      {/* Yes/No Radio Buttons */}
      <div className="radio-group">
        {q.options.map((option) => (
          <label key={option} className="radio-label">
            <input
              type="radio"
              name={`question_${q.id}`}
              value={option}
              checked={answers[q.id] === option}
              onChange={() => handleSelect(option)}
              className="blue-radio"
            />
            {option}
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
            // 2. Set the ID on the textarea element
            id={compulsoryInputId} 
            placeholder="Enter API details here... (Required)"
            value={q2Custom.Yes || ""}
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
            // Prevent Enter from triggering page navigation
            onKeyDown={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default Question2;