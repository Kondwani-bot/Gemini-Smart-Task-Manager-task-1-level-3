
import React from 'react';
import { Task } from '../types';
import { EditIcon, TrashIcon, CalendarIcon } from './Icons';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: number) => void;
  onToggleSubtaskComplete: (taskId: number, subtaskId: number) => void;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onToggleSubtaskComplete, onDelete, onEdit }) => {
  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();
  
  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm p-4 transition-all duration-300 ${task.completed ? 'opacity-60' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
            className="mt-1 h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
          />
          <div className="flex-1">
            <p className={`text-lg font-medium text-gray-900 ${task.completed ? 'line-through' : ''}`}>
              {task.title}
            </p>
            {task.dueDate && (
              <div className={`mt-1 flex items-center text-sm ${isOverdue ? 'text-red-500 font-semibold' : 'text-gray-500'}`}>
                <CalendarIcon className="w-4 h-4 mr-1.5" />
                <span>{formatDate(task.dueDate)}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
          <button onClick={() => onEdit(task)} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            <EditIcon className="w-5 h-5" />
          </button>
          <button onClick={() => onDelete(task.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
      {task.subtasks && task.subtasks.length > 0 && (
        <div className="mt-4 pl-8 border-l-2 border-gray-200 ml-2.5">
          <ul className="space-y-2">
            {task.subtasks.map(subtask => (
              <li key={subtask.id} className="flex items-center">
                <input
                  type="checkbox"
                  checked={subtask.completed}
                  onChange={() => onToggleSubtaskComplete(task.id, subtask.id)}
                  className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <span className={`ml-3 text-sm text-gray-700 ${subtask.completed ? 'line-through text-gray-500' : ''}`}>
                  {subtask.title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
