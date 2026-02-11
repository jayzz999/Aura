import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Task } from '@/lib/types';

type TaskListProps = {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
};

export function TaskList({ tasks, setTasks }: TaskListProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskType, setNewTaskType] = useState<Task['type']>('deep_work');
  const [time, setTime] = useState('');

  const addTask = () => {
    if (newTaskTitle.trim() === '') return;

    const newTask: Task = {
      id: Date.now(),
      title: newTaskTitle,
      type: newTaskType,
      time: time || undefined,
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
    setNewTaskType('deep_work');
    setTime('');
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const getTaskTypeColor = (type: Task['type']) => {
    const colors = {
      deep_work: 'bg-blue-100 text-blue-800 border-blue-300',
      creative: 'bg-purple-100 text-purple-800 border-purple-300',
      admin: 'bg-gray-100 text-gray-800 border-gray-300',
      meeting: 'bg-green-100 text-green-800 border-green-300',
    };
    return colors[type];
  };

  const getTaskTypeLabel = (type: Task['type']) => {
    const labels = {
      deep_work: 'Deep Work',
      creative: 'Creative',
      admin: 'Admin',
      meeting: 'Meeting',
    };
    return labels[type];
  };

  return (
    <div className="animate-fadeIn">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 w-2 h-8 rounded-full"></span>
          Your Tasks
        </h3>
        <p className="text-sm text-gray-400 font-light">Add tasks for AI to optimize your schedule</p>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex gap-2">
            <Input
              placeholder="Task title..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              className="flex-1"
            />
            <Select
              value={newTaskType}
              onValueChange={(value: Task['type']) => setNewTaskType(value)}
            >
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="deep_work">Deep Work</SelectItem>
                <SelectItem value="creative">Creative</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="meeting">Meeting</SelectItem>
              </SelectContent>
            </Select>
            <Button type="button" onClick={addTask}>Add</Button>
          </div>
          {newTaskType === 'meeting' && (
            <Input
              placeholder="Time (e.g., 14:30)"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              className="w-full"
            />
          )}
        </div>

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="text-center py-12 bg-gradient-to-br from-white/5 to-transparent rounded-xl border border-dashed border-white/10">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-blue-500/10 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-blue-500/20" />
              </div>
              <p className="text-sm text-gray-400 font-medium">
                No tasks yet. Add your first task above!
              </p>
            </div>
          ) : (
            tasks.map((task, index) => (
              <div
                key={task.id}
                className="group relative flex items-center justify-between p-4 border border-white/10 rounded-xl bg-gradient-to-br from-white/5 to-transparent hover:from-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/10"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                <div className="flex-1 relative z-10">
                  <p className="font-semibold text-white text-base">
                    {task.title}
                    {task.time && (
                      <span className="ml-2 text-sm text-gray-400 font-normal">
                        @ {task.time}
                      </span>
                    )}
                  </p>
                  <span
                    className={`inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full border ${getTaskTypeColor(
                      task.type
                    )}`}
                  >
                    {getTaskTypeLabel(task.type)}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => removeTask(task.id)}
                  className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  Remove
                </Button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
