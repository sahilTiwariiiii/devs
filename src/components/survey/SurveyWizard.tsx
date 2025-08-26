import React, { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { ProgressIndicator } from './ProgressIndicator';
import { DeviceStep } from './steps/DeviceStep';
import { ModelStep } from './steps/ModelStep';
import { IssueStep } from './steps/IssueStep';
import { LocationStep } from './steps/LocationStep';
import { QuoteStep } from './steps/QuoteStep';

export interface SurveyData {
  device: string;
  model: string;
  issues: string[];
  location: string;
  contactInfo: {
    name: string;
    email: string;
    phone: string;
    message: string;
    method: 'sms' | 'email';
  };
}

const initialData: SurveyData = {
  device: '',
  model: '',
  issues: [],
  location: '',
  contactInfo: {
    name: '',
    email: '',
    phone: '',
    message: '',
    method: 'email'
  }
};

const steps = [
  { id: 1, name: 'Device', label: 'Select your device' },
  { id: 2, name: 'Model', label: 'Select your device model' },
  { id: 3, name: 'Issue', label: 'Select your repair issues' },
  { id: 4, name: 'Location', label: 'Choose your location' },
  { id: 5, name: 'Quote', label: 'Get your instant quote' }
];

export const SurveyWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [surveyData, setSurveyData] = useState<SurveyData>(initialData);
  const [animDirection, setAnimDirection] = useState<'next'|'back'|'none'>('none');
  const [animating, setAnimating] = useState(false);

  const updateSurveyData = (updates: Partial<SurveyData>) => {
    setSurveyData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setAnimDirection('next');
      setAnimating(true);
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setAnimating(false);
      }, 700);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setAnimDirection('back');
      setAnimating(true);
      setTimeout(() => {
        setCurrentStep(prev => prev - 1);
        setAnimating(false);
      }, 700);
    }
  };

  const goToStep = (stepId: number) => {
    if (stepId <= currentStep) {
      setCurrentStep(stepId);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return surveyData.device !== '';
      case 2: return surveyData.model !== '';
      case 3: return surveyData.issues.length > 0;
      case 4: return surveyData.location !== '';
      default: return true;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <DeviceStep
            selectedDevice={surveyData.device}
            onDeviceSelect={(device) => {
              updateSurveyData({ device, model: '' });
              if (device) nextStep();
            }}
          />
        );
      case 2:
        return (
          <ModelStep
            device={surveyData.device}
            selectedModel={surveyData.model}
            onModelSelect={(model) => {
              updateSurveyData({ model });
              if (model) nextStep();
            }}
            onBack={prevStep}
          />
        );
      case 3:
        return (
          <IssueStep
            selectedIssues={surveyData.issues}
            onIssuesChange={(issues) => updateSurveyData({ issues })}
            onContinue={nextStep}
            canContinue={canProceed()}
          />
        );
      case 4:
        return (
          <LocationStep
            selectedLocation={surveyData.location}
            onLocationSelect={(location) => {
              updateSurveyData({ location });
              if (location) nextStep();
            }}
            onBack={prevStep}
          />
        );
      case 5:
        return (
          <QuoteStep
            surveyData={surveyData}
            onContactInfoChange={(contactInfo) => 
              updateSurveyData({ contactInfo: { ...surveyData.contactInfo, ...contactInfo } })
            }
            onBack={prevStep}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Get Instant Price Quote</h1>
          <p className="text-muted-foreground">
            {steps[currentStep - 1]?.label}
          </p>
        </div>
        <ProgressIndicator
          steps={steps}
          currentStep={currentStep}
          onStepClick={goToStep}
        />
        <div className="relative mt-8" style={{ minHeight: 340 }}>
          <div
            className={`form-step-anim active ${
              animating
                ? animDirection === 'next'
                  ? 'next-enter'
                  : animDirection === 'back'
                  ? 'back-enter'
                  : ''
                : ''
            }`}
            style={{ position: 'absolute', width: '100%' }}
          >
            <Card className="p-6 md:p-8 shadow-lg">
              {renderStep()}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};