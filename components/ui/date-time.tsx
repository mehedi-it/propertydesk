import { type InputHTMLAttributes, useId } from 'react';

export interface DateTimeProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  type?: 'date' | 'datetime-local';
}

/** Native date / datetime-local input with label and error support. */
export function DateTime({ label, error, type = 'date', className = '', id, ...props }: DateTimeProps) {
  const autoId = useId();
  const inputId = id || autoId;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[#1B2430]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className={`h-[38px] px-3 py-2 text-sm border border-[#E3E7ED] rounded-[0.25rem] bg-white text-[#1B2430] outline-none transition-shadow focus:border-[#0f2a4a] focus:shadow-[0_0_0_2px_#E3E7ED] disabled:opacity-50 disabled:cursor-not-allowed ${error ? 'border-[#D64545] focus:border-[#D64545] focus:shadow-[0_0_0_2px_#ffdad6]' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[#D64545]">{error}</p>}
    </div>
  );
}
