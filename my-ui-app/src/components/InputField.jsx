import React, { useState } from "react";
import classNames from "classnames";

const InputField = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const baseStyles =
    "w-full rounded-lg focus:outline-none transition border px-3";

  const sizeStyles = {
    sm: "py-1 text-sm",
    md: "py-2 text-base",
    lg: "py-3 text-lg",
  };

  const variantStyles = {
    filled: "bg-gray-100 border-transparent focus:border-blue-500",
    outlined: "border-gray-300 focus:border-blue-500",
    ghost: "bg-transparent border-transparent focus:border-blue-500",
  };

  const inputType = type === "password" && !showPassword ? "password" : "text";

  return (
    <div className="w-full">
      {label && (
        <label className="block mb-1 text-sm font-medium">{label}</label>
      )}
      <div className="relative flex items-center">
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={classNames(
            baseStyles,
            sizeStyles[size],
            variantStyles[variant],
            {
              "border-red-500": invalid,
              "opacity-50 cursor-not-allowed": disabled,
            }
          )}
        />
        {clearable && value && (
          <button
            type="button"
            className="absolute right-2 text-gray-500"
            onClick={() => onChange({ target: { value: "" } })}
          >
            ✕
          </button>
        )}
        {type === "password" && (
          <button
            type="button"
            className="absolute right-8 text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>
      {helperText && !invalid && (
        <p className="mt-1 text-xs text-gray-500">{helperText}</p>
      )}
      {invalid && errorMessage && (
        <p className="mt-1 text-xs text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};

export default InputField;
