/**
 * Inline status box under a form: `tone` is 'success' | 'error' | 'info'.
 */
const FormNotice = ({ tone = 'info', children, ...rest }) => (
  <div className={`form-notice form-notice-${tone}`} role="status" aria-live="polite" {...rest}>
    {children}
  </div>
)

export default FormNotice
