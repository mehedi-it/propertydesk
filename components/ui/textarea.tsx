import { type TextareaHTMLAttributes, useId } from 'react';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

/** Multi-line text input with optional label and error message. */
export function Textarea({ label, error, className = '', id, ...props }: TextareaProps) {
  const autoId = useId();
  const textareaId = id || autoId;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={textareaId} className="text-sm font-medium text-[#1B2430]">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`min-h-[80px] px-3 py-2 text-sm border border-[#E3E7ED] rounded-[0.25rem] bg-white text-[#1B2430] placeholder:text-[#566171] outline-none transition-shadow resize-y focus:border-[#0f2a4a] focus:shadow-[0_0_0_2px_#E3E7ED] disabled:opacity-50 disabled:cursor-not-allowed ${error ? 'border-[#D64545] focus:border-[#D64545] focus:shadow-[0_0_0_2px_#ffdad6]' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[#D64545]">{error}</p>}
    </div>
  );
}
