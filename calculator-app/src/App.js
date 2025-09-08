import React, { useState } from "react";
import { evaluate } from "mathjs";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [scientificMode, setScientificMode] = useState(false);
  const [history, setHistory] = useState([]);

  const normalButtons = [
    ["C", "/", "*", "-"],
    ["7","8","9","+"],
    ["4","5","6","="],
    ["1","2","3","0","."]
  ];

  const scientificButtons = [
    ["sin","cos","tan","asin","acos","atan"],
    ["log","ln","√","x²","x³","³√"],
    ["^","!","π","e","%","mod"],
    ["(",")"]
  ];

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        let expr = input.replace(/π/g, "pi").replace(/√/g, "sqrt");
        expr = expr.replace(/x²/g, "**2").replace(/x³/g, "**3").replace(/³√/g, "cbrt");
        const result = evaluate(expr).toString();
        setInput(result);
        setHistory([{ expr: input, result }, ...history]);
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };

  const renderButtons = (btnArray, isScientific=false) =>
    btnArray.map((row, rIdx) =>
      row.map((btn) => (
        <button
          key={`${rIdx}-${btn}`}
          className={
            btn === "=" ? "equals" :
            btn === "C" ? "clear" :
            (btn === "0" && !isScientific) ? "zero" :
            isScientific ? "scientific-btn" : "normal-btn"
          }
          onClick={() => handleClick(btn)}
        >
          {btn}
        </button>
      ))
    );

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="calculator-wrapper">
        <div className="calculator">
          <div className="display">{input || "0"}</div>

          <div className="buttons">{renderButtons(normalButtons)}</div>

          {scientificMode && (
            <div className="scientific-panel">
              {renderButtons(scientificButtons, true)}
            </div>
          )}

          <div className="footer-buttons">
            {scientificMode && (
              <button className="back" onClick={() => setScientificMode(false)}>⬅️ Back</button>
            )}
            <button
              className="mode-toggle"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
            {!scientificMode && (
              <button className="scientific-toggle" onClick={() => setScientificMode(true)}>🔬 Scientific</button>
            )}
          </div>
        </div>

        {/* History panel */}
        <div className="history-panel">
          <h3>History</h3>
          <div className="history-list">
            {history.map((item, idx) => (
              <div key={idx} className="history-item">
                <div className="expr">{item.expr}</div>
                <div className="result">= {item.result}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
