/**
 * Exclusive choice rendered as a pill track (radio semantics).
 * options: [{ value, label }]
 */
const SegmentedControl = ({ options, value, onChange, label, disabled = false, columns }) => (
  <div
    className="segmented"
    role="radiogroup"
    aria-label={label}
    style={columns ? { gridTemplateColumns: `repeat(${columns}, 1fr)` } : undefined}
  >
    {options.map(opt => {
      const active = opt.value === value
      return (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={active}
          disabled={disabled}
          onClick={() => onChange(opt.value)}
          className={`segmented-option${active ? ' active' : ''}`}
        >
          {opt.label}
        </button>
      )
    })}
  </div>
)

export default SegmentedControl
