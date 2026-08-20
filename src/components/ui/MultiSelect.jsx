import { useEffect, useId, useRef, useState } from "react";

const triggerStyle = (open, invalid) => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "12px",
  background: "var(--form-surface)",
  border: `1px solid ${invalid ? "rgba(220,90,90,0.8)" : open ? "var(--gold)" : "var(--form-control-border)"}`,
  boxShadow: open ? "0 0 0 3px rgba(197,160,89,0.2)" : "none",
  color: "var(--form-text)",
  padding: "13px 14px",
  fontFamily: 'var(--font-body)',
  fontSize: "14px",
  borderRadius: "4px",
  cursor: "pointer",
  textAlign: "left",
  transition: "border-color 0.2s",
});

const panelStyle = {
  position: "absolute",
  top: "calc(100% + 4px)",
  left: 0,
  right: 0,
  zIndex: 20,
  maxHeight: "240px",
  overflowY: "auto",
  background: "var(--form-panel)",
  border: "1px solid var(--form-control-border)",
  borderRadius: "4px",
  boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
};

const optionStyle = (selected) => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 16px",
  background: selected ? "rgba(197,160,89,0.14)" : "transparent",
  border: "none",
  borderBottom: "1px solid rgba(255,255,255,0.06)",
  color: selected ? "var(--form-accent)" : "var(--form-text-soft)",
  fontFamily: 'var(--font-body)',
  fontSize: "13px",
  textAlign: "left",
  cursor: "pointer",
});

const boxStyle = (selected) => ({
  width: "14px",
  height: "14px",
  flexShrink: 0,
  borderRadius: "2px",
  border: `1px solid ${selected ? "var(--gold)" : "var(--form-text-faint)"}`,
  background: selected ? "var(--gold)" : "transparent",
  color: "var(--navy)",
  fontSize: "10px",
  lineHeight: "12px",
  textAlign: "center",
  fontWeight: 700,
});

const chipRowStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "6px",
  marginTop: "8px",
};

const chipStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  padding: "4px 10px",
  fontSize: "11px",
  color: "var(--form-accent)",
  background: "rgba(197,160,89,0.12)",
  border: "1px solid rgba(197,160,89,0.3)",
  borderRadius: "2px",
};

const MultiSelect = ({
  options,
  value = [],
  onChange,
  placeholder = "Select…",
  disabled = false,
  invalid = false,
  describedBy,
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = (option) => {
    onChange(
      value.includes(option)
        ? value.filter((item) => item !== option)
        : [...value, option],
    );
  };

  return (
    <div ref={rootRef} style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        style={triggerStyle(open, invalid)}
      >
        <span
          style={{
            color: value.length ? "var(--white)" : "var(--form-text-faint)",
          }}
        >
          {value.length === 0 ? placeholder : `${value.length} selected`}
        </span>
        <span
          aria-hidden="true"
          style={{ color: "var(--gold)", fontSize: "10px" }}
        >
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && (
        <div
          id={listId}
          role="listbox"
          aria-multiselectable="true"
          style={panelStyle}
        >
          {options.map((option) => {
            const selected = value.includes(option);
            return (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => toggle(option)}
                style={optionStyle(selected)}
              >
                <span style={boxStyle(selected)} aria-hidden="true">
                  {selected ? "✓" : ""}
                </span>
                {option}
              </button>
            );
          })}
        </div>
      )}

      {value.length > 0 && (
        <div style={chipRowStyle}>
          {value.map((option) => (
            <span key={option} style={chipStyle}>
              {option}
              <button
                type="button"
                onClick={() => toggle(option)}
                disabled={disabled}
                aria-label={`Remove ${option}`}
                style={{
                  background: "none",
                  border: "none",
                  color: "inherit",
                  cursor: "pointer",
                  fontSize: "13px",
                  lineHeight: 1,
                  padding: 0,
                }}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default MultiSelect;
