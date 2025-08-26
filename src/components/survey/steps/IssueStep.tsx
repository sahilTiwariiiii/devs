import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Battery, 
  Cable, 
  Power, 
  Smartphone, 
  Volume2, 
  Droplets 
} from 'lucide-react';

interface IssueStepProps {
  selectedIssues: string[];
  onIssuesChange: (issues: string[]) => void;
  onContinue: () => void;
  canContinue: boolean;
}

const issues = [
  {
    id: 'battery',
    name: 'Battery',
    icon: Battery,
    description: 'Battery replacement or charging issues'
  },
  {
    id: 'charging-port',
    name: 'Charging Port',
    icon: Cable,
    description: 'Port cleaning or replacement'
  },
  {
    id: 'does-not-turn-on',
    name: 'Does Not Turn On',
    icon: Power,
    description: 'Device won\'t power up'
  },
  {
    id: 'screen',
    name: 'Screen',
    icon: Smartphone,
    description: 'Cracked, black, or unresponsive screen'
  },
  {
    id: 'speaker',
    name: 'Speaker',
    icon: Volume2,
    description: 'Audio issues or no sound'
  },
  {
    id: 'water-damage',
    name: 'Water Damage',
    icon: Droplets,
    description: 'Liquid spill or water exposure'
  }
];

export const IssueStep: React.FC<IssueStepProps> = ({
  selectedIssues,
  onIssuesChange,
  onContinue,
  canContinue,
}) => {
  const toggleIssue = (issueId: string) => {
    const updatedIssues = selectedIssues.includes(issueId)
      ? selectedIssues.filter(id => id !== issueId)
      : [...selectedIssues, issueId];
    
    onIssuesChange(updatedIssues);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Select your repair issues
        </h2>
        <p className="text-muted-foreground">
          Select one or more repairs and then press the "continue" button
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        {issues.map((issue) => {
          const IconComponent = issue.icon;
          const isSelected = selectedIssues.includes(issue.id);
          
          return (
            <Card
              key={issue.id}
              className={`
                relative p-4 cursor-pointer transition-all duration-300 hover:shadow-md
                ${isSelected 
                  ? 'border-primary bg-accent shadow-md' 
                  : 'border-border hover:border-primary/50'
                }
              `}
              onClick={() => toggleIssue(issue.id)}
            >
              <div className="flex items-start gap-4">
                <div className={`
                  flex items-center justify-center w-12 h-12 rounded-lg
                  ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                  transition-colors duration-300
                `}>
                  <IconComponent className="w-6 h-6" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-1">
                    {issue.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {issue.description}
                  </p>
                </div>
                
                {isSelected && (
                  <div className="absolute top-4 right-4">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-white" />
                    </div>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
      
      <div className="flex justify-center mt-8">
        <Button
          onClick={onContinue}
          disabled={!canContinue}
          className="px-8 py-3 text-lg"
        >
          Continue →
        </Button>
      </div>
    </div>
  );
};