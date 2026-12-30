import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

// A label, an input and its error message.
export default function InputBox({ label, error, className = "", ...inputProps }: Props) {
  return (
    <label className={`block text-sm font-semibold ${className}`}>
      {label}
      <input className="input mt-1 font-normal" aria-invalid={!!error} {...inputProps} />
      {error && <span role="alert" className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  );
}
