import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorAlertProps {
  message: string;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ message }) => (
  <div className="flex items-center gap-3 p-4 bg-red-50 border-l-4 border-red-500 rounded-xl">
    <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
    <span className="text-sm font-medium text-red-700">{message}</span>
  </div>
);
