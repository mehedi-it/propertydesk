"use client";

import React, { useState, useEffect } from "react";
import { isValidBdMobile, BD_PHONE_ERROR_BN } from "@/lib/validators/phone";

export interface PhoneInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  name?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  containerClassName?: string;
  prefixClassName?: string;
  inputClassName?: string;
  showError?: boolean;
}

export function PhoneInput({
  name = "mobile",
  defaultValue = "",
  value,
  onChange,
  containerClassName,
  prefixClassName,
  inputClassName,
  showError = true,
  placeholder = "1XXXXXXXXX",
  id,
  required,
  disabled,
  ...props
}: PhoneInputProps) {
  // Extract initial 10 digits without +880 or leading 0
  const cleanInitial = (raw: string) => {
    let digits = raw.replace(/\D/g, "");
    if (digits.startsWith("880")) digits = digits.slice(3);
    else if (digits.startsWith("0")) digits = digits.slice(1);
    return digits.slice(0, 10);
  };

  const [digits, setDigits] = useState(() => cleanInitial(value ?? defaultValue));
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (value !== undefined) {
      setDigits(cleanInitial(value));
    }
  }, [value]);

  const validate = (val: string) => {
    if (!val && !required) {
      setError("");
      return;
    }
    // Full candidate is +880 + digits
    const candidate = `+880${val}`;
    if (!isValidBdMobile(candidate)) {
      setError(BD_PHONE_ERROR_BN);
    } else {
      setError("");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only accept digits
    let cleaned = e.target.value.replace(/\D/g, "");

    // Automatically remove a typed leading 0
    if (cleaned.startsWith("0")) {
      cleaned = cleaned.slice(1);
    }

    // Limit to 10 digits after +880
    if (cleaned.length > 10) {
      cleaned = cleaned.slice(0, 10);
    }

    setDigits(cleaned);
    if (onChange) onChange(cleaned);

    if (touched || cleaned.length >= 10) {
      validate(cleaned);
    }
  };

  const handleBlur = () => {
    setTouched(true);
    validate(digits);
  };

  return (
    <div className="w-full flex flex-col">
      <div
        className={
          containerClassName ||
          "flex items-center rounded-lg bg-surface-container-low transition-all focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary-container overflow-hidden border border-outline-variant"
        }
      >
        {/* Fixed non-editable +880 prefix box */}
        <div
          className={
            prefixClassName ||
            "flex items-center gap-space-xs px-space-md py-space-sm bg-surface-container text-on-surface select-none shrink-0 border-r border-outline-variant"
          }
        >
          <span className="font-numerical-data text-numerical-data text-primary font-bold">+880</span>
        </div>

        <input
          {...props}
          id={id}
          name={name}
          type="tel"
          inputMode="numeric"
          maxLength={11}
          value={digits}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={
            inputClassName ||
            "w-full bg-transparent px-space-md py-space-sm font-numerical-data text-numerical-data text-on-surface focus:outline-none"
          }
        />
      </div>

      {showError && error && (
        <span className="text-xs text-error mt-1 font-sans">{error}</span>
      )}
    </div>
  );
}

