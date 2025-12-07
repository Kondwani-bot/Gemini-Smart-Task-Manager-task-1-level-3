
import React from 'react';
import { CheckCircleIcon } from './Icons';

interface HeaderProps {
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-3xl mx-auto px-4 py-4 md:px-6 md:py-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <CheckCircleIcon className="w-8 h-8 text-indigo-600" />
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">
            Gemini Smart Task Manager
          </h1>
        </div>
        <button
          onClick={onLogout}
          className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;