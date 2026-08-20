/**
 * Visually hidden anti-spam field. Bots fill it, people never see it.
 * `name` should be the server's HONEYPOT_FIELD.
 */
const Honeypot = ({ id, name, value, onChange }) => (
  <div className="honeypot" aria-hidden="true">
    <label htmlFor={id}>Do not fill this in</label>
    <input id={id} name={name} type="text" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
  </div>
)

export default Honeypot
