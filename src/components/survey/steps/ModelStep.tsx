import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface ModelStepProps {
  device: string;
  selectedModel: string;
  onModelSelect: (model: string) => void;
  onBack: () => void;
}

const deviceModels = {
  'apple-watch': [
    {
      id: 'series-10-46mm',
      name: 'Apple Watch Series 10 46mm',
      image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'series-10-42mm',
      name: 'Apple Watch Series 10 42mm',
      image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'ultra-2',
      name: 'Apple Watch Ultra 2',
      image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'series-7-45mm',
      name: 'Apple Watch Series 7 45mm',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'series-7-41mm',
      name: 'Apple Watch Series 7 41mm',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'series-6-44mm',
      name: 'Apple Watch Series 6 44mm',
      image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80'
    }
  ],
  tablet: [
    {
      id: 'ipad-pro-12.9',
      name: 'iPad Pro 12.9"',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'ipad-air',
      name: 'iPad Air',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'ipad-mini',
      name: 'iPad Mini',
      image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80'
    }
  ],
  computer: [
    {
      id: 'macbook-pro',
      name: 'MacBook Pro',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'imac',
      name: 'iMac',
      image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'macbook-air',
      name: 'MacBook Air',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80'
    }
  ]
};

export const ModelStep: React.FC<ModelStepProps> = ({
  device,
  selectedModel,
  onModelSelect,
  onBack,
}) => {
  const models = deviceModels[device as keyof typeof deviceModels] || [];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
      </div>
      
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Select your device model
        </h2>
        <p className="text-muted-foreground">
          Choose your specific {device.replace('-', ' ')} model
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        {models.map((model) => {
          const isSelected = selectedModel === model.id;
          
          return (
            <Card
              key={model.id}
              className={`
                relative p-4 cursor-pointer transition-all duration-300 hover:shadow-md
                ${isSelected 
                  ? 'border-primary bg-accent shadow-md' 
                  : 'border-border hover:border-primary/50'
                }
              `}
              onClick={() => onModelSelect(model.id)}
            >
              <div className="flex items-center gap-4">
                <img src={model.image} alt={model.name} className="w-14 h-14 object-cover rounded-md" />
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">
                    {model.name}
                  </h3>
                </div>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};