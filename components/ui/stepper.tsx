export interface StepperProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

/** Horizontal step indicator with numbered circles. */
export function Stepper({ steps, currentStep, className = '' }: StepperProps) {
  return (
    <div className={`flex items-center ${className}`}>
      {steps.map((label, i) => {
        const isCompleted = i < currentStep;
        const isActive = i === currentStep;
        const circleClass = isCompleted
          ? 'bg-[#1E8E5A] text-white'
          : isActive
            ? 'bg-[#0f2a4a] text-white'
            : 'bg-[#E3E7ED] text-[#566171]';
        const labelClass = isActive
          ? 'text-[#0f2a4a] font-semibold'
          : isCompleted
            ? 'text-[#1E8E5A]'
            : 'text-[#566171]';

        return (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${circleClass}`}>
                {isCompleted ? (
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                    <path fillRule="evenodd" d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span className={`text-xs whitespace-nowrap ${labelClass}`}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-px mx-2 mt-[-18px] ${i < currentStep ? 'bg-[#1E8E5A]' : 'bg-[#E3E7ED]'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
