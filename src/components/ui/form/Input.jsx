import { forwardRef } from 'react'

/** Single-line text control. Pass `invalid` to show the error border. */
const Input = forwardRef(({ invalid = false, className = '', ...props }, ref) => (
  <input
    ref={ref}
    className={`field-control${invalid ? ' is-invalid' : ''} ${className}`.trim()}
    {...props}
  />
))
Input.displayName = 'Input'

export default Input
