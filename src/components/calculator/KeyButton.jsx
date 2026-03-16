// src/components/calculator/KeyButton.jsx
// Reusable presentational button — receives label, onClick, variant, wide

/**
 * Props:
 *  label    {string}   - button label
 *  onClick  {function} - click handler
 *  variant  {string}   - 'num' | 'op' | 'equals' | 'action' | 'clear-all' | 'secondary' | 'disabled-btn'
 *  wide     {boolean}  - span 2 columns
 *  id       {string}   - optional id for testing
 */
function KeyButton({ label, onClick, variant = 'num', wide = false, id }) {
  const isDisabled = variant === 'disabled-btn';

  return (
    <button
      id={id}
      className={`key-btn ${variant}${wide ? ' wide' : ''}`}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      aria-label={label}
    >
      {label}
    </button>
  );
}

export default KeyButton;
