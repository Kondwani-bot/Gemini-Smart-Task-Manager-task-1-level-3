
import React, { useState, useCallback, useEffect } from 'react';
import { Task } from './types';
import Header from './components/Header';
import TaskItem from './components/TaskItem';
import TaskModal from './components/TaskModal';
import { PlusIcon, SparklesIcon } from './components/Icons';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import PasswordReset from './components/auth/PasswordReset';

type View = 'tasks' | 'login' | 'register' | 'reset';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>('login');

  useEffect(() => {
    if (isAuthenticated) {
      // Load tasks from local storage on initial render or login
      try {
        const storedTasks = localStorage.getItem('tasks');
        if (storedTasks) {
          setTasks(JSON.parse(storedTasks));
        }
      } catch (error) {
        console.error("Failed to load tasks from local storage", error);
      }
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      // Save tasks to local storage whenever they change
      try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
      } catch (error) {
        console.error("Failed to save tasks to local storage", error);
      }
    }
  }, [tasks, isAuthenticated]);

  const handleNavigate = (view: View) => {
    setCurrentView(view);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentView('tasks');
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('login');
    setTasks([]); // Clear tasks on logout
    localStorage.removeItem('tasks');
  };

  const handleOpenModal = useCallback((task: Task | null = null) => {
    setEditingTask(task);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingTask(null);
  }, []);

  const handleSaveTask = useCallback((taskData: Omit<Task, 'id' | 'completed'>, subtasks: string[]) => {
    if (editingTask) {
      setTasks(prevTasks =>
        prevTasks.map(t =>
          t.id === editingTask.id ? { ...editingTask, ...taskData, subtasks: subtasks.map(s => ({ id: Date.now() + Math.random(), title: s, completed: false })) } : t
        )
      );
    } else {
      const newTask: Task = {
        id: Date.now(),
        ...taskData,
        completed: false,
        subtasks: subtasks.map(s => ({ id: Date.now() + Math.random(), title: s, completed: false }))
      };
      setTasks(prevTasks => [newTask, ...prevTasks]);
    }
    handleCloseModal();
  }, [editingTask, handleCloseModal]);

  const handleToggleComplete = useCallback((taskId: number) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const handleToggleSubtaskComplete = useCallback((taskId: number, subtaskId: number) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? {
          ...task,
          subtasks: task.subtasks.map(subtask => 
            subtask.id === subtaskId ? { ...subtask, completed: !subtask.completed } : subtask
          )
        } : task
      )
    );
  }, []);

  const handleDeleteTask = useCallback((taskId: number) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  }, []);

  if (!isAuthenticated) {
    switch (currentView) {
      case 'login':
        return <Login onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
      case 'register':
        return <Register onNavigate={handleNavigate} onRegisterSuccess={handleLoginSuccess} />;
      case 'reset':
        return <PasswordReset onNavigate={handleNavigate} />;
      default:
        return <Login onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
    }
  }

  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className="bg-gray-100 min-h-screen font-sans text-gray-800">
      <Header onLogout={handleLogout} />
      <main className="max-w-3xl mx-auto p-4 md:p-6">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Pending</h2>
            {pendingTasks.length > 0 ? (
              <div className="space-y-3">
                {pendingTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onToggleSubtaskComplete={handleToggleSubtaskComplete}
                    onDelete={handleDeleteTask}
                    onEdit={() => handleOpenModal(task)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-10 px-6 bg-white rounded-lg shadow-sm">
                <SparklesIcon className="w-12 h-12 mx-auto text-gray-400" />
                <p className="mt-4 text-gray-500">All clear! Add a new task to get started.</p>
              </div>
            )}
          </div>

          {completedTasks.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-700 mb-4">Completed</h2>
              <div className="space-y-3">
                {completedTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onToggleSubtaskComplete={handleToggleSubtaskComplete}
                    onDelete={handleDeleteTask}
                    onEdit={() => handleOpenModal(task)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <button
        onClick={() => handleOpenModal()}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-4 shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        aria-label="Add new task"
      >
        <PlusIcon className="w-8 h-8" />
      </button>

      {isModalOpen && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
          task={editingTask}
        />
      )}
    </div>
  );
};

export default App;