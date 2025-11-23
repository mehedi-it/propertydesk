"use client";

import React, { useState, useEffect } from "react";
import { isValidPin, PIN_ERROR_BN, PIN_ERROR_EN } from "@/lib/validators/pin";
import { useLanguage } from "@/lib/i18n";

export interface PinInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  name?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  showError?: boolean;
}

export function PinInput({
  name = "pin",
  defaultValue = "",
  value,
  onChange,
  className,
  id,
  required,
  disabled,
  placeholder = "A1B@9#",
  showError = true,
  ...props
}: PinInputProps) {
  const { locale } = useLanguage();
  const [pin, setPin] = useState(() => (value ?? defaultValue).toUpperCase().slice(0, 6));
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (value !== undefined) {
      setPin(value.toUpperCase().slice(0, 6));
    }
  }, [value]);

  const validate = (val: string) => {
    if (!val && !required) {
      setError("");
      return;
    }
    if (!isValidPin(val)) {
      setError(locale === "en" ? PIN_ERROR_EN : PIN_ERROR_BN);
    } else {
      setError("");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Auto-uppercase as the user types and limit to 6 characters
    const upper = e.target.value.toUpperCase().slice(0, 6);
    setPin(upper);
    if (onChange) onChange(upper);

    if (touched || upper.length === 6) {
      validate(upper);
    }
  };

  const handleBlur = () => {
    setTouched(true);
    validate(pin);
  };

  return (
    <div className="w-full flex flex-col">
      <div className="relative w-full flex items-center">
        <input
          {...props}
          id={id}
          name={name}
          type={showPin ? "text" : "password"}
          maxLength={6}
          autoComplete="off"
          value={pin}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={
            className ||
            "w-full h-12 bg-surface-container-low text-primary rounded-lg pl-space-md pr-12 text-base md:text-headline-sm tracking-[0.25em] text-center uppercase focus:bg-surface-container-lowest focus:outline-none transition-all border border-outline-variant"
          }
        />
        <button
          type="button"
          onClick={() => setShowPin((prev) => !prev)}
          className="absolute right-1 w-10 h-10 flex items-center justify-center text-outline hover:text-primary transition-colors focus:outline-none cursor-pointer"
          aria-label={showPin ? (locale === "en" ? "Hide Password" : "পাসওয়ার্ড লুকান") : (locale === "en" ? "Show Password" : "পাসওয়ার্ড দেখুন")}
          tabIndex={-1}
        >
          <span className="material-symbols-outlined text-[20px]">
            {showPin ? "visibility_off" : "visibility"}
          </span>
        </button>
      </div>
      {showError && error && (
        <span className="text-xs text-error mt-1 font-sans">{error}</span>
      )}
    </div>
  );
}

