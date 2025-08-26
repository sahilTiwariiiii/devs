import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin } from 'lucide-react';

interface LocationStepProps {
  selectedLocation: string;
  onLocationSelect: (location: string) => void;
  onBack: () => void;
}

const locations = [
  {
    id: 'computer-village',
    name: 'Computer Village',
    address: '1140 South Dixie Highway, Coral Gables, FL, USA',
    phone: '305-667-7400'
  },
  {
    id: 'miami-beach',
    name: 'Miami Beach Store',
    address: '456 Ocean Drive, Miami Beach, FL, USA',
    phone: '305-555-0123'
  },
  {
    id: 'downtown-miami',
    name: 'Downtown Miami',
    address: '789 Biscayne Blvd, Miami, FL, USA',
    phone: '305-555-0456'
  }
];

export const LocationStep: React.FC<LocationStepProps> = ({
  selectedLocation,
  onLocationSelect,
  onBack,
}) => {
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
          Choose your location
        </h2>
        <p className="text-muted-foreground">
          Select the store location closest to you
        </p>
      </div>
      
      <div className="space-y-4 mt-8">
        {locations.map((location) => {
          const isSelected = selectedLocation === location.id;
          
          return (
            <Card
              key={location.id}
              className={`
                relative p-6 cursor-pointer transition-all duration-300 hover:shadow-md
                ${isSelected 
                  ? 'border-primary bg-accent shadow-md' 
                  : 'border-border hover:border-primary/50'
                }
              `}
              onClick={() => onLocationSelect(location.id)}
            >
              <div className="flex items-start gap-4">
                <div className={`
                  flex items-center justify-center w-12 h-12 rounded-lg
                  ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                  transition-colors duration-300
                `}>
                  <MapPin className="w-6 h-6" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">
                    {location.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-1">
                    {location.address}
                  </p>
                  <p className="text-sm font-medium text-primary">
                    {location.phone}
                  </p>
                </div>
                
                {isSelected && (
                  <div className="absolute top-6 right-6">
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
    </div>
  );
};