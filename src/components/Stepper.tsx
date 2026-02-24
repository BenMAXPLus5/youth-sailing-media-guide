import React from 'react';
import Icon from './Icon';

interface Step {
  id: string;
  title: string;
  completed?: boolean;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick: (index: number) => void;
}

export default function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  return (
    <nav aria-label="Progress steps">
      <ol className="flex flex-wrap gap-2">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = step.completed || index < currentStep;

          return (
            <li key={step.id}>
              <button
                onClick={() => onStepClick(index)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                  ${isActive
                    ? 'bg-sea-600 text-white'
                    : isCompleted
                    ? 'bg-sea-100 text-sea-700 dark:bg-sea-800 dark:text-sea-300'
                    : 'bg-gray-100 text-gray-500 dark:bg-sea-900 dark:text-gray-400'
                  }`}
                aria-current={isActive ? 'step' : undefined}
              >
                {isCompleted && !isActive && <Icon name="check" size={12} />}
                <span className="font-bold">{index + 1}.</span>
                <span className="hidden sm:inline">{step.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
