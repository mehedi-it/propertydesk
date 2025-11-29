import { type SelectHTMLAttributes, useId } from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

/** Native select with optional label and error message. */
export function Select({ label, error, options, placeholder, className = '', id, ...props }: SelectProps) {
  const autoId = useId();
  const selectId = id || autoId;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-[#1B2430]">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`h-[38px] px-3 py-2 text-sm border border-[#E3E7ED] rounded-[0.25rem] bg-white text-[#1B2430] outline-none transition-shadow focus:border-[#0f2a4a] focus:shadow-[0_0_0_2px_#E3E7ED] disabled:opacity-50 disabled:cursor-not-allowed appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%2343474e%22%20d%3D%22M6%208L1%203h10z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_12px_center] bg-no-repeat pr-8 ${error ? 'border-[#D64545] focus:border-[#D64545] focus:shadow-[0_0_0_2px_#ffdad6]' : ''} ${className}`}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-[#D64545]">{error}</p>}
    </div>
  );
}
