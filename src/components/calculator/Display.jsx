// src/components/calculator/Display.jsx
// Presentational component — receives props only, no internal state

/**
 * Props:
 *  value      {string}  - main display value
 *  expression {string}  - upper expression line (e.g. "12 + ")
 */
function Display({ value, expression }) {
  // Dynamically shrink font for long numbers
  const len = value.length;
  let sizeClass = '';
  if (len > 14) sizeClass = 'xsmall';
  else if (len > 9) sizeClass = 'small';
  if (value === 'Error') sizeClass = 'error';

  return (
    <div className="calc-display">
      <div className="calc-display-expr" aria-label="expression">
        {expression || '\u00A0'}
      </div>
      <div
        className={`calc-display-value ${sizeClass}`}
        role="status"
        aria-label={`display value: ${value}`}
        aria-live="polite"
      >
        {value}
      </div>
    </div>
  );
}

export default Display;
