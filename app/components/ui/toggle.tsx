"use client";

import { forwardRef, InputHTMLAttributes } from "react";

interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, className = "", id, checked, onChange, ...props }, ref) => {
    const toggleId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <label
        htmlFor={toggleId}
        className={`inline-flex items-center gap-3 cursor-pointer ${className}`}
      >
        {label && <span className="text-sm text-gray-700">{label}</span>}
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            id={toggleId}
            checked={checked}
            onChange={onChange}
            className="sr-only peer"
            role="switch"
            aria-checked={checked}
            {...props}
          />
          <div
            className={`
              w-11 h-6 rounded-full transition-colors
              bg-gray-300 peer-checked:bg-primary
              peer-focus:ring-2 peer-focus:ring-primary peer-focus:ring-offset-2
            `}
          />
          <div
            className={`
              absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow
              transition-transform peer-checked:translate-x-5
            `}
          />
        </div>
      </label>
    );
  }
);

Toggle.displayName = "Toggle";

export default Toggle;
