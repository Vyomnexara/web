import { forwardRef } from 'react'

/** Multi-line text control (description box). Vertically resizable. */
const Textarea = forwardRef(({ invalid = false, rows = 4, className = '', ...props }, ref) => (
  <textarea
    ref={ref}
    rows={rows}
    className={`field-control field-textarea${invalid ? ' is-invalid' : ''} ${className}`.trim()}
    {...props}
  />
))
Textarea.displayName = 'Textarea'

export default Textarea
