# Form primitives

Shared building blocks for every form on the site. Styling lives in
`src/index.css` under "FORM PRIMITIVES" and reads the `--form-*` tokens, so the
same components render correctly on navy sections (default) and on white
(wrap the form in an element with the `form-light` class).

| Component          | Use for                                                        |
| ------------------ | -------------------------------------------------------------- |
| `Field`            | label + control + hint/error; passes `id`/aria props to child  |
| `Input`            | single-line text, email, tel…                                  |
| `Textarea`         | description / message boxes                                    |
| `MultiSelect`      | "choose one or more" dropdown                                  |
| `SegmentedControl` | exclusive pill track (e.g. Monthly / Annual)                    |
| `ChoiceChips`      | exclusive wrapping chips (e.g. time slots)                     |
| `Calendar`         | month-grid date picker for a rolling window (one month a time) |
| `FormNotice`       | success / error / info box under a form                        |
| `Honeypot`         | hidden anti-spam input                                         |

Utility classes: `.form-label` (standalone eyebrow label), `.form-summary`
(selected-choice strip), `.field-error`.

```jsx
<Field id="contact-email" label="Email" error={errors.email}>
  {props => <Input {...props} type="email" value={v} onChange={onChange} />}
</Field>
```
