/**
 * Exclusive choice rendered as wrapping chips (e.g. time slots).
 * options: [{ value, label, disabled? }]
 */
const ChoiceChips = ({ options, value, onChange, label, size = 'md' }) => (
  <div className={`chips chips-${size}`} role="radiogroup" aria-label={label}>
    {options.map(opt => {
      const active = opt.value === value
      return (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={active}
          disabled={opt.disabled}
          onClick={() => onChange(opt.value)}
          className={`chip${active ? ' active' : ''}`}
        >
          {opt.label}
        </button>
      )
    })}
  </div>
)

export default ChoiceChips
