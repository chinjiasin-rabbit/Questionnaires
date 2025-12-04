import React, { useState, useEffect } from "react";

function Question5({
  q = {
    id: 5,
    text: "3. Post-inspection data handling",
    options: ["Yes", "No"],
  },
  answers = {},
  handleAnswer = () => {},
}) {
  const saved = answers[q.id] || {};
  const currentAnswer = saved.mainAnswer || "";

  // --- Local states for sub-questions ---
  const [uploadFormat, setUploadFormat] = useState(saved.uploadFormat || "");
  const [validAction, setValidAction] = useState(saved.validAction || "");
  const [invalidAction, setInvalidAction] = useState(saved.invalidAction || "");
  const [postInspectionUpload, setPostInspectionUpload] = useState(
    saved.postInspectionUpload || ""
  );
  const [inspectionResults, setInspectionResults] = useState(
    saved.inspectionResults || []
  );
  const [mesReturnTextTrue, setMesReturnTextTrue] = useState(
    saved.mesReturnTextTrue || ""
  );
  const [mesReturnTextFalse, setMesReturnTextFalse] = useState(
    saved.mesReturnTextFalse || ""
  );
  const [uploadImages, setUploadImages] = useState(saved.uploadImages || "");
  const [imageMethod, setImageMethod] = useState(saved.imageMethod || "");
  const [methodDetails, setMethodDetails] = useState(saved.methodDetails || "");
  const [uploadedImageTypes, setUploadedImageTypes] = useState(
    saved.uploadedImageTypes || []
  );
  const [transitOut, setTransitOut] = useState(saved.transitOut || "");
  const [transitBarcode, setTransitBarcode] = useState(saved.transitBarcode || "");
  const [transitValidAction, setTransitValidAction] = useState(
    saved.transitValidAction || ""
  );
  const [transitInvalidAction, setTransitInvalidAction] = useState(
    saved.transitInvalidAction || ""
  );
  const [transitSendMethod, setTransitSendMethod] = useState(
    saved.transitSendMethod || ""
  );

  // --- Checkbox toggle handlers ---
  const handleInspectionResultCheckbox = (opt) => {
    setInspectionResults((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
    );
  };

  const handleUploadedImageTypes = (opt) => {
    setUploadedImageTypes((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
    );
  };

  // --- Sync answers to parent ---
  useEffect(() => {
    handleAnswer(q.id, {
      mainAnswer: currentAnswer,
      uploadFormat,
      validAction,
      invalidAction,
      postInspectionUpload,
      inspectionResults,
      mesReturnTextTrue,
      mesReturnTextFalse,
      uploadImages,
      imageMethod,
      methodDetails,
      uploadedImageTypes,
      transitOut,
      transitBarcode,
      transitValidAction,
      transitInvalidAction,
      transitSendMethod,
    });
  }, [
    currentAnswer,
    uploadFormat,
    validAction,
    invalidAction,
    postInspectionUpload,
    inspectionResults,
    mesReturnTextTrue,
    mesReturnTextFalse,
    uploadImages,
    imageMethod,
    methodDetails,
    uploadedImageTypes,
    transitOut,
    transitBarcode,
    transitValidAction,
    transitInvalidAction,
    transitSendMethod,
  ]);

  const isUploadFormatEmpty = !uploadFormat || uploadFormat.trim() === "";

  return (
    <div className="form-container" style={{ maxWidth: "900px", margin: "0 auto" }}>
      {/* 3. Post-inspection data handling */}
      <div className="box-container" style={{ maxWidth: "800px" }}>
        <h3 dangerouslySetInnerHTML={{ __html: q.text }} />
        {q.options.map((opt) => (
          <label key={opt}>
            <input
              type="radio"
              name={`q${q.id}`}
              value={opt}
              checked={currentAnswer === opt}
              onChange={() => {
                handleAnswer(q.id, { mainAnswer: opt });
                if (opt === "No") {
                  setUploadFormat("");
                  setValidAction("");
                  setInvalidAction("");
                }
              }}
            />{" "}
            {opt}
          </label>
        ))}

        {/* 3.1 API Details / Server Reply */}
        {currentAnswer === "Yes" && (
          <>
            <h4>
              API Details / Upload Format <span style={{ color: "red" }}>*</span>
            </h4>
            <textarea
              value={uploadFormat}
              onChange={(e) => setUploadFormat(e.target.value)}
              placeholder="Enter upload format..."
              rows={4}
              onKeyDown={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                padding: "12px",
                fontSize: "14px",
                fontFamily: "Arial, sans-serif",
                borderRadius: "6px",
                border: `2px solid ${isUploadFormatEmpty ? "#ff9800" : "#4caf50"}`,
                resize: "vertical",
                boxSizing: "border-box",
                outline: "none",
                transition: "all 0.3s ease",
                backgroundColor: isUploadFormatEmpty ? "#fff8f0" : "#ffffff",
              }}
            />

            <h4>MES response return</h4>
            <label style={{ fontSize: "0.9rem" }}>a. Valid</label>
            <textarea
              value={validAction}
              onChange={(e) => setValidAction(e.target.value)}
              placeholder="If valid, fill in actions"
              rows={2}
              style={smallInputStyle}
              onKeyDown={(e) => e.stopPropagation()}
            />
            <label style={{ fontSize: "0.9rem" }}>b. Invalid</label>
            <textarea
              value={invalidAction}
              onChange={(e) => setInvalidAction(e.target.value)}
              placeholder="If invalid, fill in actions"
              rows={2}
              style={smallInputStyle}
              onKeyDown={(e) => e.stopPropagation()}
            />
          </>
        )}
      </div>

      {/* 3.2 Post-Inspection Data */}
      <div className="box-container" style={{ maxWidth: "800px" }}>
        <h3>3.2 Will the post-inspection data be uploaded? (machine)</h3>
        <label>
          <input
            type="radio"
            value="Yes"
            checked={postInspectionUpload === "Yes"}
            onChange={(e) => setPostInspectionUpload(e.target.value)}
          />{" "}
          Yes
        </label>
        <label>
          <input
            type="radio"
            value="No"
            checked={postInspectionUpload === "No"}
            onChange={(e) => setPostInspectionUpload(e.target.value)}
          />{" "}
          No
        </label>

        {postInspectionUpload === "Yes" && (
          <div className="sub-box" style={{ marginTop: "10px" }}>
            <h4>3.2.1 What kind of inspection result is uploaded?</h4>
            {["All Pass", "NG (Not Good)", "Repair Pass/ False Call"].map((opt) => (
              <label key={opt}>
                <input
                  type="checkbox"
                  checked={inspectionResults.includes(opt)}
                  onChange={() => handleInspectionResultCheckbox(opt)}
                />{" "}
                {opt}
              </label>
            ))}

            <h4>3.2.2 MES Return</h4>
            <label style={{ fontSize: "0.9rem" }}>a. True</label>
            <textarea
              value={mesReturnTextTrue}
              onChange={(e) => setMesReturnTextTrue(e.target.value)}
              placeholder="If valid, fill in actions..."
              rows={2}
              style={smallInputStyle}
              onKeyDown={(e) => e.stopPropagation()}
            />
            <label style={{ fontSize: "0.9rem" }}>b. False</label>
            <textarea
              value={mesReturnTextFalse}
              onChange={(e) => setMesReturnTextFalse(e.target.value)}
              placeholder="If invalid, fill in actions..."
              rows={2}
              style={smallInputStyle}
              onKeyDown={(e) => e.stopPropagation()}
            />

            <h4>3.2.3 Do you upload images?</h4>
            {["Yes", "No"].map((opt) => (
              <label key={opt}>
                <input
                  type="radio"
                  value={opt}
                  checked={uploadImages === opt}
                  onChange={() => setUploadImages(opt)}
                />{" "}
                {opt}
              </label>
            ))}

            {uploadImages === "Yes" && (
              <div className="sub-box" style={{ marginTop: "10px" }}>
                <h5>*What Is The Method?</h5>
                {["FTP", "File Sharing", "Others"].map((opt) => (
                  <div key={opt} style={{ marginBottom: "8px" }}>
                    <label>
                      <input
                        type="radio"
                        value={opt}
                        checked={imageMethod === opt}
                        onChange={() => {
                          setImageMethod(opt);
                          setMethodDetails("");
                        }}
                      />{" "}
                      {opt}
                    </label>
                    {imageMethod === opt && (
                      <textarea
                        value={methodDetails}
                        onChange={(e) => setMethodDetails(e.target.value)}
                        placeholder={`Enter details for ${opt} method...`}
                        rows={2}
                        style={smallInputStyle}
                        onKeyDown={(e) => e.stopPropagation()}
                      />
                    )}
                  </div>
                ))}

                <h5>*Uploaded Image Type</h5>
                {[
                  "Full Panel Image",
                  "NG Component Image",
                  "Good Component Image",
                ].map((opt) => (
                  <label key={opt} style={{ display: "block", marginBottom: "4px" }}>
                    <input
                      type="checkbox"
                      value={opt}
                      checked={uploadedImageTypes.includes(opt)}
                      onChange={() => handleUploadedImageTypes(opt)}
                    />{" "}
                    {opt}
                  </label>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3.3 Transit Out */}
      <div className="box-container" style={{ maxWidth: "800px" }}>
        <h3>3.3 Do you have transit out function? (machine) </h3>
        {["Yes", "No"].map((opt) => (
          <label key={opt}>
            <input
              type="radio"
              value={opt}
              checked={transitOut === opt}
              onChange={() => setTransitOut(opt)}
            />{" "}
            {opt}
          </label>
        ))}

        {transitOut === "Yes" && (
          <div className="sub-box" style={{ marginTop: "10px" }}>
            <h5>If yes, which barcode used to transit?</h5>
            {["Panel Barcode", "Board Barcode"].map((opt) => (
              <label key={opt}>
                <input
                  type="radio"
                  value={opt}
                  checked={transitBarcode === opt}
                  onChange={() => setTransitBarcode(opt)}
                />{" "}
                {opt}
              </label>
            ))}

            <h5 style={{ marginTop: "12px" }}>How does the application send data to the server?</h5>
            {[
              "Send once per panel (single submission for the entire panel)",
              "Send multiple times per board (individual submission for each board)",
            ].map((opt) => (
              <label key={opt} style={{ display: "block", marginBottom: "4px" }}>
                <input
                  type="radio"
                  value={opt}
                  checked={transitSendMethod === opt}
                  onChange={() => setTransitSendMethod(opt)}
                />{" "}
                {opt}
              </label>
            ))}

            <h5 style={{ marginTop: "12px" }}>MES response return</h5>
            <label style={{ fontSize: "0.9rem" }}>a. Valid</label>
            <textarea
              value={transitValidAction}
              onChange={(e) => setTransitValidAction(e.target.value)}
              placeholder="If valid, fill in actions"
              rows={2}
              style={smallInputStyle}
              onKeyDown={(e) => e.stopPropagation()}
            />
            <label style={{ fontSize: "0.9rem" }}>b. Invalid</label>
            <textarea
              value={transitInvalidAction}
              onChange={(e) => setTransitInvalidAction(e.target.value)}
              placeholder="If invalid, fill in actions"
              rows={2}
              style={smallInputStyle}
              onKeyDown={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// --- Reusable small input style ---
const smallInputStyle = {
  display: "block",
  width: "100%",
  maxWidth: "500px",
  marginTop: "6px",
  marginBottom: "8px",
  padding: "8px 12px",
  border: "1px solid #ccc",
  borderRadius: "4px",
  fontSize: "14px",
  resize: "vertical",
};

export default Question5;
