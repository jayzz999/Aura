import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { HealthData } from '@/lib/types';

type HealthInputProps = {
  healthData: HealthData;
  setHealthData: (data: HealthData) => void;
};

export function HealthInput({ healthData, setHealthData }: HealthInputProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Health Status</CardTitle>
        <CardDescription>Tell us how you're feeling today</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Stress Level: {healthData.stress}/10</Label>
          <Slider
            value={[healthData.stress]}
            onValueChange={(value) =>
              setHealthData({ ...healthData, stress: value[0] })
            }
            max={10}
            min={0}
            step={1}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label>Focus Level: {healthData.focus}/10</Label>
          <Slider
            value={[healthData.focus]}
            onValueChange={(value) =>
              setHealthData({ ...healthData, focus: value[0] })
            }
            max={10}
            min={0}
            step={1}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label>Energy Level</Label>
          <Select
            value={healthData.energy}
            onValueChange={(value: 'low' | 'medium' | 'high') =>
              setHealthData({ ...healthData, energy: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select energy level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
