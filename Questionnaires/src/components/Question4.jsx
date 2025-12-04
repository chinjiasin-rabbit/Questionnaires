import React from "react";

// --- Reusable Components ---

// Checkbox group
const CheckboxGroup = ({ name, options, selected, onChange }) => (
  <>
    {options.map((opt) => (
      <label key={opt} style={{ display: "block", marginBottom: "4px" }}>
        <input
          type="checkbox"
          name={name}
          value={opt}
          checked={selected.includes(opt)}
          onChange={onChange}
          className="blue-checkbox"
        />{" "}
        {opt}
      </label>
    ))}
  </>
);

// Radio button group
const RadioGroup = ({ name, options, selected, onChange }) => (
  <>
    {options.map((opt) => (
      <label key={opt} style={{ display: "block", marginBottom: "4px" }}>
        <input
          type="radio"
          name={name}
          value={opt}
          checked={selected === opt}
          onChange={onChange}
          className="blue-radio"
        />{" "}
        {opt}
      </label>
    ))}
  </>
);

// Small text input
const TextInput = ({ value, onChange, placeholder }) => (
  <input
    type="text"
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    style={smallInputStyle}
  />
);

// Input styling
const smallInputStyle = {
  display: "block",
  width: "100%",
  maxWidth: "500px",
  marginTop: "6px",
  marginBottom: "8px",
  padding: "6px 10px",
  border: "1px solid #ccc",
  borderRadius: "4px",
  fontSize: "13px",
  fontFamily: "Arial, sans-serif",
};

// --- MES Response Section ---
const MESResponseSection = ({
  validAction,
  setValidAction,
  invalidAction,
  setInvalidAction,
}) => (
  <div className="sub-box" style={{ marginTop: "16px" }}>
    <h4 style={{ fontSize: "1rem" }}>2.2.1 MES Response Return</h4>

    <label style={{ fontSize: "0.9rem" }}>a. Valid</label>
    <textarea
      value={validAction}
      onChange={(e) => setValidAction(e.target.value)}
      onKeyDown={(e) => e.stopPropagation()}
      placeholder="Enter MES valid response..."
      rows={3}
      style={{ ...smallInputStyle, resize: "vertical" }}
    />

    <label style={{ fontSize: "0.9rem" }}>b. Invalid</label>
    <textarea
      value={invalidAction}
      onChange={(e) => setInvalidAction(e.target.value)}
      onKeyDown={(e) => e.stopPropagation()}
      placeholder="Enter MES invalid response..."
      rows={3}
      style={{ ...smallInputStyle, resize: "vertical" }}
    />
  </div>
);

// --- Transit Section ---
const TransitSection = ({
  transitBarcodeType,
  setTransitBarcodeType,
  hasTransitAPI,
  setHasTransitAPI,
  transitAPI,
  setTransitAPI,
}) => {
  const isTextboxEmpty = !transitAPI || transitAPI.trim() === "";

  return (
    <div className="sub-box" style={{ marginTop: "12px" }}>
      <h4>If yes, which barcode use to transit?</h4>

      <RadioGroup
        name="transit_barcode_type"
        options={["Panel Barcode", "Board Barcode"]}
        selected={transitBarcodeType}
        onChange={(e) => setTransitBarcodeType(e.target.value)}
      />

      <div style={{ marginTop: "12px" }}>
        <h4 style={{ fontSize: "1rem" }}>
          2.3.1 Is there any API for in-route transit function?
        </h4>

        <RadioGroup
          name="has_transit_api"
          options={["Yes", "No"]}
          selected={hasTransitAPI}
          onChange={(e) => {
            setHasTransitAPI(e.target.value);
            if (e.target.value === "No") {
              setTransitAPI("");
            }
          }}
        />

        {hasTransitAPI === "Yes" && (
          <div style={{ marginTop: 20 }}>
            <h4 style={{ marginBottom: 10, fontSize: "16px" }}>
              Compulsory fill in API details{" "}
              <span
                style={{
                  color: "#d32f2f",
                  fontWeight: "bold",
                  fontSize: "20px",
                }}
              >
                *
              </span>
            </h4>

            <textarea
              placeholder="Enter API details here... (Required)"
              value={transitAPI}
              onChange={(e) => setTransitAPI(e.target.value)}
              onKeyDown={(e) => e.stopPropagation()}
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
                  e.target.style.boxShadow =
                    "0 0 0 3px rgba(244, 67, 54, 0.1)";
                }
              }}
              onBlur={(e) => {
                e.target.style.borderColor = isTextboxEmpty
                  ? "#ff9800"
                  : "#4caf50";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main Question4 Component ---
function Question4({
  q = {
    text: "2.1 What is the method of AOI getting barcode validation",
    options: [
      "Get barcode via AOI camera (DTK)",
      "Get barcode via external file",
      "Get barcode via external barcode scanner",
    ],
  },
  q4Selection,
  setQ4Selection,
  barcodeType,
  setBarcodeType,
  barcodeOtherText,
  setBarcodeOtherText,
  dataSendMethod,
  setDataSendMethod,
  validAction,
  setValidAction,
  invalidAction,
  setInvalidAction,
  transitInRoute,
  setTransitInRoute,
  transitBarcodeType,
  setTransitBarcodeType,
  hasTransitAPI,
  setHasTransitAPI,
  transitAPI,
  setTransitAPI,
  skipBoardFunction,
  setSkipBoardFunction,
}) {
  // Handle checkbox change - now q4Selection should be an array
  const handleCheckboxChange = (e) => {
    const value = e.target.value;
    const currentSelections = Array.isArray(q4Selection) ? q4Selection : [];
    
    if (e.target.checked) {
      setQ4Selection([...currentSelections, value]);
    } else {
      setQ4Selection(currentSelections.filter(item => item !== value));
    }
  };

  const hasAnySelection = Array.isArray(q4Selection) && q4Selection.length > 0;

  return (
    <div className="form-container" style={{ maxWidth: "900px", margin: "0 auto" }}>
      {/* 2.1 AOI Getting Barcode Validation - NOW WITH CHECKBOXES */}
      <div className="box-container">
        <h3>{q.text}</h3>
        <CheckboxGroup
          name="q4_options"
          options={q.options}
          selected={Array.isArray(q4Selection) ? q4Selection : []}
          onChange={handleCheckboxChange}
        />
      </div>

      {/* 2.2 Barcode Validation */}
      {hasAnySelection && (
        <div className="box-container" style={{ maxWidth: "800px" }}>
          <h3>
            2.2 Which barcode use for validation <span style={{ color: "red" }}>*</span>
          </h3>

          <RadioGroup
            name="barcode_validation"
            options={["Panel Barcode", "Board Barcode", "Others"]}
            selected={barcodeType}
            onChange={(e) => {
              setBarcodeType(e.target.value);
              if (e.target.value !== "Others") {
                setBarcodeOtherText("");
              }
            }}
          />

          {barcodeType === "Others" && (
            <TextInput
              value={barcodeOtherText}
              onChange={(e) => setBarcodeOtherText(e.target.value)}
              placeholder="Please specify..."
            />
          )}

          {/* 2.2.a How does the application send data to the server */}
          {barcodeType && (
            <div className="sub-box" style={{ marginTop: "12px" }}>
              <h4 style={{ fontSize: "1rem" }}>
                How does the application send data to the server?
              </h4>

              <RadioGroup
                name="data_send_method"
                options={[
                  "Send once per panel (single submission for the entire panel)",
                  "Send multiple times per board (individual submission for each board)",
                ]}
                selected={dataSendMethod}
                onChange={(e) => setDataSendMethod(e.target.value)}
              />
            </div>
          )}

          {/* 2.2.1 MES Response */}
          {barcodeType && (
            <MESResponseSection
              validAction={validAction}
              setValidAction={setValidAction}
              invalidAction={invalidAction}
              setInvalidAction={setInvalidAction}
            />
          )}
        </div>
      )}

      {/* 2.3 Transit in route */}
      {barcodeType && (
        <div className="box-container" style={{ maxWidth: "800px" }}>
          <h3>2.3 Do you check in / check out?</h3>
          <RadioGroup
            name="transit_in_route"
            options={["Yes", "No"]}
            selected={transitInRoute}
            onChange={(e) => {
              setTransitInRoute(e.target.value);
              if (e.target.value === "No") {
                setTransitBarcodeType("");
                setHasTransitAPI("");
                setTransitAPI("");
              }
            }}
          />

          {transitInRoute === "Yes" && (
            <TransitSection
              transitBarcodeType={transitBarcodeType}
              setTransitBarcodeType={setTransitBarcodeType}
              hasTransitAPI={hasTransitAPI}
              setHasTransitAPI={setHasTransitAPI}
              transitAPI={transitAPI}
              setTransitAPI={setTransitAPI}
            />
          )}
        </div>
      )}

      {/* 2.4 Skip board function */}
      {barcodeType && (
        <div className="box-container" style={{ maxWidth: "800px" }}>
          <h3>2.4 Do you have skip board function through MES return?</h3>
          <RadioGroup
            name="skip_board_function"
            options={["Yes", "No"]}
            selected={skipBoardFunction}
            onChange={(e) => setSkipBoardFunction(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}

export default Question4;