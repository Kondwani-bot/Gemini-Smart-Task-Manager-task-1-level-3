
import React, { useState } from 'react';
import AuthLayout from './AuthLayout';
import { MailIcon } from '../Icons';

type View = 'tasks' | 'login' | 'register' | 'reset';

interface PasswordResetProps {
  onNavigate: (view: View) => void;
}

const PasswordReset: React.FC<PasswordResetProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    // Mock API call
    console.log('Sending password reset link to:', email);
    // In a real app, you would make an API call here.
    setMessage('If an account with that email exists, we have sent a password reset link.');
    setEmail('');
  };

  return (
    <AuthLayout title="Reset Password">
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        {message && <p className="text-green-600 text-sm text-center">{message}</p>}

        <p className="text-center text-sm text-gray-600">
          Enter your email address and we will send you a link to reset your password.
        </p>

        <div>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
              <MailIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="block w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5"
              placeholder="Email address"
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Send Reset Link
          </button>
        </div>
      </form>

      <p className="mt-8 text-center text-sm text-gray-600">
        Remember your password?{' '}
        <button
          onClick={() => onNavigate('login')}
          className="font-medium text-indigo-600 hover:text-indigo-500"
        >
          Sign in
        </button>
      </p>
    </AuthLayout>
  );
};

export default PasswordReset;