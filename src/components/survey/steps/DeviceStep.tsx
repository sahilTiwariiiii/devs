import React from 'react';
import { Card } from '@/components/ui/card';
import { Tablet, Monitor, Watch } from 'lucide-react';

interface DeviceStepProps {
  selectedDevice: string;
  onDeviceSelect: (device: string) => void;
}

const devices = [
  {
    id: 'tablet',
    name: 'Tablet',
    icon: Tablet,
    description: 'iPad, Android tablets, and more'
  },
  {
    id: 'computer',
    name: 'Computer',
    icon: Monitor,
    description: 'Desktop, laptop, and monitors'
  },
  {
    id: 'apple-watch',
    name: 'Apple Watch',
    icon: Watch,
    description: 'All Apple Watch models'
  }
];

export const DeviceStep: React.FC<DeviceStepProps> = ({
  selectedDevice,
  onDeviceSelect,
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Select your device
        </h2>
        <p className="text-muted-foreground">
          Choose the type of device you need repaired
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {devices.map((device) => {
          const IconComponent = device.icon;
          const isSelected = selectedDevice === device.id;
          
          return (
            <Card
              key={device.id}
              className={`
                relative p-6 cursor-pointer transition-all duration-300 hover:shadow-lg
                ${isSelected 
                  ? 'border-primary bg-accent shadow-lg' 
                  : 'border-border hover:border-primary/50'
                }
              `}
              onClick={() => onDeviceSelect(device.id)}
            >
              <div className="text-center space-y-4">
                <div className={`
                  inline-flex items-center justify-center w-16 h-16 rounded-full 
                  ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                  transition-colors duration-300
                `}>
                  <IconComponent className="w-8 h-8" />
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-foreground">
                    {device.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {device.description}
                  </p>
                </div>
              </div>
              
              {isSelected && (
                <div className="absolute top-4 right-4">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-white" />
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};