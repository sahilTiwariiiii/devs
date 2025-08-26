import React from 'react';
import { PageTransition, StaggerReveal } from '@/components/PageTransition';
import { SurveyWizard } from '@/components/survey/SurveyWizard';

const Index = () => {
  return (
    <PageTransition>
      <StaggerReveal>
        <SurveyWizard />
      </StaggerReveal>
    </PageTransition>
  );
};

export default Index;