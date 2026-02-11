import { useState } from 'react';
import { GlassCard } from './GlassCard';
import { Activity, TrendingUp, Coffee as StretchIcon, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import type { MovementData, Exercise } from '../lib/types';

export function MovementTracker() {
  const [movementData, setMovementData] = useState<MovementData>({
    steps: 6420,
    activeMinutes: 45,
    sedentaryMinutes: 180,
    exercises: [],
  });

  const stepGoal = 10000;
  const stepProgress = (movementData.steps / stepGoal) * 100;
  const showSedentaryAlert = movementData.sedentaryMinutes > 120;

  const logExercise = (type: Exercise['type']) => {
    const exercise: Exercise = {
      id: Date.now(),
      type,
      duration: type === 'stretch' ? 5 : type === 'walk' ? 10 : 30,
      timestamp: new Date().toISOString(),
    };

    setMovementData((prev) => ({
      ...prev,
      exercises: [...(prev.exercises || []), exercise],
      sedentaryMinutes: Math.max(0, prev.sedentaryMinutes - exercise.duration),
      activeMinutes: prev.activeMinutes + exercise.duration,
      lastMovement: new Date().toISOString(),
    }));
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
          Movement & Activity
        </h2>
        <Activity className="w-6 h-6 text-green-400" />
      </div>

      {/* Sedentary Alert */}
      {showSedentaryAlert && (
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-yellow-300">Time to move!</p>
            <p className="text-sm text-yellow-200/80">
              You've been sedentary for {movementData.sedentaryMinutes} minutes. Take a quick break!
            </p>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-white/60">Steps</span>
          </div>
          <p className="text-2xl font-bold text-white">{movementData.steps.toLocaleString()}</p>
          <p className="text-xs text-white/50">Goal: {stepGoal.toLocaleString()}</p>
          <div className="w-full bg-white/10 rounded-full h-2 mt-2">
            <div
              className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full"
              style={{ width: `${Math.min(stepProgress, 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-sm text-white/60">Active</span>
          </div>
          <p className="text-2xl font-bold text-white">{movementData.activeMinutes}</p>
          <p className="text-xs text-white/50">minutes today</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-white/90 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={() => logExercise('stretch')}
            className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30"
          >
            <StretchIcon className="w-4 h-4 mr-2" />
            Stretch (5 min)
          </Button>
          <Button
            onClick={() => logExercise('walk')}
            className="bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/30"
          >
            <Activity className="w-4 h-4 mr-2" />
            Walk (10 min)
          </Button>
          <Button
            onClick={() => logExercise('yoga')}
            className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30"
          >
            Yoga
          </Button>
          <Button
            onClick={() => logExercise('workout')}
            className="bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 border border-orange-500/30"
          >
            Workout
          </Button>
        </div>
      </div>

      {/* Recent Exercises */}
      {movementData.exercises && movementData.exercises.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-white/90 mb-3">Today's Activity</h3>
          <div className="space-y-2">
            {movementData.exercises.slice(-3).reverse().map((exercise) => (
              <div key={exercise.id} className="bg-white/5 rounded-lg p-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white capitalize">{exercise.type}</p>
                  <p className="text-xs text-white/60">{exercise.duration} minutes</p>
                </div>
                <p className="text-xs text-white/50">
                  {new Date(exercise.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </GlassCard>
  );
}
