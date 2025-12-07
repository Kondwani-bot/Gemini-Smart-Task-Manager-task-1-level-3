
import React, { useState, useEffect, useCallback } from 'react';
import { Task } from '../types';
import { parseTaskWithGemini } from '../services/geminiService';
// FIX: Import TrashIcon to resolve "Cannot find name 'TrashIcon'" error.
import { SparklesIcon, CloseIcon, TrashIcon } from './Icons';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskData: Omit<Task, 'id' | 'completed'>, subtasks: string[]) => void;
  task: Task | null;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, task }) => {
  const [smartInput, setSmartInput] = useState('');
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [subtasks, setSubtasks] = useState<string[]>([]);
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDueDate(task.dueDate || '');
      setSubtasks(task.subtasks.map(st => st.title));
      setSmartInput('');
    } else {
      // Reset form for new task
      setTitle('');
      setDueDate('');
      setSubtasks([]);
      setSmartInput('');
    }
  }, [task, isOpen]);
  
  const handleSmartParse = useCallback(async () => {
    if (!smartInput) return;
    setIsParsing(true);
    setError(null);
    try {
      const parsedData = await parseTaskWithGemini(smartInput);
      if (parsedData) {
        setTitle(parsedData.title || '');
        setDueDate(parsedData.dueDate || '');
        setSubtasks(parsedData.subtasks || []);
      }
    } catch (err) {
      setError('Failed to parse task. Please try again.');
      console.error(err);
    } finally {
      setIsParsing(false);
    }
  }, [smartInput]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) {
        setError("Title is required.");
        return;
    }
    // FIX: Add subtasks property to satisfy the Omit<Task, 'id' | 'completed'> type for the taskData argument.
    // An empty array is sufficient as this property is overwritten in the handleSaveTask function.
    onSave({ title, dueDate: dueDate || null, subtasks: [] }, subtasks);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">{task ? 'Edit Task' : 'Add New Task'}</h2>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-800 rounded-full hover:bg-gray-100">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto">
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="smart-input" className="block text-sm font-medium text-gray-700 mb-1">
                Smart Add (using Gemini)
              </label>
              <div className="flex space-x-2">
                <input
                  id="smart-input"
                  type="text"
                  value={smartInput}
                  onChange={(e) => setSmartInput(e.target.value)}
                  placeholder="e.g., Prepare slides for Monday's meeting by Friday"
                  className="flex-grow block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={handleSmartParse}
                  disabled={isParsing || !smartInput}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed"
                >
                  {isParsing ? (
                     <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <SparklesIcon className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
            
            <hr/>

            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700">Due Date</label>
              <input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-700">Sub-tasks</h3>
              {subtasks.map((sub, index) => (
                <div key={index} className="flex items-center mt-2">
                    <input
                      type="text"
                      value={sub}
                      onChange={(e) => {
                        const newSubtasks = [...subtasks];
                        newSubtasks[index] = e.target.value;
                        setSubtasks(newSubtasks);
                      }}
                      className="flex-grow block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                     <button type="button" onClick={() => setSubtasks(subtasks.filter((_, i) => i !== index))} className="ml-2 p-1 text-red-500 hover:text-red-700">
                        <TrashIcon className="w-5 h-5"/>
                     </button>
                </div>
              ))}
              <button type="button" onClick={() => setSubtasks([...subtasks, ''])} className="mt-2 text-sm text-indigo-600 hover:text-indigo-800">
                + Add sub-task
              </button>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </div>
        </form>

        <div className="flex justify-end p-4 border-t bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Cancel
          </button>
          <button onClick={handleSubmit} type="submit" className="ml-3 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Save Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
