import { useState } from 'react';
import { GlassCard } from './GlassCard';
import { Droplet, Coffee, Plus, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import type { HydrationData, NutritionData, Meal } from '../lib/types';

export function HydrationNutrition() {
  const [hydration, setHydration] = useState<HydrationData>({
    waterIntake: 1200,
    goal: 2000,
    reminders: true,
  });

  const [nutrition, setNutrition] = useState<NutritionData>({
    meals: [],
    caffeineIntake: 150,
  });

  const [showMealInput, setShowMealInput] = useState(false);
  const [newMeal, setNewMeal] = useState({ type: 'breakfast', description: '' });

  const addWater = (amount: number) => {
    setHydration((prev) => ({
      ...prev,
      waterIntake: prev.waterIntake + amount,
      lastDrink: new Date().toISOString(),
    }));
  };

  const addCaffeine = (amount: number) => {
    setNutrition((prev) => ({
      ...prev,
      caffeineIntake: prev.caffeineIntake + amount,
      lastCaffeine: new Date().toISOString(),
    }));
  };

  const addMeal = () => {
    const meal: Meal = {
      id: Date.now(),
      type: newMeal.type as 'breakfast' | 'lunch' | 'dinner' | 'snack',
      time: new Date().toISOString(),
      description: newMeal.description,
    };

    setNutrition((prev) => ({
      ...prev,
      meals: [...prev.meals, meal],
    }));

    setNewMeal({ type: 'breakfast', description: '' });
    setShowMealInput(false);
  };

  const waterProgress = (hydration.waterIntake / hydration.goal) * 100;
  const caffeineWarning = nutrition.caffeineIntake > 400; // >400mg is high

  return (
    <GlassCard className="p-6">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-6">
        Hydration & Nutrition
      </h2>

      {/* Hydration Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Droplet className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-semibold text-white">Water Intake</h3>
          </div>
          <div className="text-sm text-white/60">
            {hydration.waterIntake}ml / {hydration.goal}ml
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/10 rounded-full h-3 mb-4">
          <div
            className="bg-gradient-to-r from-cyan-400 to-blue-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(waterProgress, 100)}%` }}
          />
        </div>

        {/* Quick Add Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={() => addWater(250)}
            className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30"
          >
            + 250ml
          </Button>
          <Button
            onClick={() => addWater(500)}
            className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30"
          >
            + 500ml
          </Button>
          <Button
            onClick={() => addWater(1000)}
            className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30"
          >
            + 1L
          </Button>
        </div>

        {waterProgress >= 100 && (
          <div className="mt-3 bg-green-500/10 border border-green-500/20 rounded-lg p-3">
            <p className="text-sm text-green-300 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Great job! You've reached your daily water goal!
            </p>
          </div>
        )}
      </div>

      {/* Caffeine Tracker */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Coffee className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-semibold text-white">Caffeine</h3>
          </div>
          <div className="text-sm text-white/60">{nutrition.caffeineIntake}mg</div>
        </div>

        <div className="flex gap-2 mb-3">
          <Button
            onClick={() => addCaffeine(95)}
            className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-sm"
          >
            Coffee (95mg)
          </Button>
          <Button
            onClick={() => addCaffeine(47)}
            className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-sm"
          >
            Tea (47mg)
          </Button>
          <Button
            onClick={() => addCaffeine(80)}
            className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-sm"
          >
            Energy (80mg)
          </Button>
        </div>

        {caffeineWarning && (
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
            <p className="text-sm text-yellow-300">
              High caffeine intake detected. Consider reducing to avoid sleep disruption.
            </p>
          </div>
        )}
      </div>

      {/* Meal Tracker */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white">Meals Today</h3>
          <Button
            onClick={() => setShowMealInput(!showMealInput)}
            size="sm"
            className="bg-white/10 hover:bg-white/20"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Meal
          </Button>
        </div>

        {showMealInput && (
          <div className="bg-white/5 rounded-lg p-4 mb-3 space-y-3">
            <Select value={newMeal.type} onValueChange={(value) => setNewMeal({ ...newMeal, type: value })}>
              <SelectTrigger className="bg-white/10 border-white/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="breakfast">Breakfast</SelectItem>
                <SelectItem value="lunch">Lunch</SelectItem>
                <SelectItem value="dinner">Dinner</SelectItem>
                <SelectItem value="snack">Snack</SelectItem>
              </SelectContent>
            </Select>

            <Input
              placeholder="What did you eat?"
              value={newMeal.description}
              onChange={(e) => setNewMeal({ ...newMeal, description: e.target.value })}
              className="bg-white/10 border-white/20"
            />

            <div className="flex gap-2">
              <Button onClick={addMeal} className="bg-blue-500 hover:bg-blue-600 flex-1">
                Add
              </Button>
              <Button
                onClick={() => setShowMealInput(false)}
                variant="outline"
                className="border-white/20"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {nutrition.meals.length === 0 ? (
          <p className="text-sm text-white/50 text-center py-4">No meals logged yet</p>
        ) : (
          <div className="space-y-2">
            {nutrition.meals.map((meal) => (
              <div key={meal.id} className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white capitalize">{meal.type}</p>
                    <p className="text-sm text-white/70">{meal.description}</p>
                  </div>
                  <p className="text-xs text-white/50">
                    {new Date(meal.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassCard>
  );
}
