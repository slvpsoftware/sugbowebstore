import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, fullWidth = true, className = "", ...props }, ref) => {
    const widthClass = fullWidth ? "w-full" : "";

    return (
      <div className={widthClass}>
        {label && (
          <label className="block text-sm font-medium text-dark-slate mb-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`border border-gray-300 rounded-input px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent ${widthClass} ${
            error ? "border-error-red" : ""
          } ${className}`}
          {...props}
        />
        {error && <p className="text-error-red text-sm mt-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
