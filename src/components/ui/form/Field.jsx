/**
 * Label + control + error/hint wrapper. Supplies `id`, `aria-invalid` and
 * `aria-describedby` to its child via a render prop so every form field gets
 * identical markup and accessibility wiring.
 *
 *   <Field id="contact-email" label="Email" error={errors.email}>
 *     {props => <Input {...props} type="email" />}
 *   </Field>
 */
const Field = ({ id, label, error, hint, optional = false, children, className = '' }) => {
  const errorId = error ? `${id}-error` : undefined
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined
  const controlProps = { id, 'aria-invalid': Boolean(error) || undefined, 'aria-describedby': describedBy, invalid: Boolean(error) }

  return (
    <div className={`field ${className}`.trim()}>
      {label && (
        <label className="field-label" htmlFor={id}>
          {label}
          {optional && <span className="field-optional"> (optional)</span>}
        </label>
      )}
      {typeof children === 'function' ? children(controlProps) : children}
      {hint && !error && (
        <p id={hintId} className="field-hint">{hint}</p>
      )}
      {error && (
        <p id={errorId} className="field-error" role="alert">{error}</p>
      )}
    </div>
  )
}

export default Field
