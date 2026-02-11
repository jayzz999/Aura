import { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import type { AuraResponse, Task } from '@/lib/types';

type AuraInsightsProps = {
  auraData: AuraResponse | null;
  loading: boolean;
  tasks: Task[];
};

export function AuraInsights({ auraData, loading, tasks }: AuraInsightsProps) {
  const [isDrafting, setIsDrafting] = useState(false);
  const [draftContent, setDraftContent] = useState('');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleDraftClick = async (task: Task) => {
    if (!task) return;
    setSelectedTask(task);
    setIsDialogOpen(true);
    setIsDrafting(true);
    setDraftContent('');
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/copilot/draft', {
        task_title: task.title,
        task_type: task.type,
      });
      setDraftContent(response.data.draft_content);
    } catch (error) {
      console.error('Error drafting content:', error);
      setDraftContent('Error: Could not generate draft.');
    } finally {
      setIsDrafting(false);
    }
  };

  const getPriorityColor = (priority?: 'high' | 'medium' | 'low') => {
    if (!priority) return 'bg-gray-100 text-gray-800 border-gray-300';
    const colors = {
      high: 'bg-red-100 text-red-800 border-red-300',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      low: 'bg-green-100 text-green-800 border-green-300',
    };
    return colors[priority];
  };

  const getPriorityIcon = (priority?: 'high' | 'medium' | 'low') => {
    if (!priority) return '⚪';
    const icons = {
      high: '🔴',
      medium: '🟡',
      low: '🟢',
    };
    return icons[priority];
  };

  if (loading) {
    return (
      <div>
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-white tracking-tight">AI Insights</h3>
          <p className="text-sm text-gray-400 mt-1">Analyzing your data with advanced AI...</p>
        </div>
        <div className="flex flex-col items-center justify-center py-12 space-y-6">
          {/* Premium loading animation */}
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 flex items-center justify-center shadow-2xl shadow-purple-500/50 animate-pulseGlow">
              <svg className="w-10 h-10 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            {/* Orbital rings */}
            <div className="absolute inset-0 -m-4">
              <div className="w-28 h-28 border-2 border-purple-400/30 rounded-full animate-spin" style={{ animationDuration: '3s' }} />
            </div>
            <div className="absolute inset-0 -m-6">
              <div className="w-32 h-32 border-2 border-cyan-400/20 rounded-full animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }} />
            </div>
          </div>
          <div className="space-y-2 text-center">
            <p className="text-lg font-semibold text-white animate-pulse">Processing your data</p>
            <div className="flex gap-1 justify-center">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!auraData) {
    return (
      <div>
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-white tracking-tight">AI Insights</h3>
          <p className="text-sm text-gray-400 mt-1">Get personalized recommendations powered by AI</p>
        </div>
        {/* Empty state with personality */}
        <div className="flex flex-col items-center justify-center py-12 px-6 text-center space-y-6">
          <div className="relative">
            <div className="absolute inset-0 -m-8 bg-gradient-to-br from-purple-400 to-violet-500 opacity-20 rounded-full blur-3xl animate-pulse" />
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-400 to-violet-500 flex items-center justify-center shadow-lg animate-float">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="absolute inset-0 -m-2 border-2 border-white/10 rounded-2xl" />
            <div className="absolute inset-0 -m-4 border border-white/5 rounded-3xl" />
          </div>
          <div className="space-y-2 max-w-md">
            <h3 className="text-xl font-bold text-white tracking-tight">Ready for AI insights?</h3>
            <p className="text-sm text-gray-400 leading-relaxed">Add your tasks and click "Get AI Insights" to receive personalized recommendations.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Recommendations Section */}
        <div>
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white tracking-tight">Recommendations</h3>
            <p className="text-sm text-gray-400 mt-1">Personalized suggestions powered by AI</p>
          </div>
          <div className="space-y-3">
            {auraData.recommendations.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">
                No recommendations available
              </p>
            ) : (
              auraData.recommendations
                .filter((rec) => rec && (rec.message || rec.type))
                .map((rec, index) => {
                  const priorityGradients = {
                    high: 'from-red-500 to-orange-500',
                    medium: 'from-yellow-500 to-amber-500',
                    low: 'from-green-500 to-emerald-500',
                  };

                  return (
                    <div
                      key={index}
                      className="group p-5 border border-white/10 rounded-xl bg-white/[0.03] backdrop-blur-sm hover:bg-white/[0.06] hover:border-white/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.01] hover:-translate-y-0.5 relative overflow-hidden animate-slideUp"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {/* Priority gradient background */}
                      {rec.priority && (
                        <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${priorityGradients[rec.priority as 'high' | 'medium' | 'low']} opacity-80`} />
                      )}

                      <div className="flex items-start justify-between gap-3 relative z-10">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-3">
                            {rec.priority && (
                              <span className="text-2xl">{getPriorityIcon(rec.priority)}</span>
                            )}
                            <div className="flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-bold capitalize text-white text-base">
                                  {rec.type || 'Recommendation'}
                                </span>
                                {rec.priority && (
                                  <span
                                    className={`px-3 py-1 text-xs font-bold rounded-full border-2 ${getPriorityColor(
                                      rec.priority
                                    )}`}
                                  >
                                    {rec.priority.toUpperCase()}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-gray-300 leading-relaxed pl-11">
                            {rec.message || 'No details provided'}
                          </p>
                        </div>
                      </div>

                      {/* Hover glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    </div>
                  );
                })
            )}
            {auraData.recommendations.length > 0 &&
             auraData.recommendations.filter((rec) => rec && (rec.message || rec.type)).length === 0 && (
              <p className="text-sm text-gray-400 text-center py-8">
                The AI returned recommendations but they contain no details.
              </p>
            )}
          </div>
        </div>

        {/* Smart Schedule Section */}
        <div>
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white tracking-tight">Smart Schedule</h3>
            <p className="text-sm text-gray-400 mt-1">AI-optimized task scheduling for peak productivity</p>
          </div>
          <div className="space-y-3">
            {auraData.smart_schedule.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">
                No schedule available. Add some tasks first!
              </p>
            ) : (
              auraData.smart_schedule.map((smartTask, index) => {
                const fullTask = tasks.find((t) => t.id === smartTask.task_id);
                const taskType = fullTask?.type || smartTask.type;

                const statusColors = {
                  'do-now': 'from-purple-500 to-pink-500',
                  'schedule-later': 'from-blue-500 to-cyan-500',
                  'defer': 'from-gray-500 to-slate-500',
                  'default': 'from-purple-500 to-blue-500',
                };

                const statusGradient = statusColors[smartTask.suggested_status as keyof typeof statusColors] || statusColors.default;

                return (
                  <div
                    key={smartTask.task_id}
                    className="group p-5 border border-white/10 rounded-xl bg-white/[0.03] backdrop-blur-sm hover:bg-white/[0.06] hover:border-white/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.01] hover:-translate-y-0.5 relative overflow-hidden animate-slideUp"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-start justify-between gap-4 relative z-10">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-bold text-white text-base leading-tight">{smartTask.title}</h4>
                          <span className={`px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-r ${statusGradient} text-white shadow-lg whitespace-nowrap`}>
                            {smartTask.suggested_status.replace('-', ' ').toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed">{smartTask.reasoning}</p>
                        {fullTask && (taskType === 'admin' || taskType === 'creative' || taskType === 'meeting') && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="mt-2 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 transition-all duration-300"
                            onClick={() => handleDraftClick(fullTask)}
                          >
                            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Draft for me
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Decorative corner gradient */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/5 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>AI Co-pilot Draft</DialogTitle>
            <DialogDescription>
              Here's a draft for your task: "{selectedTask?.title}"
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={isDrafting ? 'Generating draft...' : draftContent}
            readOnly
            rows={10}
          />
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => setIsDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
