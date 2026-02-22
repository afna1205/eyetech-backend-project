import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Eye } from "lucide-react";

export interface SymptomData {
  pain: string;
  blurriness: string;
  redness: string;
  dryness: string;
}

interface SymptomQuestionnaireProps {
  onComplete: (data: SymptomData) => void;
  onSkip: () => void;
}

const SymptomQuestionnaire = ({ onComplete, onSkip }: SymptomQuestionnaireProps) => {
  const [symptoms, setSymptoms] = useState<SymptomData>({
    pain: "",
    blurriness: "",
    redness: "",
    dryness: "",
  });

  const handleSubmit = () => {
    if (symptoms.pain && symptoms.blurriness && symptoms.redness && symptoms.dryness) {
      onComplete(symptoms);
    }
  };

  const isComplete = symptoms.pain && symptoms.blurriness && symptoms.redness && symptoms.dryness;

  return (
    <Card className="shadow-strong animate-scale-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-primary" />
          Symptom Assessment
        </CardTitle>
        <CardDescription>
          Please answer these questions about your eye condition for better diagnosis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Pain Level */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Are you experiencing any eye pain?</Label>
          <RadioGroup value={symptoms.pain} onValueChange={(value) => setSymptoms({ ...symptoms, pain: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="none" id="pain-none" />
              <Label htmlFor="pain-none" className="font-normal cursor-pointer">No pain</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="mild" id="pain-mild" />
              <Label htmlFor="pain-mild" className="font-normal cursor-pointer">Mild discomfort</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="moderate" id="pain-moderate" />
              <Label htmlFor="pain-moderate" className="font-normal cursor-pointer">Moderate pain</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="severe" id="pain-severe" />
              <Label htmlFor="pain-severe" className="font-normal cursor-pointer">Severe pain</Label>
            </div>
          </RadioGroup>
        </div>

        {/* Blurriness */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">How is your vision clarity?</Label>
          <RadioGroup value={symptoms.blurriness} onValueChange={(value) => setSymptoms({ ...symptoms, blurriness: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="clear" id="blur-clear" />
              <Label htmlFor="blur-clear" className="font-normal cursor-pointer">Clear vision</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="slight" id="blur-slight" />
              <Label htmlFor="blur-slight" className="font-normal cursor-pointer">Slightly blurry</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="moderate" id="blur-moderate" />
              <Label htmlFor="blur-moderate" className="font-normal cursor-pointer">Moderately blurry</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="very" id="blur-very" />
              <Label htmlFor="blur-very" className="font-normal cursor-pointer">Very blurry</Label>
            </div>
          </RadioGroup>
        </div>

        {/* Redness */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Is your eye red or irritated?</Label>
          <RadioGroup value={symptoms.redness} onValueChange={(value) => setSymptoms({ ...symptoms, redness: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="none" id="red-none" />
              <Label htmlFor="red-none" className="font-normal cursor-pointer">No redness</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="slight" id="red-slight" />
              <Label htmlFor="red-slight" className="font-normal cursor-pointer">Slightly red</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="moderate" id="red-moderate" />
              <Label htmlFor="red-moderate" className="font-normal cursor-pointer">Moderately red</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="severe" id="red-severe" />
              <Label htmlFor="red-severe" className="font-normal cursor-pointer">Very red/inflamed</Label>
            </div>
          </RadioGroup>
        </div>

        {/* Dryness */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Do your eyes feel dry?</Label>
          <RadioGroup value={symptoms.dryness} onValueChange={(value) => setSymptoms({ ...symptoms, dryness: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="none" id="dry-none" />
              <Label htmlFor="dry-none" className="font-normal cursor-pointer">No dryness</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="occasional" id="dry-occasional" />
              <Label htmlFor="dry-occasional" className="font-normal cursor-pointer">Occasional dryness</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="frequent" id="dry-frequent" />
              <Label htmlFor="dry-frequent" className="font-normal cursor-pointer">Frequent dryness</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="constant" id="dry-constant" />
              <Label htmlFor="dry-constant" className="font-normal cursor-pointer">Constant dryness</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            onClick={handleSubmit}
            disabled={!isComplete}
            className="flex-1 bg-gradient-hero"
          >
            Continue to Analysis
          </Button>
          <Button
            variant="outline"
            onClick={onSkip}
          >
            Skip Questions
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SymptomQuestionnaire;
