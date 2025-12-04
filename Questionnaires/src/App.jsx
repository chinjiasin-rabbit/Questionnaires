import React, { useState, useEffect, useCallback, useRef } from "react";
import mermaid from "mermaid";
import "./App.css";
import logo from "./assets/vitroxlogo.png";

import Question2 from "./components/Question2";
import Question3 from "./components/Question3";
import Question4 from "./components/Question4";
import Question5 from "./components/Question5";
import Question6 from "./components/Question6";

mermaid.initialize({
  startOnLoad: false,
  theme: "default",
  securityLevel: "loose",
  flowchart: {
    htmlLabels: true,
    curve: "linear",
    nodeSpacing: 50,
    rankSpacing: 80,
    padding: 15,
  },
});

// Helper function to check if text needs dropdown (more than 3 lines)
const needsDropdown = (text) => {
  if (!text) return false;
  const lines = text.split(/[\n\r]+/).filter(line => line.trim() !== '');
  return lines.length > 3 || text.length > 120;
};

// Helper function to truncate text for collapsed state
const getTruncatedText = (text, maxLines = 2) => {
  if (!text) return "";
  const lines = text.split(/[\n\r]+/).filter(line => line.trim() !== '');
  if (lines.length <= maxLines && text.length <= 120) return text;
  
  if (lines.length === 1 && text.length > 120) {
    const words = text.split(/\s+/);
    let truncated = "";
    let charCount = 0;
    for (let i = 0; i < words.length; i++) {
      if (charCount + words[i].length > 80) break;
      truncated += (i > 0 ? " " : "") + words[i];
      charCount += words[i].length + 1;
    }
    return truncated + "...";
  }
  
  return lines.slice(0, maxLines).join('\n') + '...';
};

const CustomAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '20px 30px',
          borderRadius: '8px',
          boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
          maxWidth: '400px',
          width: '90%',
          textAlign: 'center',
          animation: 'fadeIn 0.3s',
        }}
        onClick={e => e.stopPropagation()}
      >
        <h3 style={{ color: '#d9534f', marginBottom: '15px' }}>⚠️ Questionnaires</h3>
        <p style={{ marginBottom: '20px', fontSize: '16px' }}>{message}</p>
        <button
          onClick={onClose}
          style={{
            backgroundColor: '#143567',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          OK
        </button>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

function App() {
  const [userName, setUserName] = useState("");
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [answers, setAnswers] = useState({});
  
  const [q2Actions, setQ2Actions] = useState({ Yes: [], No: [] });
  const [q2Custom, setQ2Custom] = useState({ Yes: "", No: "" });
  const [q2ShowOpposite, setQ2ShowOpposite] = useState(null);
  
  const [q4Selection, setQ4Selection] = useState([]);
  const [dataSendMethod, setDataSendMethod] = useState("");
  const [q4Custom, setQ4Custom] = useState("");
  const [q4ExtraFunctions, setQ4ExtraFunctions] = useState([]);
  const [barcodeType, setBarcodeType] = useState("");
  const [barcodeOtherText, setBarcodeOtherText] = useState("");
  const [validAction, setValidAction] = useState("");
  const [invalidAction, setInvalidAction] = useState("");
  const [transitInRoute, setTransitInRoute] = useState("");
  const [transitBarcodeType, setTransitBarcodeType] = useState("");
  const [hasTransitAPI, setHasTransitAPI] = useState("");
  const [transitAPI, setTransitAPI] = useState("");
  const [skipBoardFunction, setSkipBoardFunction] = useState("");
  const [extraFunctionsSelected, setExtraFunctionsSelected] = useState([]);
  const [extraFunctionOtherText, setExtraFunctionOtherText] = useState("");
  
  const [q5Actions, setQ5Actions] = useState({ Yes: [], No: [] });
  const [q5Custom, setQ5Custom] = useState({ Yes: "", No: "" });
  const [q5ShowOpposite, setQ5ShowOpposite] = useState(null);
  
  const [q6Actions, setQ6Actions] = useState({ Yes: [], No: [] });
  const [q6Custom, setQ6Custom] = useState({ Yes: "", No: "" });
  const [q6ShowOpposite, setQ6ShowOpposite] = useState(null);
  
  const [q7Actions, setQ7Actions] = useState({});
  const [q7Custom, setQ7Custom] = useState({});
  const [q7ShowOpposite, setQ7ShowOpposite] = useState(null);
  
  const [q8Actions, setQ8Actions] = useState({ Valid: [], Invalid: [] });
  const [q8Custom, setQ8Custom] = useState({ Valid: "", Invalid: "" });
  const [q8ShowOpposite, setQ8ShowOpposite] = useState(null);
  
  const [q9Actions, setQ9Actions] = useState({ Yes: [], No: [] });
  const [q9Custom, setQ9Custom] = useState({ Yes: "", No: "" });
  const [q9ShowOpposite, setQ9ShowOpposite] = useState(null);
  
  const [submitted, setSubmitted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [lastQuestionBeforeSubmit, setLastQuestionBeforeSubmit] = useState(0);
  
  const [showCustomAlert, setShowCustomAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const inputRef = useRef(null);

  // State to track expanded/collapsed nodes
  const [expandedNodes, setExpandedNodes] = useState({});

  const handleRetake = useCallback(() => {
    setUserName("");
    setNameSubmitted(false);
    setAnswers({});
    setQ2Actions({ Yes: [], No: [] });
    setQ2Custom({ Yes: "", No: "" });
    setQ2ShowOpposite(null);
    setQ4Selection([]);
    setDataSendMethod("");
    setQ4Custom("");
    setQ4ExtraFunctions([]);
    setBarcodeType("");
    setBarcodeOtherText("");
    setValidAction("");
    setInvalidAction("");
    setTransitInRoute("");
    setTransitBarcodeType("");
    setHasTransitAPI("");
    setTransitAPI("");
    setSkipBoardFunction("");
    setExtraFunctionsSelected([]);
    setExtraFunctionOtherText("");
    setQ5Actions({ Yes: [], No: [] });
    setQ5Custom({ Yes: "", No: "" });
    setQ5ShowOpposite(null);
    setQ6Actions({ Yes: [], No: [] });
    setQ6Custom({ Yes: "", No: "" });
    setQ6ShowOpposite(null);
    setQ7Actions({});
    setQ7Custom({});
    setQ7ShowOpposite(null);
    setQ8Actions({ Valid: [], Invalid: [] });
    setQ8Custom({ Valid: "", Invalid: "" });
    setQ8ShowOpposite(null);
    setQ9Actions({ Yes: [], No: [] });
    setQ9Custom({ Yes: "", No: "" });
    setQ9ShowOpposite(null);
    setSubmitted(false);
    setCurrentQuestion(0);
    setLastQuestionBeforeSubmit(0);
    setExpandedNodes({});
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const showAlert = useCallback((message, elementToFocus = null) => {
    setAlertMessage(message);
    setShowCustomAlert(true);
    if (elementToFocus) {
      if (typeof elementToFocus === 'string') {
        inputRef.current = document.getElementById(elementToFocus);
      } else if (elementToFocus instanceof HTMLElement) {
        inputRef.current = elementToFocus;
      }
    } else {
      inputRef.current = null;
    }
  }, []);

  const closeAlert = useCallback(() => {
    setShowCustomAlert(false);
    setAlertMessage("");
    
    setTimeout(() => {
      if (inputRef.current) {
        try {
          inputRef.current.focus();
          if (inputRef.current.tagName === 'TEXTAREA' || inputRef.current.tagName === 'INPUT') {
            const len = inputRef.current.value.length;
            inputRef.current.setSelectionRange(len, len);
          }
        } catch (e) {
          console.error('Failed to restore focus:', e);
        }
      }
      inputRef.current = null;
    }, 100);
  }, []);

  const questions = [
    {
      id: 2,
      text: "1. Before inspection, Do you have</br> auto line change over?",
      options: ["Yes", "No"],
      actions: {
        Yes: [
          "AOI machine change program\naccording to customer server information",
          "Hiii",
        ],
        No: ["Waiting board\nto arrive at AOI", "Another optional action"],
      },
    },
    {
      id: 3,
      text: "Pre-inspection Validation </br></br>2. Before inspection start, do you<br/> have barcode validation?",
      options: ["Yes", "No"],
    },
    {
      id: 4,
      text: "2.1 What is the methods of AOI getting barcode validation",
      options: [
        "Get barcode via AOI camera (DTK)",
        "Get barcode via external file",
        "Get barcode via external barcode scanner",
      ],
    },
    {
      id: 5,
      text: "Post-inspection </br></br> 3. Has post-inspection barcode<br/>validation been performed? (machine)",
      options: ["Yes", "No"],
      actions: {
        Yes: ["AOI get program information from server\nand change AOI program"],
        No: [],
      },
    },
    {
      id: 6,
      text: "Post-inspection VVTS</br></br> 4. Has post-inspection barcode<br/>validation been performed?",
      options: ["Yes", "No"],
      optionalActions: [
        "Log barcode status to MES",
        "Re-validate barcode with secondary check",
        "Capture AOI snapshot",
        "Notify operator via UI",
      ],
    },
  ];

  const getNextQuestionIndex = (currentIndex) => {
    const currentQ = questions[currentIndex];
    if (currentQ.id === 3 && answers[3] === "No") {
      return 3;
    }
    return currentIndex + 1;
  };

  const getPreviousQuestionIndex = (currentIndex) => {
    const currentQ = questions[currentIndex];
    if (currentQ.id === 5 && answers[3] === "No") {
      return 1;
    }
    return currentIndex - 1;
  };

  const handleAnswer = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));

    if (questionId === 2) {
      setQ2ShowOpposite(null);
      setQ2Actions({ Yes: [], No: [] });
      setQ2Custom({ Yes: "", No: "" });
    }
    if (questionId === 3) {
      setQ4Selection([]);
      setQ4Custom("");
      setBarcodeType("");
      setBarcodeOtherText("");
      setValidAction("");
      setInvalidAction("");
      setTransitInRoute("");
      setTransitBarcodeType("");
      setHasTransitAPI("");
      setTransitAPI("");
      setSkipBoardFunction("");
      setExtraFunctionsSelected([]);
      setExtraFunctionOtherText("");
    }
    if (questionId === 5) {
      setQ5ShowOpposite(null);
      setQ5Actions({ Yes: [], No: [] });
      setQ5Custom({ Yes: "", No: "" });
    }
    if (questionId === 6) {
      setQ6ShowOpposite(null);
      setQ6Actions({ Yes: [], No: [] });
      setQ6Custom({ Yes: "", No: "" });
    }
  };

  const toggleQ2Action = (branch, action) => {
    setQ2Actions((prev) => {
      const already = prev[branch].includes(action);
      return {
        ...prev,
        [branch]: already
          ? prev[branch].filter((a) => a !== action)
          : [...prev[branch], action],
      };
    });
  };

  const toggleQ5Action = (branch, action) => {
    setQ5Actions((prev) => {
      const already = prev[branch].includes(action);
      return {
        ...prev,
        [branch]: already
          ? prev[branch].filter((a) => a !== action)
          : [...prev[branch], action],
      };
    });
  };

  const toggleQ6Action = (branch, action) => {
    setQ6Actions((prev) => {
      const already = prev[branch].includes(action);
      return {
        ...prev,
        [branch]: already
          ? prev[branch].filter((a) => a !== action)
          : [...prev[branch], action],
      };
    });
  };

  const nextPage = useCallback(() => {
    const currentQ = questions[currentQuestion];
    const q2Input = document.getElementById('q2-api-details');

    if (currentQ.id === 2) {
      if (!answers[2]) {
        showAlert("Please choose Yes or No for Question 1.");
        return;
      }
      if (answers[2] === "Yes") {
        const apiText = q2Custom.Yes || "";
        if (apiText.trim() === "") {
          showAlert("Please fill in the API details before proceeding to the next question.", q2Input);
          return;
        }
      }
    }

    if (currentQ.id === 3) {
      const q3Input = document.getElementById('q3-api-details');
      if (!answers[3]) {
        showAlert("Please choose Yes or No for Question 2.");
        return;
      }
      if (answers[3] === "Yes") {
        const apiText = answers.q3_apiDetails || "";
        if (apiText.trim() === "") {
          showAlert("Please fill in the API details before proceeding to the next question.", q3Input);
          return;
        }
      }
    }

    if (currentQ.id === 4) {
      if (!q4Selection || q4Selection.length === 0) {
        showAlert("Please select at least one barcode method (Question 2.1).");
        return;
      }
      
      if (!barcodeType) {
        showAlert("Please select which barcode to use for validation (Question 2.2).");
        return;
      }
      if (barcodeType === "Others" && !barcodeOtherText.trim()) {
        const barcodeOtherInput = document.getElementById('barcode-other-text');
        showAlert("Please specify the barcode type in the textbox (Question 2.2).", barcodeOtherInput);
        return;
      }
      
      if (!validAction || !validAction.trim()) {
        const validActionInput = document.getElementById('valid-action-input');
        showAlert("Please fill in the Valid action for MES response (Question 2.2.1a).", validActionInput);
        return;
      }
      if (!invalidAction || !invalidAction.trim()) {
        const invalidActionInput = document.getElementById('invalid-action-input');
        showAlert("Please fill in the Invalid action for MES response (Question 2.2.1b).", invalidActionInput);
        return;
      }
      
      if (!transitInRoute) {
        showAlert("Please answer Question 2.3: Do you check in / check out?");
        return;
      }
      
      if (transitInRoute === "Yes") {
        if (!transitBarcodeType) {
          showAlert("Please select which barcode to use for transit (Question 2.3).");
          return;
        }
        
        if (!hasTransitAPI) {
          showAlert("Please answer Question 2.3.1: Is there any API for in-route transit function?");
          return;
        }
        
        if (hasTransitAPI === "Yes" && (!transitAPI || !transitAPI.trim())) {
          const transitApiInput = document.getElementById('transit-api-input');
          showAlert("Please fill in the API details for transit function (Question 2.3.1).", transitApiInput);
          return;
        }
      }
      
      if (!skipBoardFunction) {
        showAlert("Please answer Question 2.4: Do you have skip board function through MES return?");
        return;
      }
    }

    if (currentQ.id === 5) {
      const q5Data = answers[5] || {};
      
      if (!q5Data.mainAnswer) {
        showAlert("Please choose Yes or No for Question 3.");
        return;
      }
      
      if (q5Data.mainAnswer === "Yes") {
        if (!q5Data.uploadFormat || q5Data.uploadFormat.trim() === "") {
          const uploadFormatInput = document.getElementById('q5-upload-format');
          showAlert("Please fill in the API Details / Upload Format before proceeding.", uploadFormatInput);
          return;
        }
        if (!q5Data.validAction || q5Data.validAction.trim() === "") {
          const validActionInput = document.getElementById('q5-valid-action');
          showAlert("Please fill in the MES response return - Valid action before proceeding.", validActionInput);
          return;
        }
        if (!q5Data.invalidAction || q5Data.invalidAction.trim() === "") {
          const invalidActionInput = document.getElementById('q5-invalid-action');
          showAlert("Please fill in the MES response return - Invalid action before proceeding.", invalidActionInput);
          return;
        }
      }
      
      if (!q5Data.postInspectionUpload) {
        showAlert("Please answer Question 3.2: Will the post-inspection data be uploaded?");
        return;
      }
      
      if (q5Data.postInspectionUpload === "Yes") {
        if (!q5Data.inspectionResults || q5Data.inspectionResults.length === 0) {
          showAlert("Please select at least one inspection result type (Question 3.2.1).");
          return;
        }
        if (!q5Data.mesReturnTextTrue || q5Data.mesReturnTextTrue.trim() === "") {
          const mesReturnTrueInput = document.getElementById('q5-mes-return-true');
          showAlert("Please fill in MES Return - True action (Question 3.2.2a).", mesReturnTrueInput);
          return;
        }
        if (!q5Data.mesReturnTextFalse || q5Data.mesReturnTextFalse.trim() === "") {
          const mesReturnFalseInput = document.getElementById('q5-mes-return-false');
          showAlert("Please fill in MES Return - False action (Question 3.2.2b).", mesReturnFalseInput);
          return;
        }
        
        if (!q5Data.uploadImages) {
          showAlert("Please answer Question 3.2.3: Do you upload images?");
          return;
        }
        
        if (q5Data.uploadImages === "Yes") {
          if (!q5Data.imageMethod) {
            showAlert("Please select an image upload method (Question 3.2.3).");
            return;
          }
          if (!q5Data.methodDetails || q5Data.methodDetails.trim() === "") {
            const methodDetailsInput = document.getElementById('q5-method-details');
            showAlert("Please enter details for the selected image upload method.", methodDetailsInput);
            return;
          }
          if (!q5Data.uploadedImageTypes || q5Data.uploadedImageTypes.length === 0) {
            showAlert("Please select at least one uploaded image type.");
            return;
          }
        }
      }
      
      if (!q5Data.transitOut) {
        showAlert("Please answer Question 3.3: Do you have transit out function?");
        return;
      }
      
      if (q5Data.transitOut === "Yes") {
        if (!q5Data.transitBarcode) {
          showAlert("Please select which barcode to use for transit (Question 3.3).");
          return;
        }
        if (!q5Data.transitValidAction || q5Data.transitValidAction.trim() === "") {
          const transitValidInput = document.getElementById('q5-transit-valid');
          showAlert("Please fill in MES response return - Valid action for transit (Question 3.3).", transitValidInput);
          return;
        }
        if (!q5Data.transitInvalidAction || q5Data.transitInvalidAction.trim() === "") {
          const transitInvalidInput = document.getElementById('q5-transit-invalid');
          showAlert("Please fill in MES response return - Invalid action for transit (Question 3.3).", transitInvalidInput);
          return;
        }
      }
    }

    if (currentQ.id === 6) {
      const q6Data = answers[6] || {};
      
      if (!q6Data.mainAnswer) {
        showAlert("Please choose Yes or No for Question 4.");
        return;
      }
      
      if (q6Data.mainAnswer === "Yes") {
        if (!q6Data.uploadFormat || q6Data.uploadFormat.trim() === "") {
          const uploadFormatInput = document.getElementById('q6-upload-format');
          showAlert("Please fill in the API Details / Upload Format before proceeding.", uploadFormatInput);
          return;
        }
        if (!q6Data.validAction || q6Data.validAction.trim() === "") {
          const validActionInput = document.getElementById('q6-valid-action');
          showAlert("Please fill in the MES response return - Valid action before proceeding.", validActionInput);
          return;
        }
        if (!q6Data.invalidAction || q6Data.invalidAction.trim() === "") {
          const invalidActionInput = document.getElementById('q6-invalid-action');
          showAlert("Please fill in the MES response return - Invalid action before proceeding.", invalidActionInput);
          return;
        }
      }
      
      if (!q6Data.postInspectionUpload) {
        showAlert("Please answer Question 4.2: Will the post-inspection data be uploaded?");
        return;
      }
      
      if (q6Data.postInspectionUpload === "Yes") {
        if (!q6Data.inspectionResults || q6Data.inspectionResults.length === 0) {
          showAlert("Please select at least one inspection result type (Question 4.2.1).");
          return;
        }
        if (!q6Data.mesReturnTextTrue || q6Data.mesReturnTextTrue.trim() === "") {
          const mesReturnTrueInput = document.getElementById('q6-mes-return-true');
          showAlert("Please fill in MES Return - True action (Question 4.2.2a).", mesReturnTrueInput);
          return;
        }
        if (!q6Data.mesReturnTextFalse || q6Data.mesReturnTextFalse.trim() === "") {
          const mesReturnFalseInput = document.getElementById('q6-mes-return-false');
          showAlert("Please fill in MES Return - False action (Question 4.2.2b).", mesReturnFalseInput);
          return;
        }
        
        if (!q6Data.uploadImages) {
          showAlert("Please answer Question 4.2.3: Do you upload images?");
          return;
        }
        
        if (q6Data.uploadImages === "Yes") {
          if (!q6Data.imageMethod) {
            showAlert("Please select an image upload method (Question 4.2.3).");
            return;
          }
          if (!q6Data.methodDetails || q6Data.methodDetails.trim() === "") {
            const methodDetailsInput = document.getElementById('q6-method-details');
            showAlert("Please enter details for the selected image upload method.", methodDetailsInput);
            return;
          }
          if (!q6Data.uploadedImageTypes || q6Data.uploadedImageTypes.length === 0) {
            showAlert("Please select at least one uploaded image type.");
            return;
          }
        }
      }
      
      if (!q6Data.transitOut) {
        showAlert("Please answer Question 4.3: Do you have transit out function?");
        return;
      }
      
      if (q6Data.transitOut === "Yes") {
        if (!q6Data.transitBarcode) {
          showAlert("Please select which barcode to use for transit (Question 4.3).");
          return;
        }
        if (!q6Data.transitValidAction || q6Data.transitValidAction.trim() === "") {
          const transitValidInput = document.getElementById('q6-transit-valid');
          showAlert("Please fill in MES response return - Valid action for transit (Question 4.3).", transitValidInput);
          return;
        }
        if (!q6Data.transitInvalidAction || q6Data.transitInvalidAction.trim() === "") {
          const transitInvalidInput = document.getElementById('q6-transit-invalid');
          showAlert("Please fill in MES response return - Invalid action for transit (Question 4.3).", transitInvalidInput);
          return;
        }
      }
      
      setLastQuestionBeforeSubmit(currentQuestion);
      setSubmitted(true);
      return;
    }

    const nextIndex = getNextQuestionIndex(currentQuestion);
    setCurrentQuestion(nextIndex);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [
    currentQuestion,
    answers,
    q2Custom,
    q4Selection,
    barcodeType,
    barcodeOtherText,
    validAction,
    invalidAction,
    transitInRoute,
    transitBarcodeType,
    hasTransitAPI,
    transitAPI,
    skipBoardFunction,
    showAlert,
  ]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter" && !showCustomAlert) {
        if (nameSubmitted && !submitted) {
          e.preventDefault();
          nextPage();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextPage, nameSubmitted, submitted, showCustomAlert]);

  // Modified generateFlowchart with centered text and dropdown support
  const generateFlowchart = useCallback(() => {
    let flow = "flowchart TD\n";
    flow += "linkStyle default interpolate linear\n";

    const safeLabel = (text, maxLineLength = 30, useHtmlBreaks = true) => {
      if (!text) return "";
      let cleaned = text.replace(/<br\s*\/?>/gi, " ").replace(/"/g, "'").trim();
      
      const words = cleaned.split(/\s+/);
      let lines = [];
      let currentLine = "";
      
      for (const word of words) {
        const testLine = currentLine ? currentLine + " " + word : word;
        
        if (testLine.length > maxLineLength) {
          if (currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            if (word.length > maxLineLength) {
              const chunks = word.match(new RegExp(`.{1,${maxLineLength}}`, 'g')) || [word];
              lines.push(...chunks.slice(0, -1));
              currentLine = chunks[chunks.length - 1];
            } else {
              currentLine = word;
            }
          }
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) lines.push(currentLine);
      
      if (useHtmlBreaks) {
        return lines.join("<br/>");
      } else {
        return lines.join("\n");
      }
    };

    const createNodeLabel = (nodeId, text, prefix = "") => {
      const isExpanded = expandedNodes[nodeId];
      
      const rawLines = text.split(/[\n\r]+/).filter(line => line.trim() !== '');
      const hasDropdown = rawLines.length > 3 || text.length > 120;
      
      if (!hasDropdown) {
        const formattedText = safeLabel(text, 35);
        return prefix ? `${prefix}<br/>${formattedText}` : formattedText;
      }
      
      let displayText;
      if (isExpanded) {
        displayText = safeLabel(text, 20); 
      } else {
        if (text.length > 80) {
          const words = text.split(/\s+/);
          let truncated = "";
          let charCount = 0;
          for (let i = 0; i < words.length; i++) {
            if (charCount + words[i].length > 80) break;
            truncated += (i > 0 ? " " : "") + words[i];
            charCount += words[i].length + 1;
          }
          displayText = truncated + "...";
        } else {
          displayText = getTruncatedText(text, 2);
        }
      }
      
      const buttonText = isExpanded ? "▲ Less" : "▼ More";
      const formattedDisplay = safeLabel(displayText, 35);
      
      return `${prefix ? prefix + '<br/>' : ''}${formattedDisplay}<br/><span class='toggle-btn' data-node='${nodeId}'>${buttonText}</span>`;
    };

    flow += `Start([Start Process])\n`;
    flow += `Start --> Q2{"${safeLabel("1. Before inspection, Do you have auto line change over?", 40)}"}\n`;
    
    const selectedQ2Branch = answers[2];
    if (selectedQ2Branch) {
      if (selectedQ2Branch === "Yes") {
        const actionNode = `Q2_Action_Yes`;
        flow += `Q2 -- Yes --> ${actionNode}["${safeLabel("AOI machine change program according to customer server information", 40)}"]\n`;
        flow += `${actionNode} --> A3["${safeLabel("Board arriving AOI upstream", 40)}"]\n`;
      } else {
        const actionNode = `Q2_Action_No`;
        flow += `Q2 -- No --> ${actionNode}["${safeLabel("Waiting board to arrive at AOI", 40)}"]\n`;
        flow += `${actionNode} --> A3["${safeLabel("Board arriving AOI upstream", 40)}"]\n`;
      }
    } else {
      flow += `Q2 --> A3["${safeLabel("Board arriving AOI upstream", 40)}"]\n`;
    }

    flow += `A3 --> Q3{"${safeLabel("2. Before inspection start, do you have barcode validation?", 40)}"}\n`;
    const selectedQ3Branch = answers[3];

    if (selectedQ3Branch) {
      if (selectedQ3Branch === "Yes") {
        flow += `Q3 -- Yes --> Q4{"${safeLabel("2.1 What is the methods of AOI getting barcode validation", 40)}"}\n`;

        if (q4Selection && q4Selection.length > 0) {
          const methodsLabel = q4Selection.map(method => safeLabel(method, 40)).join("<br/>");
          flow += `Q4 --> Q4_Process["${safeLabel("AOI received barcode and trigger script for verification", 40)}<br/><br/>Methods:<br/>${methodsLabel}"]\n`;

          flow += `Q4_Process --> Q4_2_2{"2.2 Which barcode to use for validation?"}\n`;
          if (barcodeType) {
            const barcodeLabel =
              barcodeType === "Others" && barcodeOtherText
                ? `${barcodeType}: ${barcodeOtherText}`
                : barcodeType;

            const combinedNode = `Q4_2_2_Info`;
            const barcodeText = `Barcode: ${safeLabel(barcodeLabel, 35)}`;
            const sendMethodText = dataSendMethod ? `<br/>Send Method: ${safeLabel(dataSendMethod, 35)}` : "";
            flow += `Q4_2_2 -- ${safeLabel(barcodeLabel, 25)} --> ${combinedNode}["${barcodeText}${sendMethodText}"]\n`;

            let lastNode = combinedNode;

            if (validAction || invalidAction) {
              flow += `${lastNode} --> Q4_2_2_1{"2.2.1 MES Response"}\n`;
              
              if (validAction) {
                const validNodeId = "Q4_Valid";
                const validLabel = createNodeLabel(validNodeId, validAction, "Valid:");
                flow += `Q4_2_2_1 -- Valid --> ${validNodeId}["${validLabel}"]\n`;
                flow += `${validNodeId} --> Q4_Compulsory\n`;
              }
              
              if (invalidAction) {
                const invalidNodeId = "Q4_Invalid";
                const invalidLabel = createNodeLabel(invalidNodeId, invalidAction, "Invalid:");
                flow += `Q4_2_2_1 -- Invalid --> ${invalidNodeId}["${invalidLabel}"]\n`;
                flow += `${invalidNodeId} --> Q4_Compulsory\n`;
              }
            } else {
              flow += `${lastNode} --> Q4_Compulsory\n`;
            }
          } else {
            flow += `Q4_2_2 --> Q4_Compulsory\n`;
          }

          flow += `Q4_Process --> Q4_2_3{"2.3 Do you check in/check out?"}\n`;
          if (transitInRoute === "Yes") {
            const transitStart = `Q4_Transit_Start["Transit in/out enabled"]`;
            flow += `Q4_2_3 -- Yes --> ${transitStart}\n`;
            
            let lastTransitNode = transitStart;
            
            if (transitBarcodeType) {
              const transitBarcodeNode = `Q4_Transit_Barcode["Barcode: ${safeLabel(transitBarcodeType)}"]`;
              flow += `${lastTransitNode} --> ${transitBarcodeNode}\n`;
              lastTransitNode = transitBarcodeNode;
            }

            if (hasTransitAPI) {
              flow += `${lastTransitNode} --> Q4_2_3_1{"2.3.1 API for in-route transit?"}\n`;

              if (hasTransitAPI === "Yes") {
                flow += `Q4_2_3_1 -- Yes --> Q4_Transit_API_Yes["Transit API configured"]\n`;
                lastTransitNode = `Q4_Transit_API_Yes`;
              } else {
                flow += `Q4_2_3_1 -- No --> Q4_No_Transit_API["No transit API configured"]\n`;
                lastTransitNode = `Q4_No_Transit_API`;
              }
            }
            
            flow += `${lastTransitNode} --> Q4_Compulsory\n`;
          } else if (transitInRoute === "No") {
            flow += `Q4_2_3 -- No --> Q4_No_Transit["Skip check in/out"]\n`;
            flow += `Q4_No_Transit --> Q4_Compulsory\n`;
          } else {
            flow += `Q4_2_3 --> Q4_Compulsory\n`;
          }

          flow += `Q4_Process --> Q4_2_4{"2.4 Skip board function through MES?"}\n`;
          if (skipBoardFunction) {
            flow += `Q4_2_4 -- ${skipBoardFunction} --> Q4_2_4_Action["Skip function: ${skipBoardFunction}"]\n`;
            flow += `Q4_2_4_Action --> Q4_Compulsory\n`;
          } else {
            flow += `Q4_2_4 --> Q4_Compulsory\n`;
          }

          flow += `Q4_Compulsory["Allow board to enter AOI and run inspection on PCB board"]\n`;
          flow += `Q4_Compulsory --> Q5{"${safeLabel("3. Has post-inspection barcode validation been performed? (machine)")}"}\n`;
        } else {
          flow += `Q4 --> Q5{"${safeLabel("3. Has post-inspection barcode validation been performed? (machine)")}"}\n`;
        }
      } else if (selectedQ3Branch === "No") {
        flow += `Q3 -- No --> Q3_Skip["AOI get program information from server and change AOI program"]\n`;
        flow += `Q3_Skip --> Q5{"${safeLabel("3. Has post-inspection barcode validation been performed? (machine)")}"}\n`;
      }
    } else {
      flow += `Q3 --> Q5{"${safeLabel("3. Has post-inspection barcode validation been performed? (machine)")}"}\n`;
    }

    const q5Data = answers[5] || {};
    if (q5Data.mainAnswer) {
      let q5StartNode = 'Q5_Process';
      
      if (q5Data.mainAnswer === "Yes") {
        if (q5Data.uploadFormat?.trim()) {
          const uploadFormatNode = `Q5_Upload`;
          flow += `Q5 -- Yes --> ${uploadFormatNode}["Trigger MES script to run barcode validation"]\n`;

          if (q5Data.validAction || q5Data.invalidAction) {
            const mesQ5 = `Q5_MES`;
            flow += `${uploadFormatNode} --> ${mesQ5}{"MES Response Return"}\n`;

            if (q5Data.validAction) {
              const validNodeId = "Q5_MES_Valid";
              const validLabel = createNodeLabel(validNodeId, q5Data.validAction, "Valid:");
              flow += `${mesQ5} -- Valid --> ${validNodeId}["${validLabel}"]\n`;
              flow += `${validNodeId} --> ${q5StartNode}["Processing post-inspection"]\n`;
            }
            if (q5Data.invalidAction) {
              const invalidNodeId = "Q5_MES_Invalid";
              const invalidLabel = createNodeLabel(invalidNodeId, q5Data.invalidAction, "Invalid:");
              flow += `${mesQ5} -- Invalid --> ${invalidNodeId}["${invalidLabel}"]\n`;
              flow += `${invalidNodeId} --> ${q5StartNode}["Processing post-inspection"]\n`;
            }
          } else {
            flow += `${uploadFormatNode} --> ${q5StartNode}["Processing post-inspection"]\n`;
          }
        } else {
          const defaultAction = `Q5_Action`;
          flow += `Q5 -- Yes --> ${defaultAction}["Post-inspection validation enabled"]\n`;
          flow += `${defaultAction} --> ${q5StartNode}["Processing post-inspection"]\n`;
        }
      } else {
        flow += `Q5 -- No --> Q5_No_Action["Skip post-inspection validation"]\n`;
        flow += `Q5_No_Action --> ${q5StartNode}["Processing post-inspection"]\n`;
      }

      if (q5Data.postInspectionUpload) {
        flow += `${q5StartNode} --> Q5_3_2{"3.2 Post-inspection data upload? (machine)"}\n`;

        if (q5Data.postInspectionUpload === "Yes") {
          const postAction = `Q5_3_2_Action`;
          flow += `Q5_3_2 -- Yes --> ${postAction}["Trigger MES script to upload machine inspection result to server"]\n`;

          let lastPostNode = postAction;

          if (q5Data.inspectionResults?.length > 0) {
            const resultsNode = `Q5_Results`;
            flow += `${lastPostNode} --> ${resultsNode}["Results: ${safeLabel(q5Data.inspectionResults.join(", "))}"]\n`;
            lastPostNode = resultsNode;
          }

          if (q5Data.mesReturnTextTrue || q5Data.mesReturnTextFalse) {
            const mesReturnQ = `Q5_3_2_2`;
            flow += `${lastPostNode} --> ${mesReturnQ}{"3.2.2 MES Return"}\n`;

            if (q5Data.mesReturnTextTrue) {
              const trueNodeId = "Q5_MES_True";
              const trueLabel = createNodeLabel(trueNodeId, q5Data.mesReturnTextTrue, "True:");
              flow += `${mesReturnQ} -- True --> ${trueNodeId}["${trueLabel}"]\n`;
              lastPostNode = trueNodeId;
            }
            if (q5Data.mesReturnTextFalse) {
              const falseNodeId = "Q5_MES_False";
              const falseLabel = createNodeLabel(falseNodeId, q5Data.mesReturnTextFalse, "False:");
              flow += `${mesReturnQ} -- False --> ${falseNodeId}["${falseLabel}"]\n`;
              if (!q5Data.mesReturnTextTrue) lastPostNode = falseNodeId;
            }
          }

          if (q5Data.uploadImages) {
            const imagesQ = `Q5_3_2_3`;
            flow += `${lastPostNode} --> ${imagesQ}{"3.2.3 Upload images? (machine)"}\n`;

            if (q5Data.uploadImages === "Yes") {
              const methodText = q5Data.imageMethod ? `Method: ${safeLabel(q5Data.imageMethod)}` : "";
              const detailsText = q5Data.methodDetails?.trim() ? `<br/>Details: ${safeLabel(q5Data.methodDetails)}` : "";
              const typesText = q5Data.uploadedImageTypes?.length > 0 ? `<br/>Types: ${safeLabel(q5Data.uploadedImageTypes.join(", "))}` : "";

              if (methodText || detailsText || typesText) {
                const imageInfoNode = `Q5_Image_Info`;
                flow += `${imagesQ} -- Yes --> ${imageInfoNode}["${methodText}${detailsText}${typesText}"]\n`;
                lastPostNode = imageInfoNode;
              } else {
                lastPostNode = imagesQ;
              }
            } else {
              const noImageAction = `Q5_No_Image`;
              flow += `${imagesQ} -- No --> ${noImageAction}["Skip image upload"]\n`;
              lastPostNode = noImageAction;
            }
          }

          flow += `${lastPostNode} --> Q5_Join\n`;
        } else {
          const noPostAction = `Q5_No_Post`;
          flow += `Q5_3_2 -- No --> ${noPostAction}["Skip data upload"]\n`;
          flow += `${noPostAction} --> Q5_Join\n`;
        }
      } else {
        flow += `${q5StartNode} --> Q5_Join\n`;
      }

      if (q5Data.transitOut) {
        const transitOutQ = `Q5_3_3`;
        flow += `${q5StartNode} --> ${transitOutQ}{"3.3 Transit out function? (machine)"}\n`;

        if (q5Data.transitOut === "Yes") {
          let lastTransitNode = transitOutQ;

          if (q5Data.transitBarcode || q5Data.transitSendMethod) {
            const combinedInfoNode = `Q5_Transit_Info`;
            const barcodeText = q5Data.transitBarcode ? `Barcode: ${safeLabel(q5Data.transitBarcode)}` : "";
            const sendMethodText = q5Data.transitSendMethod ? `<br/>Send Method: ${safeLabel(q5Data.transitSendMethod)}` : "";
            flow += `${lastTransitNode} -- Yes --> ${combinedInfoNode}["${barcodeText}${sendMethodText}"]\n`;
            lastTransitNode = combinedInfoNode;
          } else {
            flow += `${lastTransitNode} -- Yes --> Q5_Transit_MES\n`;
            lastTransitNode = `Q5_Transit_Start`;
          }

          if (q5Data.transitValidAction || q5Data.transitInvalidAction) {
            const mesTransitQ = `Q5_Transit_MES`;
            flow += `${lastTransitNode} --> ${mesTransitQ}{"MES Response"}\n`;

            if (q5Data.transitValidAction) {
              const validNodeId = "Q5_Transit_Valid";
              const validLabel = createNodeLabel(validNodeId, q5Data.transitValidAction, "Valid:");
              flow += `${mesTransitQ} -- Valid --> ${validNodeId}["${validLabel}"]\n`;
              lastTransitNode = validNodeId;
            }
            if (q5Data.transitInvalidAction) {
              const invalidNodeId = "Q5_Transit_Invalid";
              const invalidLabel = createNodeLabel(invalidNodeId, q5Data.transitInvalidAction, "Invalid:");
              flow += `${mesTransitQ} -- Invalid --> ${invalidNodeId}["${invalidLabel}"]\n`;
              if (!q5Data.transitValidAction) lastTransitNode = invalidNodeId;
            }
          }

          flow += `${lastTransitNode} --> Q5_Join\n`;
        } else {
          const noTransitAction = `Q5_No_Transit`;
          flow += `${transitOutQ} -- No --> ${noTransitAction}["Skip transit out"]\n`;
          flow += `${noTransitAction} --> Q5_Join\n`;
        }
      } else {
        flow += `${q5StartNode} --> Q5_Join\n`;
      }

      flow += `Q5_Join["Release board from AOI"]\n`;
      const vvtsNode = `Q5_VVTS`;
      flow += `Q5_Join --> ${vvtsNode}["Send inspection data to VVTS station for buyoff"]\n`;
      const reviewNode = `Q5_Review`;
      flow += `${vvtsNode} --> ${reviewNode}["Operator review AOI inspection result"]\n`;
      flow += `${reviewNode} --> Q6{"${safeLabel("4. Has post-inspection barcode validation been performed?")}"}\n`;

    } else {
      flow += `Q5 --> Q6{"${safeLabel("4. Has post-inspection barcode validation been performed?")}"}\n`;
    }

    const q6Data = answers[6] || {};
    if (q6Data.mainAnswer) {
      let q6StartNode = 'Q6_Process';
      
      if (q6Data.mainAnswer === "Yes") {
        if (q6Data.uploadFormat?.trim()) {
          const uploadFormatNode = `Q6_Upload`;
          flow += `Q6 -- Yes --> ${uploadFormatNode}["VVTS API configured"]\n`;

          if (q6Data.validAction || q6Data.invalidAction) {
            const mesQ6 = `Q6_MES`;
            flow += `${uploadFormatNode} --> ${mesQ6}{"MES Response Return"}\n`;

            if (q6Data.validAction) {
              const validNodeId = "Q6_MES_Valid";
              const validLabel = createNodeLabel(validNodeId, q6Data.validAction, "Valid:");
              flow += `${mesQ6} -- Valid --> ${validNodeId}["${validLabel}"]\n`;
              flow += `${validNodeId} --> ${q6StartNode}["Processing barcode validation"]\n`;
            }
            if (q6Data.invalidAction) {
              const invalidNodeId = "Q6_MES_Invalid";
              const invalidLabel = createNodeLabel(invalidNodeId, q6Data.invalidAction, "Invalid:");
              flow += `${mesQ6} -- Invalid --> ${invalidNodeId}["${invalidLabel}"]\n`;
              flow += `${invalidNodeId} --> ${q6StartNode}["Processing barcode validation"]\n`;
            }
          } else {
            flow += `${uploadFormatNode} --> ${q6StartNode}["Processing barcode validation"]\n`;
          }
        } else {
          const defaultAction = `Q6_Action`;
          flow += `Q6 -- Yes --> ${defaultAction}["Barcode validation enabled"]\n`;
          flow += `${defaultAction} --> ${q6StartNode}["Processing barcode validation"]\n`;
        }
      } else {
        flow += `Q6 -- No --> Q6_No_Action["Skip barcode validation"]\n`;
        flow += `Q6_No_Action --> ${q6StartNode}["Processing barcode validation"]\n`;
      }

      if (q6Data.postInspectionUpload) {
        flow += `${q6StartNode} --> Q6_4_2{"4.2 Post-inspection data upload?"}\n`;

        if (q6Data.postInspectionUpload === "Yes") {
          const postAction = `Q6_4_2_Action`;
          flow += `Q6_4_2 -- Yes --> ${postAction}["Trigger MES script to upload inspection result to server"]\n`;

          let lastPostNode = postAction;

          if (q6Data.inspectionResults?.length > 0) {
            const resultsNode = `Q6_Results`;
            flow += `${lastPostNode} --> ${resultsNode}["Results: ${safeLabel(q6Data.inspectionResults.join(", "))}"]\n`;
            lastPostNode = resultsNode;
          }

          if (q6Data.mesReturnTextTrue || q6Data.mesReturnTextFalse) {
            const mesReturnQ = `Q6_4_2_2`;
            flow += `${lastPostNode} --> ${mesReturnQ}{"4.2.2 MES Return"}\n`;

            if (q6Data.mesReturnTextTrue) {
              const trueNodeId = "Q6_MES_True";
              const trueLabel = createNodeLabel(trueNodeId, q6Data.mesReturnTextTrue, "True:");
              flow += `${mesReturnQ} -- True --> ${trueNodeId}["${trueLabel}"]\n`;
              lastPostNode = trueNodeId;
            }
            if (q6Data.mesReturnTextFalse) {
              const falseNodeId = "Q6_MES_False";
              const falseLabel = createNodeLabel(falseNodeId, q6Data.mesReturnTextFalse, "False:");
              flow += `${mesReturnQ} -- False --> ${falseNodeId}["${falseLabel}"]\n`;
              if (!q6Data.mesReturnTextTrue) lastPostNode = falseNodeId;
            }
          }

          if (q6Data.uploadImages) {
            const imagesQ = `Q6_4_2_3`;
            flow += `${lastPostNode} --> ${imagesQ}{"4.2.3 Upload images?"}\n`;

            if (q6Data.uploadImages === "Yes") {
              const methodText = q6Data.imageMethod ? `Method: ${safeLabel(q6Data.imageMethod)}` : "";
              const detailsText = q6Data.methodDetails?.trim() ? `<br/>Details: ${safeLabel(q6Data.methodDetails)}` : "";
              const typesText = q6Data.uploadedImageTypes?.length > 0 ? `<br/>Types: ${safeLabel(q6Data.uploadedImageTypes.join(", "))}` : "";

              if (methodText || detailsText || typesText) {
                const imageInfoNode = `Q6_Image_Info`;
                flow += `${imagesQ} -- Yes --> ${imageInfoNode}["${methodText}${detailsText}${typesText}"]\n`;
                lastPostNode = imageInfoNode;
              } else {
                lastPostNode = imagesQ;
              }
            } else {
              const noImageAction = `Q6_No_Image`;
              flow += `${imagesQ} -- No --> ${noImageAction}["Skip image upload"]\n`;
              lastPostNode = noImageAction;
            }
          }

          flow += `${lastPostNode} --> Q6_Join\n`;
        } else {
          const noPostAction = `Q6_No_Post`;
          flow += `Q6_4_2 -- No --> ${noPostAction}["Skip data upload"]\n`;
          flow += `${noPostAction} --> Q6_Join\n`;
        }
      } else {
        flow += `${q6StartNode} --> Q6_Join\n`;
      }

      if (q6Data.transitOut) {
        const transitOutQ = `Q6_4_3`;
        flow += `${q6StartNode} --> ${transitOutQ}{"4.3 Transit out function?"}\n`;

        if (q6Data.transitOut === "Yes") {
          let lastTransitNode = transitOutQ;

          if (q6Data.transitBarcode || q6Data.dataSendMethodTransit) {
            const combinedInfoNode = `Q6_Transit_Info`;
            const barcodeText = q6Data.transitBarcode ? `Barcode: ${safeLabel(q6Data.transitBarcode)}` : "";
            const sendMethodText = q6Data.dataSendMethodTransit ? `<br/>Send Method: ${safeLabel(q6Data.dataSendMethodTransit)}` : "";
            flow += `${lastTransitNode} -- Yes --> ${combinedInfoNode}["${barcodeText}${sendMethodText}"]\n`;
            lastTransitNode = combinedInfoNode;
          } else {
            flow += `${lastTransitNode} -- Yes --> Q6_Transit_MES\n`;
            lastTransitNode = `Q6_Transit_Start`;
          }

          if (q6Data.transitValidAction || q6Data.transitInvalidAction) {
            const mesTransitQ = `Q6_Transit_MES`;
            flow += `${lastTransitNode} --> ${mesTransitQ}{"MES Response"}\n`;

            if (q6Data.transitValidAction) {
              const validNodeId = "Q6_Transit_Valid";
              const validLabel = createNodeLabel(validNodeId, q6Data.transitValidAction, "Valid:");
              flow += `${mesTransitQ} -- Valid --> ${validNodeId}["${validLabel}"]\n`;
              lastTransitNode = validNodeId;
            }
            if (q6Data.transitInvalidAction) {
              const invalidNodeId = "Q6_Transit_Invalid";
              const invalidLabel = createNodeLabel(invalidNodeId, q6Data.transitInvalidAction, "Invalid:");
              flow += `${mesTransitQ} -- Invalid --> ${invalidNodeId}["${invalidLabel}"]\n`;
              if (!q6Data.transitValidAction) lastTransitNode = invalidNodeId;
            }
          }

          flow += `${lastTransitNode} --> Q6_Join\n`;
        } else {
          const noTransitAction = `Q6_No_Transit`;
          flow += `${transitOutQ} -- No --> ${noTransitAction}["Skip transit out"]\n`;
          flow += `${noTransitAction} --> Q6_Join\n`;
        }
      } else {
        flow += `${q6StartNode} --> Q6_Join\n`;
      }

      flow += `Q6_Join["Trigger script to upload post-buyoff inspection result"]\n`;
      flow += `Q6_Join --> Q7([End Process])\n`;

    } else {
      flow += `Q6 --> Q7([End Process])\n`;
    }
    
    return flow;
  }, [
    answers,
    q2Custom,
    q4Selection,
    barcodeType,
    barcodeOtherText,
    dataSendMethod,
    validAction,
    invalidAction,
    transitInRoute,
    transitBarcodeType,
    hasTransitAPI,
    transitAPI,
    skipBoardFunction,
    expandedNodes,
  ]);

  // Function to handle node expansion/collapse
  useEffect(() => {
    window.toggleNode = (nodeId) => {
      setExpandedNodes(prev => ({
        ...prev,
        [nodeId]: !prev[nodeId]
      }));
    };

    return () => {
      delete window.toggleNode;
    };
  }, []);

  // Re-render flowchart when expandedNodes changes - no flash, preserve scroll
  useEffect(() => {
    if (submitted) {
      const code = generateFlowchart();
      const container = document.getElementById("mermaidContainer");

      if (!container) {
        console.error("Mermaid container not found!");
        return;
      }

      // Store current scroll position before any changes
      const containerScrollTop = container.scrollTop;
      const containerScrollLeft = container.scrollLeft;
      const windowScrollY = window.scrollY;
      const windowScrollX = window.scrollX;

      try {
        // Use a unique ID for each render to avoid Mermaid caching issues
        const diagramId = `mermaidDiagram_${Date.now()}`;
        
        // Hide container during rendering to prevent flash
        const originalVisibility = container.style.visibility;
        container.style.visibility = 'hidden';
        
        mermaid
          .render(diagramId, code)
          .then(({ svg }) => {
            // Parse the SVG
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = svg;
            const newSvg = tempDiv.querySelector('svg');
            
            if (newSvg) {
              const style = document.createElement('style');
              style.textContent = `
                .label {
                  text-align: center !important;
                  max-width: 300px !important;
                }
                .label foreignObject {
                  max-width: 300px !important;
                }
                .label foreignObject > div {
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  text-align: center !important;
                  width: 100%;
                  max-width: 300px !important;
                  word-wrap: break-word !important;
                  overflow-wrap: break-word !important;
                  white-space: normal !important;
                }
                .node rect {
                  max-width: 300px !important;
                }
              `;
              newSvg.appendChild(style);
              
           mermaid.render(diagramId, code).then(({ svg }) => {
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = svg;
  const newSvg = tempDiv.querySelector('svg');

  if (newSvg) {
    // Apply your styles
    const style = document.createElement('style');
    style.textContent = `
      .label { text-align: center !important; max-width: 300px !important; }
      .label foreignObject > div { 
        display: flex; flex-direction: column; align-items: center; text-align: center !important; 
        width: 100%; max-width: 300px !important; word-wrap: break-word !important;
      }
      .node rect { max-width: 300px !important; }
    `;
    newSvg.appendChild(style);

    // Add toggle handlers
    newSvg.querySelectorAll('.toggle-btn').forEach(btn => {
      btn.style.cursor = 'pointer';
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const nodeId = btn.getAttribute('data-node');
        if (nodeId && window.toggleNode) window.toggleNode(nodeId);
      });
    });

    // Now replace old SVG **atomically** (without visibility change)
    const oldSvg = container.querySelector('svg');
    if (oldSvg) container.replaceChild(newSvg, oldSvg);
    else container.appendChild(newSvg);

    // Restore scroll position after insertion
    container.scrollTop = containerScrollTop;
    container.scrollLeft = containerScrollLeft;
    window.scrollTo(windowScrollX, windowScrollY);
  }
});

              // Add click handlers to toggle buttons AFTER inserting into DOM
              const toggleButtons = newSvg.querySelectorAll('.toggle-btn');
              toggleButtons.forEach(btn => {
                btn.style.cursor = 'pointer';
                btn.addEventListener('click', (e) => {
                  e.stopPropagation();
                  const nodeId = btn.getAttribute('data-node');
                  if (nodeId && window.toggleNode) {
                    window.toggleNode(nodeId);
                  }
                });
              });
            }
            
            // Restore scroll positions
            container.scrollTop = containerScrollTop;
            container.scrollLeft = containerScrollLeft;
            window.scrollTo(windowScrollX, windowScrollY);
            
            // Show container again
            container.style.visibility = originalVisibility || 'visible';
          })
          .catch((err) => {
            console.error("Mermaid rendering error:", err);
            container.innerHTML = `<pre style="color:red;">Error rendering flowchart: ${err.message}</pre>`;
            container.style.visibility = originalVisibility || 'visible';
          });
      } catch (err) {
        console.error("Mermaid error:", err);
        container.innerHTML = `<pre style="color:red;">Invalid Mermaid syntax: ${err.message}</pre>`;
        container.style.visibility = 'visible';
      }
    }
  }, [submitted, generateFlowchart, expandedNodes]);

  const exportFlowchartWithAPIDetails = async () => {
    const q2Data = q2Custom.Yes || '';
    const q3Data = answers.q3_apiDetails || '';
    const q4TransitData = transitAPI || '';
    const q5Data = answers[5] || {};
    const q6Data = answers[6] || {};

    const apiSections = [];
    
    if (q2Data) apiSections.push({ title: 'Question 1: Auto Line Change Over - API Details', content: q2Data });
    if (q3Data) apiSections.push({ title: 'Question 2: Pre-Inspection Barcode Validation - API Details', content: q3Data });
    if (q4TransitData) apiSections.push({ title: 'Question 2.3.1: In-Route Transit Function - API Details', content: q4TransitData });
    if (q5Data.uploadFormat) apiSections.push({ title: 'Question 3: Post-Inspection Validation (machine) - API Details / Upload Format', content: q5Data.uploadFormat });
    if (q6Data.uploadFormat) apiSections.push({ title: 'Question 4: Post-Inspection VVTS - API Details / Upload Format', content: q6Data.uploadFormat });

    if (apiSections.length === 0) {
      showAlert('No API details found to export!');
      return;
    }

    try {
      const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AOI API Details - ${userName}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e22ce 100%);
      padding: 20px;
      min-height: 100vh;
    }
    .container {
      max-width: 1000px;
      margin: 0 auto;
      background: white;
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #143567 0%, #1e4d8b 100%);
      color: white;
      padding: 40px;
      text-align: center;
    }
    .header h1 {
      font-size: 32px;
      margin-bottom: 10px;
      font-weight: 700;
    }
    .header .meta {
      font-size: 14px;
      opacity: 0.9;
      margin-top: 8px;
    }
    .content {
      padding: 40px;
    }
    .api-section {
      margin-bottom: 30px;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .api-section:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(0,0,0,0.1);
    }
    .section-header {
      background: linear-gradient(135deg, #143567 0%, #1e4d8b 100%);
      color: white;
      padding: 16px 20px;
      font-weight: 600;
      font-size: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .copy-container {
      position: relative;
    }
    .section-content {
      background: #f8f9fa;
      padding: 20px;
      font-family: 'Courier New', monospace;
      font-size: 13px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-word;
      color: #2c3e50;
      max-height: 400px;
      overflow-y: auto;
      position: relative;
    }
    .copy-btn {
      background: rgba(255,255,255,0.2);
      border: 1px solid rgba(255,255,255,0.3);
      color: white;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .copy-btn:hover {
      background: rgba(255,255,255,0.3);
      transform: scale(1.05);
    }
    .copy-btn.copied {
      background: #4caf50;
      border-color: #4caf50;
    }
    .copy-icon {
      width: 16px;
      height: 16px;
    }
    .footer {
      text-align: center;
      padding: 20px;
      background: #f8f9fa;
      color: #666;
      font-size: 13px;
      border-top: 1px solid #e0e0e0;
    }
    @media print {
      body {
        background: white;
        padding: 0;
      }
      .container {
        box-shadow: none;
      }
      .copy-btn {
        display: none;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>AOI API Details & Configuration</h1>
      <div class="meta">
        <div>Created by: <strong>${userName}</strong></div>
        <div>Generated on: ${new Date().toLocaleString()}</div>
      </div>
    </div>
    
    <div class="content">
      ${apiSections.map((section, index) => `
        <div class="api-section">
          <div class="section-header">
            <span>${section.title}</span>
            <button class="copy-btn" onclick="copyToClipboard(${index}, this)">
              <svg class="copy-icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z"/>
                <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z"/>
              </svg>
              Copy
            </button>
          </div>
          <div class="copy-container">
            <pre class="section-content" id="content-${index}">${section.content.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
          </div>
        </div>
      `).join('')}
    </div>
    
    <div class="footer">
      VitroxTechnologies - AOI Questionnaire System<br>
      © ${new Date().getFullYear()} All Rights Reserved
    </div>
  </div>

  <script>
    function copyToClipboard(index, button) {
      const content = document.getElementById('content-' + index).textContent;
      
      navigator.clipboard.writeText(content).then(() => {
        const originalHTML = button.innerHTML;
        button.classList.add('copied');
        button.innerHTML = \`
          <svg class="copy-icon" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
          </svg>
          Copied!
        \`;
        
        setTimeout(() => {
          button.classList.remove('copied');
          button.innerHTML = originalHTML;
        }, 2000);
      }).catch(err => {
        alert('Failed to copy: ' + err);
      });
    }
  </script>
</body>
</html>
      `;

      const htmlBlob = new Blob([htmlContent], { type: 'text/html' });
      const htmlUrl = URL.createObjectURL(htmlBlob);
      const htmlLink = document.createElement('a');
      const safeName = userName.trim() ? userName.trim().replace(/\s+/g, '_') : 'AOI_Report';
      htmlLink.href = htmlUrl;
      htmlLink.download = `${safeName}_API_Details.html`;
      htmlLink.click();
      URL.revokeObjectURL(htmlUrl);

      const newWindow = window.open();
      newWindow.document.write(htmlContent);
      newWindow.document.close();
      
      showAlert('HTML file generated successfully!\n\nOpened in new tab & saved to Downloads\n\nClick "Copy" button on any API section to copy the text with formatting');

    } catch (error) {
      console.error('HTML generation error:', error);
      showAlert('Error generating HTML: ' + error.message);
    }
  };

  const downloadPNG = () => {
    const svg = document.getElementById("mermaidContainer")?.querySelector("svg");
    if (!svg) {
      showAlert("No flowchart found to download!");
      return;
    }

    try {
      const viewBox = svg.getAttribute("viewBox");
      let svgWidth, svgHeight;

      if (viewBox) {
        const [, , width, height] = viewBox.split(" ").map(Number);
        svgWidth = width;
        svgHeight = height;
      } else {
        svgWidth =
          parseInt(svg.getAttribute("width")) ||
          svg.getBoundingClientRect().width ||
          800;
        svgHeight =
          parseInt(svg.getAttribute("height")) ||
          svg.getBoundingClientRect().height ||
          600;
      }

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const scale = 2;
      canvas.width = svgWidth * scale;
      canvas.height = svgHeight * scale;

      ctx.scale(scale, scale);

      const img = new Image();

      img.onload = () => {
        try {
          ctx.fillStyle = "white";
          ctx.fillRect(0, 0, svgWidth, svgHeight);

          ctx.drawImage(img, 0, 0, svgWidth, svgHeight);

          canvas.toBlob((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              const safeName = userName.trim()
                ? userName.trim().replace(/\s+/g, "_")
                : "flowchart";
              const link = document.createElement("a");
              link.href = url;
              link.download = `${safeName}-flowchart.png`;
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              URL.revokeObjectURL(url);
            } else {
              showAlert("Error creating PNG file. Please try again or use SVG download.");
            }
          }, "image/png");
        } catch (error) {
          console.error("Canvas drawing error:", error);
          showAlert("Error processing image. Please try SVG download instead.");
        }
      };

      img.onerror = (error) => {
        console.error("Image loading error:", error);
        showAlert("Error loading SVG for conversion. Please try SVG download instead.");
      };

      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(svg);

      if (!source.includes('xmlns="http://www.w3.org/2000/svg"')) {
        source = source.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
      }

      const dataUrl =
        "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
      img.src = dataUrl;
    } catch (error) {
      console.error("PNG conversion error:", error);
      showAlert("Error converting to PNG. Please try SVG download instead.");
    }
  };

  const renderQuestion = (index) => {
    const q = questions[index];

    if (!q) return null;

    if (q.id === 2) {
      return (
        <Question2
          q={q}
          answers={answers}
          handleAnswer={handleAnswer}
          q2Actions={q2Actions}
          toggleQ2Action={toggleQ2Action}
          q2Custom={q2Custom}
          setQ2Custom={setQ2Custom}
          q2ShowOpposite={q2ShowOpposite}
          setQ2ShowOpposite={setQ2ShowOpposite}
          compulsoryInputId="q2-api-details"
        />
      );
    }

    if (q.id === 3) {
      return <Question3 q={q} answers={answers} handleAnswer={handleAnswer} compulsoryInputId="q3-api-details" />;
    }

    if (q.id === 4) {
      return (
        <Question4
          q4Selection={q4Selection}
          setQ4Selection={setQ4Selection}
          barcodeType={barcodeType}
          setBarcodeType={setBarcodeType}
          barcodeOtherText={barcodeOtherText}
          setBarcodeOtherText={setBarcodeOtherText}
          dataSendMethod={dataSendMethod}
          setDataSendMethod={setDataSendMethod}
          validAction={validAction}
          setValidAction={setValidAction}
          invalidAction={invalidAction}
          setInvalidAction={setInvalidAction}
          transitInRoute={transitInRoute}
          setTransitInRoute={setTransitInRoute}
          transitBarcodeType={transitBarcodeType}
          setTransitBarcodeType={setTransitBarcodeType}
          hasTransitAPI={hasTransitAPI}
          setHasTransitAPI={setHasTransitAPI}
          transitAPI={transitAPI}
          setTransitAPI={setTransitAPI}
          skipBoardFunction={skipBoardFunction}
          setSkipBoardFunction={setSkipBoardFunction}
        />
      );
    }

    if (q.id === 5) {
      return (
        <Question5
          q={q}
          answers={answers}
          handleAnswer={handleAnswer}
          q5Actions={q5Actions}
          toggleQ5Action={toggleQ5Action}
          q5Custom={q5Custom}
          setQ5Custom={setQ5Custom}
          q5ShowOpposite={q5ShowOpposite}
          setQ5ShowOpposite={setQ5ShowOpposite}
        />
      );
    }

    if (q.id === 6) {
      return (
        <Question6
          q={q}
          answers={answers}
          handleAnswer={handleAnswer}
          q6Actions={q6Actions}
          toggleQ6Action={toggleQ6Action}
          q6Custom={q6Custom}
          setQ6Custom={setQ6Custom}
          q6ShowOpposite={q6ShowOpposite}
          setQ6ShowOpposite={setQ6ShowOpposite}
        />
      );
    }

    return null;
  };

  return (
    <div
      className="page"
      style={{ fontFamily: "Arial, sans-serif", padding: 20, position: 'relative' }}
    >
      <img
        src={logo}
        alt="Logo"
        className="app-logo"
        style={{ height: 40, marginBottom: 10 }}
      />

      <div className="form-container" style={{ maxWidth: 900, margin: "0 auto" }}>
        <h1>AOI Questionnaire</h1>

        {!nameSubmitted && !submitted && (
          <div
            className="box-container"
            style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}
          >
            <h3>Please enter your name before starting:</h3>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  e.stopPropagation();
                  if (!userName.trim()) {
                    showAlert("Please enter your name before continuing.");
                    return;
                  }
                  setNameSubmitted(true);
                }
              }}
              placeholder="Enter your name"
              style={{
                padding: 8,
                width: "60%",
                borderRadius: 6,
                border: "1px solid #ccc",
              }}
            />
            <div style={{ marginTop: 12 }}>
              <button
                className="submit-button"
                onClick={() => {
                  if (!userName.trim()) {
                    showAlert("Please enter your name before continuing.");
                    return;
                  }
                  setNameSubmitted(true);
                }}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {nameSubmitted && !submitted && (
          <div>
            <p style={{ marginTop: 6 }}>
              <strong>Answered by:</strong> {userName}
            </p>

            {renderQuestion(currentQuestion)}

            <div style={{ marginTop: 12 }}>
              {currentQuestion > 0 && (
                <button
                  className="nav-button back"
                  onClick={() => {
                    const prevIndex = getPreviousQuestionIndex(currentQuestion);
                    setCurrentQuestion(prevIndex);
                    window.scrollTo({ top: 0, behavior: "auto" });
                  }}
                  disabled={showCustomAlert}
                >
                  Back
                </button>
              )}

              {currentQuestion < questions.length - 1 ? (
                <button
                  className="nav-button next"
                  onClick={nextPage}
                  disabled={showCustomAlert}
                >
                  Next
                </button>
              ) : (
                <button
                  className="submit-button"
                  onClick={nextPage}
                  disabled={showCustomAlert}
                >
                  Submit
                </button>
              )}
            </div>
          </div>
        )}

        {submitted && (
          <div className="result" style={{ padding: 16 }}>
            <p style={{ marginBottom: 8 }}>
              <strong>Answered by:</strong> {userName}
            </p>

            <h2 style={{ marginBottom: 8 }}>Your Flowchart</h2>

            <div
              id="mermaidContainer"
              style={{
                border: "1px solid #e6e6e6",
                padding: 12,
                borderRadius: 8,
                overflow: "auto",
                backgroundColor: "white",
                minHeight: 200,
              }}
            ></div>

            {window.innerWidth <= 768 && (
              <p style={{ fontSize: 12, color: "#555", marginTop: 6 }}>
                *For phone users: after downloading the image, long press to save it.
              </p>
            )}

            <div style={{ marginTop: 12 }}>
              <button
                className="nav-button back"
                onClick={() => {
                  setSubmitted(false);
                  setCurrentQuestion(lastQuestionBeforeSubmit);
                  const container = document.getElementById("mermaidContainer");
                  if (container) container.innerHTML = "";
                }}
              >
                Back
              </button>

              <button
                className="nav-button"
                onClick={handleRetake}
                style={{
                  marginLeft: 10,
                  backgroundColor: "#f44336",
                  color: "white",
                }}
              >
                Retake
              </button>

              <button
                className="result download"
                onClick={downloadPNG}
                style={{
                  marginLeft: 10,
                  backgroundColor: "#2196F3",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Download PNG
              </button>

              <button
                className="result download"
                onClick={exportFlowchartWithAPIDetails}
                style={{
                  marginLeft: 10,
                  backgroundColor: "#44dd63ff",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Export API Details (HTML)
              </button>
            </div>
          </div>
        )}
      </div>

      {showCustomAlert && (
        <CustomAlert message={alertMessage} onClose={closeAlert} />
      )}
    </div>
  );
}

export default App;