import type { InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  const inputId = id ?? props.name;

  return (
    <div className="fintech-input-wrapper">
      {label && (
        <label htmlFor={inputId} className="fintech-input-label">
          {label}
        </label>
      )}

      <input
        id={inputId}
        className={`fintech-input ${error ? "fintech-input--error" : ""} ${className}`}
        aria-invalid={Boolean(error)}
        {...props}
      />

      {error && <span className="fintech-input-error">{error}</span>}
    </div>
  );
}
