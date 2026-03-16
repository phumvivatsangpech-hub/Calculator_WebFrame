// src/components/calculator/Keypad.jsx
// Presentational component — renders the 4-column button grid

import KeyButton from './KeyButton';

/**
 * Props (all required):
 *  onDigit      {(d: string) => void}
 *  onDecimal    {() => void}
 *  onToggleSign {() => void}
 *  onBackspace  {() => void}
 *  onClearEntry {() => void}
 *  onClearAll   {() => void}
 *  onOperator   {(op: string) => void}
 *  onEquals     {() => void}
 */
function Keypad({
  onDigit,
  onDecimal,
  onToggleSign,
  onBackspace,
  onClearEntry,
  onClearAll,
  onOperator,
  onEquals,
}) {
  return (
    <div className="calc-keypad" role="group" aria-label="calculator keypad">
      {/* Row 1: % CE C ⌫ */}
      <KeyButton id="btn-percent"   label="%" variant="disabled-btn" />
      <KeyButton id="btn-ce"        label="CE" variant="action"   onClick={onClearEntry} />
      <KeyButton id="btn-clear"     label="C"  variant="clear-all" onClick={onClearAll} />
      <KeyButton id="btn-backspace" label="⌫" variant="secondary" onClick={onBackspace} />

      {/* Row 2: 1/x x² √x ÷ */}
      <KeyButton id="btn-inv"  label="¹⁄ₓ" variant="disabled-btn" />
      <KeyButton id="btn-sq"   label="x²"  variant="disabled-btn" />
      <KeyButton id="btn-sqrt" label="√x"  variant="disabled-btn" />
      <KeyButton id="btn-div"  label="÷"   variant="op" onClick={() => onOperator('/')} />

      {/* Row 3: 7 8 9 × */}
      <KeyButton id="btn-7" label="7" variant="num" onClick={() => onDigit('7')} />
      <KeyButton id="btn-8" label="8" variant="num" onClick={() => onDigit('8')} />
      <KeyButton id="btn-9" label="9" variant="num" onClick={() => onDigit('9')} />
      <KeyButton id="btn-mul" label="×" variant="op" onClick={() => onOperator('*')} />

      {/* Row 4: 4 5 6 − */}
      <KeyButton id="btn-4" label="4" variant="num" onClick={() => onDigit('4')} />
      <KeyButton id="btn-5" label="5" variant="num" onClick={() => onDigit('5')} />
      <KeyButton id="btn-6" label="6" variant="num" onClick={() => onDigit('6')} />
      <KeyButton id="btn-sub" label="−" variant="op" onClick={() => onOperator('-')} />

      {/* Row 5: 1 2 3 + */}
      <KeyButton id="btn-1" label="1" variant="num" onClick={() => onDigit('1')} />
      <KeyButton id="btn-2" label="2" variant="num" onClick={() => onDigit('2')} />
      <KeyButton id="btn-3" label="3" variant="num" onClick={() => onDigit('3')} />
      <KeyButton id="btn-add" label="+" variant="op" onClick={() => onOperator('+')} />

      {/* Row 6: ± 0 . = */}
      <KeyButton id="btn-sign"    label="±" variant="secondary" onClick={onToggleSign} />
      <KeyButton id="btn-0"       label="0" variant="num"       onClick={() => onDigit('0')} />
      <KeyButton id="btn-decimal" label="." variant="num"       onClick={onDecimal} />
      <KeyButton id="btn-equals"  label="=" variant="equals"    onClick={onEquals} />
    </div>
  );
}

export default Keypad;
