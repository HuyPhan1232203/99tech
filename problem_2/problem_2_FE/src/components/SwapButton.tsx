import React from 'react';
import { ArrowDownUp } from 'lucide-react';

interface SwapButtonProps {
  onClick: () => void;
  disabled: boolean;
}

export const SwapButton: React.FC<SwapButtonProps> = ({ onClick, disabled }) => (
  <div className="flex justify-center -my-2 relative z-10">
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="p-4 bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-110 hover:rotate-180 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      aria-label="Swap tokens"
    >
      <ArrowDownUp className="w-6 h-6" />
    </button>
  </div>
);
