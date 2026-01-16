import React from 'react';

interface AmountInputProps {
  label: string;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onMaxClick?: () => void;
  placeholder?: string;
  readOnly?: boolean;
  showMax?: boolean;
  loading?: boolean;
}

export const AmountInput: React.FC<AmountInputProps> = ({
  label,
  value,
  onChange,
  onMaxClick,
  placeholder = '0.00',
  readOnly = false,
  showMax = false,
  loading = false
}) => (
  <div className="relative">
    <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
      {label}
    </label>
    {readOnly ? (
      <div className="w-full p-5 text-3xl font-bold bg-linear-to-r from-gray-50 to-gray-100 border-2 border-gray-300 rounded-2xl text-gray-900 flex items-center min-h-[76px]">
        {loading ? (
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        ) : (
          <span className={value ? 'text-gray-900' : 'text-gray-300'}>
            {value || placeholder}
          </span>
        )}
      </div>
    ) : (
      <>
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full p-5 pr-20 text-3xl font-bold border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all placeholder-gray-300"
        />
        {showMax && onMaxClick && (
          <button
            type="button"
            onClick={onMaxClick}
            className="absolute right-4 top-[52px] px-3 py-1 text-xs font-bold text-blue-600 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors"
          >
            MAX
          </button>
        )}
      </>
    )}
  </div>
);
