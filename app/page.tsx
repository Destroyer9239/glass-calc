"use client";

import { useState, useCallback, useEffect, useRef } from "react";

type OperatorType = "+" | "-" | "×" | "÷" | null;

interface CalcState {
  display: string;
  expression: string;
  operator: OperatorType;
  prevValue: number | null;
  waitingForOperand: boolean;
  justEvaluated: boolean;
}

const initialState: CalcState = {
  display: "0",
  expression: "",
  operator: null,
  prevValue: null,
  waitingForOperand: false,
  justEvaluated: false,
};

function formatNumber(num: number): string {
  if (!isFinite(num)) return num > 0 ? "∞" : "-∞";
  if (isNaN(num)) return "Error";
  const str = num.toPrecision(12);
  const parsed = parseFloat(str);
  const result = parsed.toString();
  if (result.length > 12) {
    return parsed.toExponential(6);
  }
  return result;
}

function getFontSize(display: string): string {
  const len = display.length;
  if (len <= 6) return "text-6xl";
  if (len <= 9) return "text-5xl";
  if (len <= 12) return "text-4xl";
  if (len <= 15) return "text-3xl";
  return "text-2xl";
}

export default function Home() {
  const [state, setState] = useState<CalcState>(initialState);
  const [popKey, setPopKey] = useState(0);
  const displayRef = useRef<HTMLDivElement>(null);

  const triggerPop = () => setPopKey((k) => k + 1);

  const addRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    const rect = btn.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add("ripple");
    btn.querySelector(".ripple")?.remove();
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 550);
  };

  const inputDigit = useCallback((digit: string) => {
    setState((prev) => {
      if (prev.waitingForOperand) {
        return { ...prev, display: digit, waitingForOperand: false, justEvaluated: false };
      }
      if (prev.justEvaluated) {
        return { ...prev, display: digit, expression: "", justEvaluated: false, operator: null, prevValue: null };
      }
      const newDisplay =
        prev.display === "0" ? digit : prev.display.length < 16 ? prev.display + digit : prev.display;
      return { ...prev, display: newDisplay };
    });
    triggerPop();
  }, []);

  const inputDecimal = useCallback(() => {
    setState((prev) => {
      if (prev.waitingForOperand) {
        return { ...prev, display: "0.", waitingForOperand: false };
      }
      if (!prev.display.includes(".")) {
        return { ...prev, display: prev.display + "." };
      }
      return prev;
    });
  }, []);

  const handleOperator = useCallback((op: OperatorType) => {
    setState((prev) => {
      const current = parseFloat(prev.display);
      if (prev.prevValue !== null && !prev.waitingForOperand && !prev.justEvaluated) {
        const result = calculate(prev.prevValue, current, prev.operator!);
        const formatted = formatNumber(result);
        return {
          display: formatted,
          expression: `${formatted} ${op}`,
          operator: op,
          prevValue: result,
          waitingForOperand: true,
          justEvaluated: false,
        };
      }
      return {
        ...prev,
        expression: `${prev.display} ${op}`,
        operator: op,
        prevValue: current,
        waitingForOperand: true,
        justEvaluated: false,
      };
    });
  }, []);

  const calculate = (a: number, b: number, op: OperatorType): number => {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "×": return a * b;
      case "÷": return b === 0 ? NaN : a / b;
      default: return b;
    }
  };

  const handleEquals = useCallback(() => {
    setState((prev) => {
      if (prev.prevValue === null || prev.operator === null) return prev;
      const current = parseFloat(prev.display);
      const result = calculate(prev.prevValue, current, prev.operator);
      const formatted = formatNumber(result);
      return {
        display: formatted,
        expression: `${prev.expression} ${prev.display} =`,
        operator: null,
        prevValue: null,
        waitingForOperand: false,
        justEvaluated: true,
      };
    });
    triggerPop();
  }, []);

  const handleClear = useCallback(() => {
    setState(initialState);
    triggerPop();
  }, []);

  const handleToggleSign = useCallback(() => {
    setState((prev) => ({
      ...prev,
      display: prev.display.startsWith("-") ? prev.display.slice(1) : prev.display === "0" ? "0" : "-" + prev.display,
    }));
  }, []);

  const handlePercent = useCallback(() => {
    setState((prev) => {
      const val = parseFloat(prev.display) / 100;
      return { ...prev, display: formatNumber(val) };
    });
  }, []);

  const handleBackspace = useCallback(() => {
    setState((prev) => {
      if (prev.justEvaluated || prev.waitingForOperand) return prev;
      const newDisplay = prev.display.length > 1 ? prev.display.slice(0, -1) : "0";
      return { ...prev, display: newDisplay };
    });
  }, []);

  // Keyboard support
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key >= "0" && e.key <= "9") inputDigit(e.key);
      else if (e.key === ".") inputDecimal();
      else if (e.key === "+") handleOperator("+");
      else if (e.key === "-") handleOperator("-");
      else if (e.key === "*") handleOperator("×");
      else if (e.key === "/") { e.preventDefault(); handleOperator("÷"); }
      else if (e.key === "Enter" || e.key === "=") handleEquals();
      else if (e.key === "Escape") handleClear();
      else if (e.key === "Backspace") handleBackspace();
      else if (e.key === "%") handlePercent();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [inputDigit, inputDecimal, handleOperator, handleEquals, handleClear, handleBackspace, handlePercent]);

  const mkBtn = (
    label: string,
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void,
    extraClass = "",
    ariaLabel?: string
  ) => (
    <button
      key={label}
      onClick={(e) => { addRipple(e); onClick(e); }}
      className={`btn-glass ${extraClass} w-full h-full flex items-center justify-center`}
      style={{ fontSize: label.length > 1 ? "1.05rem" : "1.4rem" }}
      aria-label={ariaLabel ?? label}
    >
      {label}
    </button>
  );

  const fontSizeClass = getFontSize(state.display);

  return (
    <>
      {/* Extra ambient orb */}
      <div className="orb3" />

      <div className="glass-card p-6 w-[340px] sm:w-[380px] relative z-10">
        {/* Subtle top shine */}
        <div
          style={{
            position: "absolute",
            top: 0, left: "10%", right: "10%", height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
            borderRadius: "50%",
          }}
        />

        {/* Display */}
        <div className="glass-display px-5 pt-4 pb-5 mb-5">
          {/* Expression */}
          <div
            style={{
              minHeight: "1.4rem",
              textAlign: "right",
              fontSize: "0.8rem",
              color: "rgba(200,190,255,0.5)",
              fontWeight: 400,
              letterSpacing: "0.02em",
              marginBottom: "4px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {state.expression || "\u00a0"}
          </div>
          {/* Main number */}
          <div
            ref={displayRef}
            key={popKey}
            className={`result-pop ${fontSizeClass} font-light tracking-tight`}
            style={{
              textAlign: "right",
              color: "rgba(255,255,255,0.95)",
              lineHeight: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              textShadow: "0 0 30px rgba(180,140,255,0.4)",
            }}
          >
            {state.display}
          </div>
        </div>

        {/* Button grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "10px",
          }}
        >
          {/* Row 1 */}
          <div style={{ height: "68px" }}>
            {mkBtn("AC", () => handleClear(), "btn-clear btn-special")}
          </div>
          <div style={{ height: "68px" }}>
            {mkBtn("+/-", () => handleToggleSign(), "btn-special")}
          </div>
          <div style={{ height: "68px" }}>
            {mkBtn("%", () => handlePercent(), "btn-special")}
          </div>
          <div style={{ height: "68px" }}>
            {mkBtn("÷", () => handleOperator("÷"), "btn-operator", "Divide")}
          </div>

          {/* Row 2 */}
          {["7", "8", "9"].map((d) => (
            <div key={d} style={{ height: "68px" }}>
              {mkBtn(d, () => inputDigit(d))}
            </div>
          ))}
          <div style={{ height: "68px" }}>
            {mkBtn("×", () => handleOperator("×"), "btn-operator", "Multiply")}
          </div>

          {/* Row 3 */}
          {["4", "5", "6"].map((d) => (
            <div key={d} style={{ height: "68px" }}>
              {mkBtn(d, () => inputDigit(d))}
            </div>
          ))}
          <div style={{ height: "68px" }}>
            {mkBtn("−", () => handleOperator("-"), "btn-operator", "Subtract")}
          </div>

          {/* Row 4 */}
          {["1", "2", "3"].map((d) => (
            <div key={d} style={{ height: "68px" }}>
              {mkBtn(d, () => inputDigit(d))}
            </div>
          ))}
          <div style={{ height: "68px" }}>
            {mkBtn("+", () => handleOperator("+"), "btn-operator", "Add")}
          </div>

          {/* Row 5 */}
          <div style={{ height: "68px", gridColumn: "span 2" }}>
            {mkBtn("0", () => inputDigit("0"))}
          </div>
          <div style={{ height: "68px" }}>
            {mkBtn(".", () => inputDecimal(), "", "Decimal")}
          </div>
          <div style={{ height: "68px" }}>
            {mkBtn("=", () => handleEquals(), "btn-equals", "Equals")}
          </div>
        </div>

        {/* Backspace hint */}
        <div
          style={{
            textAlign: "center",
            marginTop: "14px",
            fontSize: "0.68rem",
            color: "rgba(255,255,255,0.2)",
            letterSpacing: "0.05em",
          }}
        >
          ← backspace &nbsp;|&nbsp; esc to clear &nbsp;|&nbsp; keyboard ready
        </div>
      </div>
    </>
  );
}
