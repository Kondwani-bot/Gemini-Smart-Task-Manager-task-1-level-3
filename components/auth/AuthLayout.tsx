
import React from 'react';
import { CheckCircleIcon } from '../Icons';

interface AuthLayoutProps {
  title: string;
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ title, children }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center items-center mb-6">
          <CheckCircleIcon className="w-10 h-10 text-indigo-600" />
          <h1 className="ml-3 text-3xl font-bold text-gray-800 tracking-tight">
            Gemini Task Manager
          </h1>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">{title}</h2>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;