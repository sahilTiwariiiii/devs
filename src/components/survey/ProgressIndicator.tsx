import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  id: number;
  name: string;
  label: string;
}

interface ProgressIndicatorProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  steps,
  currentStep,
  onStepClick,
}) => {
  return (
    <div className="relative">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          const isPending = step.id > currentStep;
          const isClickable = (isCompleted || isCurrent) && onStepClick;

          return (
            <div key={step.id} className="flex flex-col items-center relative">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div 
                  className={`absolute top-5 left-1/2 w-full h-0.5 -translate-y-1/2 ${
                    isCompleted ? 'bg-green-500' : 'bg-green-200'
                  }`}
                  style={{ 
                    left: '50%', 
                    right: '-50%', 
                    width: 'calc(100vw / 5)', 
                    maxWidth: '200px' 
                  }}
                />
              )}
              
              {/* Step circle */}
              <div
                className={`
                  relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300
                  ${isClickable ? 'cursor-pointer hover:scale-105' : ''}
                  ${
                    isCompleted
                      ? 'bg-green-500 border-green-500 text-white'
                      : isCurrent
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'bg-white border-green-200 text-muted-foreground'
                  }
                `}
                onClick={() => isClickable && onStepClick(step.id)}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-medium">{step.id}</span>
                )}
              </div>
              
              {/* Step label */}
              <div className="mt-2 text-center">
                <p 
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isClickable ? 'cursor-pointer hover:text-primary' : ''
                  } ${
                    isCompleted || isCurrent ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                  onClick={() => isClickable && onStepClick(step.id)}
                >
                  {step.name}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};