import React, { useRef } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export interface NumberInputProps {
  label: string;
  icon: React.ReactNode;
  value: number;
  name: string;
  onChange: (name: string, value: number) => void;
  placeholder?: string;
  step?: number;
  isInteger?: boolean;
}

export const NumberInput: React.FC<NumberInputProps> = ({ 
  label, icon, value, name, onChange, placeholder, step = 1, isInteger = false 
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleIncrement = () => {
    const currentValue = value || 0;
    const newValue = isInteger ? currentValue + 1 : Number((currentValue + step).toFixed(2));
    onChange(name, newValue);
  };

  const handleDecrement = () => {
    const currentValue = value || 0;
    const newValue = isInteger ? currentValue - 1 : Number((currentValue - step).toFixed(2));
    if (newValue >= 0) {
      onChange(name, newValue);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="font-semibold text-sm text-slate-600 dark:text-slate-300 ml-1">{label}</label>
      <div className="relative group">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[var(--color-primary)] transition-colors pointer-events-none">
          {icon}
        </div>
        <input
          ref={inputRef}
          type="number"
          name={name}
          value={value === 0 ? '' : value}
          placeholder={placeholder}
          step={step}
          className="w-full pl-10 pr-10 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
          onChange={(e) => onChange(name, parseFloat(e.target.value) || 0)}
          onFocus={(e) => e.target.select()}
        />
        
        {/* Custom Spin Buttons */}
        <div className="absolute right-1 top-1 bottom-1 w-8 flex flex-col gap-0.5 my-1">
          <button 
            type="button"
            onClick={handleIncrement}
            className="flex-1 flex items-center justify-center bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-t-md text-slate-500 hover:text-[var(--color-primary)] transition-colors"
            tabIndex={-1}
          >
            <ChevronUp size={12} strokeWidth={3} />
          </button>
          <button 
            type="button"
            onClick={handleDecrement}
            className="flex-1 flex items-center justify-center bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-b-md text-slate-500 hover:text-[var(--color-primary)] transition-colors"
            tabIndex={-1}
          >
            <ChevronDown size={12} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};

export const InputGroup: React.FC<{ label: string; icon: React.ReactNode; children: React.ReactNode }> = ({ label, icon, children }) => (
  <div className="flex flex-col gap-2">
    <label className="font-semibold text-sm text-slate-600 dark:text-slate-300 ml-1">{label}</label>
    <div className="relative group">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[var(--color-primary)] transition-colors pointer-events-none">
        {icon}
      </div>
      {children}
    </div>
  </div>
);

export const SelectGroup: React.FC<{ label: string; icon: React.ReactNode; children: React.ReactNode }> = ({ label, icon, children }) => (
  <div className="flex flex-col gap-2">
    <label className="font-semibold text-sm text-slate-600 dark:text-slate-300 ml-1">{label}</label>
    <div className="relative group">
       <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[var(--color-primary)] transition-colors pointer-events-none">
        {icon}
      </div>
      {children}
    </div>
  </div>
);

export const SummaryCard: React.FC<{ label: string; value: number | string; colorClass: string }> = ({ label, value, colorClass }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center text-center">
    <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">{label}</span>
    <span className={`text-2xl font-bold ${colorClass}`}>
      {typeof value === 'number' ? value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : value}
    </span>
  </div>
);
