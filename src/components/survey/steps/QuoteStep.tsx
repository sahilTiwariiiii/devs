import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card } from '@/components/ui/card';
import { ArrowLeft, MapPin, Smartphone, Settings, Wrench } from 'lucide-react';
import { SurveyData } from '../SurveyWizard';

interface QuoteStepProps {
  surveyData: SurveyData;
  onContactInfoChange: (contactInfo: Partial<SurveyData['contactInfo']>) => void;
  onBack: () => void;
}

export const QuoteStep: React.FC<QuoteStepProps> = ({
  surveyData,
  onContactInfoChange,
  onBack,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Survey completed:', surveyData);
  };

  const deviceDisplayName = {
    'tablet': 'Tablet',
    'computer': 'Computer',
    'apple-watch': 'Apple Watch'
  }[surveyData.device] || surveyData.device;

  const locationName = surveyData.location === 'computer-village' 
    ? 'Computer Village' 
    : surveyData.location;

  return (
    <div className="space-y-8">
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
          Get Instant Price Quote
        </h2>
        <p className="text-muted-foreground">
          Let us know where to send your instant quote!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label className="text-base font-medium mb-4 block">
                How would you like to receive your quote?
              </Label>
              <RadioGroup
                value={surveyData.contactInfo.method}
                onValueChange={(value) => 
                  onContactInfoChange({ method: value as 'sms' | 'email' })
                }
                className="flex gap-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sms" id="sms" />
                  <Label htmlFor="sms" className="cursor-pointer">
                    SMS text
                    <span className="text-sm text-muted-foreground block">
                      (Instant)
                    </span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="email" id="email" />
                  <Label htmlFor="email" className="cursor-pointer">
                    Email
                    <span className="text-sm text-muted-foreground block">
                      (Instant)
                    </span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="name">Name*</Label>
                <Input
                  id="name"
                  value={surveyData.contactInfo.name}
                  onChange={(e) => onContactInfoChange({ name: e.target.value })}
                  placeholder="Your full name"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email">Email*</Label>
                <Input
                  id="email"
                  type="email"
                  value={surveyData.contactInfo.email}
                  onChange={(e) => onContactInfoChange({ email: e.target.value })}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex">
                  <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-muted">
                    <span className="text-sm">🇮🇳</span>
                    <span className="ml-2 text-sm">+91</span>
                  </div>
                  <Input
                    id="phone"
                    value={surveyData.contactInfo.phone}
                    onChange={(e) => onContactInfoChange({ phone: e.target.value })}
                    placeholder="81234 56789"
                    className="rounded-l-none"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="message">Message (Optional)</Label>
                <Textarea
                  id="message"
                  value={surveyData.contactInfo.message}
                  onChange={(e) => onContactInfoChange({ message: e.target.value })}
                  placeholder="Any additional information about your device..."
                  rows={4}
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full py-3 text-lg"
            >
              Send me the quote →
            </Button>
          </form>
        </div>

        {/* Quote Information */}
        <div className="space-y-6">
          <Card className="p-6 bg-accent/50">
            <h3 className="font-semibold text-lg mb-4 text-primary">
              Quote Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Device:</p>
                  <p className="text-sm text-muted-foreground">{deviceDisplayName}</p>
                  <p className="text-sm text-muted-foreground mt-1">{surveyData.model}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Wrench className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Problem:</p>
                  <p className="text-sm text-muted-foreground">
                    {surveyData.issues.join(', ')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Location:</p>
                  <p className="text-sm text-muted-foreground">{locationName}</p>
                </div>
              </div>

              <div>
                <p className="font-medium mb-1">Timeframe:</p>
                <p className="text-sm text-muted-foreground">
                  Most repairs are completed in 24-48hrs. We use high quality parts and our technicians are expert trained.
                </p>
              </div>

              <div>
                <p className="font-medium mb-1">Warranty:</p>
                <p className="text-sm text-muted-foreground">
                  6 months warranty on all repairs
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};