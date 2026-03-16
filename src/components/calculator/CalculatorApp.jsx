// src/components/calculator/CalculatorApp.jsx
// Container component — owns ALL state and logic, passes props down to Display & Keypad

import { useState, useEffect, useCallback, useRef } from 'react';
import Display from './Display';
import Keypad from './Keypad';
import './calculator.css';

// ─── helper: compute result ─────────────────────────────────────────────────
function compute(a, op, b) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? null : a / b; // null signals ÷0 error
    default:  return b;
  }
}

// ─── helper: sanitize float result ──────────────────────────────────────────
function formatResult(n) {
  if (n === null) return 'Error';
  // Remove floating-point noise (e.g. 0.1 + 0.2 = 0.30000000000000004)
  return parseFloat(n.toPrecision(12)).toString();
}

// ─── operator symbol map ─────────────────────────────────────────────────────
const OP_LABEL = { '+': '+', '-': '−', '*': '×', '/': '÷' };

// ─── CalculatorApp ───────────────────────────────────────────────────────────
function CalculatorApp() {
  // ── State machine ──────────────────────────────────────────────────────────
  const [display,    setDisplay]    = useState('0');   // string shown on screen
  const [acc,        setAcc]        = useState(null);  // accumulator (left operand)
  const [pendingOp,  setPendingOp]  = useState(null);  // '+' | '-' | '*' | '/'
  const [waiting,    setWaiting]    = useState(false); // waiting for next operand
  const [expression, setExpression] = useState('');    // expression bar text

  // ── Refs: always-current snapshot of state (avoids stale closures) ─────────
  const displayRef   = useRef(display);
  const accRef       = useRef(acc);
  const pendingOpRef = useRef(pendingOp);
  const waitingRef   = useRef(waiting);

  useEffect(() => { displayRef.current   = display;   }, [display]);
  useEffect(() => { accRef.current       = acc;       }, [acc]);
  useEffect(() => { pendingOpRef.current = pendingOp; }, [pendingOp]);
  useEffect(() => { waitingRef.current   = waiting;   }, [waiting]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleDigit = useCallback((d) => {
    const cur = displayRef.current;
    const w   = waitingRef.current;
    if (cur === 'Error') { setDisplay(d); setWaiting(false); return; }
    if (w) { setDisplay(d); setWaiting(false); return; }
    setDisplay(cur === '0' ? d : cur + d);
  }, []);

  const handleDecimal = useCallback(() => {
    const cur = displayRef.current;
    const w   = waitingRef.current;
    if (cur === 'Error' || w) { setDisplay('0.'); setWaiting(false); return; }
    if (!cur.includes('.')) setDisplay(cur + '.');
  }, []);

  const handleToggleSign = useCallback(() => {
    const cur = displayRef.current;
    if (cur === '0' || cur === 'Error') return;
    setDisplay(cur.startsWith('-') ? cur.slice(1) : '-' + cur);
  }, []);

  const handleBackspace = useCallback(() => {
    const cur = displayRef.current;
    const w   = waitingRef.current;
    if (cur === 'Error' || w) return;
    if (cur.length <= 1 || (cur.length === 2 && cur.startsWith('-'))) {
      setDisplay('0');
    } else {
      setDisplay(cur.slice(0, -1));
    }
  }, []);

  const handleClearEntry = useCallback(() => {
    setDisplay('0');
    setWaiting(false);
  }, []);

  const handleClearAll = useCallback(() => {
    setDisplay('0');
    setAcc(null);
    setPendingOp(null);
    setWaiting(false);
    setExpression('');
  }, []);

  const handleOperator = useCallback((op) => {
    const cur   = displayRef.current;
    if (cur === 'Error') return;

    const currentVal = parseFloat(cur);
    const prevAcc    = accRef.current;
    const prevOp     = pendingOpRef.current;
    const w          = waitingRef.current;

    // If accumulator exists and user hasn't just pressed an operator, compute
    if (prevAcc !== null && prevOp !== null && !w) {
      const result = compute(prevAcc, prevOp, currentVal);
      if (result === null) {
        setDisplay('Error');
        setExpression('');
        setAcc(null);
        setPendingOp(null);
        setWaiting(true);
        return;
      }
      const formatted = formatResult(result);
      setDisplay(formatted);
      setExpression(formatted + ' ' + OP_LABEL[op]);
      setAcc(result);
    } else {
      // No pending computation — store current as accumulator
      setExpression(cur + ' ' + OP_LABEL[op]);
      setAcc(currentVal);
    }

    setPendingOp(op);
    setWaiting(true);
  }, []);

  const handleEquals = useCallback(() => {
    const cur    = displayRef.current;
    const prevAcc = accRef.current;
    const op      = pendingOpRef.current;

    if (cur === 'Error' || prevAcc === null || op === null) return;

    const currentVal = parseFloat(cur);
    const result     = compute(prevAcc, op, currentVal);
    const exprStr    = (prevAcc < 0 ? `(${prevAcc})` : prevAcc) +
                       ' ' + OP_LABEL[op] +
                       ' ' + currentVal + ' =';

    if (result === null) {
      setDisplay('Error');
      setExpression(exprStr);
      setAcc(null);
      setPendingOp(null);
      setWaiting(true);
      return;
    }

    const formatted = formatResult(result);
    setDisplay(formatted);
    setExpression(exprStr);
    setAcc(null);
    setPendingOp(null);
    setWaiting(true);
  }, []);

  // ── useEffect 1: keyboard support (with cleanup) ───────────────────────────
  useEffect(() => {
    const handleKeyDown = (e) => {
      const handled = [
        '0','1','2','3','4','5','6','7','8','9',
        '.', '+', '-', '*', '/', 'Enter', 'Backspace', 'Escape', 'Delete',
      ];
      if (handled.includes(e.key)) e.preventDefault();

      if (e.key >= '0' && e.key <= '9') { handleDigit(e.key);   return; }
      if (e.key === '.')        { handleDecimal();               return; }
      if (e.key === '+')        { handleOperator('+');           return; }
      if (e.key === '-')        { handleOperator('-');           return; }
      if (e.key === '*')        { handleOperator('*');           return; }
      if (e.key === '/')        { handleOperator('/');           return; }
      if (e.key === 'Enter')    { handleEquals();                return; }
      if (e.key === 'Backspace'){ handleBackspace();             return; }
      if (e.key === 'Escape')   { handleClearAll();              return; }
      if (e.key === 'Delete')   { handleClearEntry();            return; }
    };

    window.addEventListener('keydown', handleKeyDown);
    // CLEANUP: remove listener when component unmounts (or deps change)
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleDigit, handleDecimal, handleOperator, handleEquals,
      handleBackspace, handleClearAll, handleClearEntry]);

  // ── useEffect 2: sync document.title with display value ───────────────────
  useEffect(() => {
    document.title = display === '0' ? 'Calculator' : `${display} — Calculator`;
    // CLEANUP: reset title when component unmounts
    return () => {
      document.title = 'Calculator';
    };
  }, [display]);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="calc-wrapper">
      <div className="calculator" role="application" aria-label="Calculator">

        {/* Title bar */}
        <div className="calc-titlebar">
          <span className="calc-titlebar-label">Calculator</span>
          <div className="calc-titlebar-dots" aria-hidden="true">
            <span className="dot-red" />
            <span className="dot-yellow" />
            <span className="dot-green" />
          </div>
        </div>

        {/* Display — presentational component, receives value & expression as props */}
        <Display value={display} expression={expression} />

        {/* Keypad — presentational component, receives all callback handlers as props */}
        <Keypad
          onDigit={handleDigit}
          onDecimal={handleDecimal}
          onToggleSign={handleToggleSign}
          onBackspace={handleBackspace}
          onClearEntry={handleClearEntry}
          onClearAll={handleClearAll}
          onOperator={handleOperator}
          onEquals={handleEquals}
        />

      </div>
    </div>
  );
}

export default CalculatorApp;
