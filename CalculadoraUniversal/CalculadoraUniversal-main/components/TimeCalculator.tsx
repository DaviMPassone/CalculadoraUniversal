import React, { useState } from 'react';
import { Clock, Calendar, ChevronDown, History, Trash2 } from 'lucide-react';
import { InputGroup, SelectGroup } from './ui';

export const TimeCalculator: React.FC = () => {
  const [tab, setTab] = useState<'diff' | 'add'>('diff');
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  // Diff State
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Add State
  const [baseDate, setBaseDate] = useState('');
  const [addAmount, setAddAmount] = useState<string>('');
  const [addUnit, setAddUnit] = useState<'hours' | 'days' | 'months' | 'years'>('days');

  const saveToHistory = (expr: string, res: string) => {
    setHistory(prev => [{ expr, res }, ...prev].slice(0, 10));
  };

  const calculateDiff = () => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diffTime / (1000 * 60 * 60));
    const months = (days / 30.436875).toFixed(1);
    const years = (days / 365.2425).toFixed(1);

    return { days, hours, months, years };
  };

  const calculateAdd = () => {
    if (!baseDate) return null;
    const date = new Date(baseDate);
    const amount = parseFloat(addAmount) || 0;
    
    if (addUnit === 'days') date.setDate(date.getDate() + amount);
    else if (addUnit === 'hours') date.setHours(date.getHours() + amount);
    else if (addUnit === 'months') date.setMonth(date.getMonth() + amount);
    else if (addUnit === 'years') date.setFullYear(date.getFullYear() + amount);
    
    // Formatting the output as local string
    return date.toLocaleString('pt-BR');
  };

  const handleSaveDiff = () => {
    const res = calculateDiff();
    if (res) {
      saveToHistory(`${startDate} a ${endDate}`, `${res.days} dias (${res.hours}h)`);
    }
  };

  const handleSaveAdd = () => {
    const res = calculateAdd();
    if (res) {
      saveToHistory(`${baseDate} ${parseFloat(addAmount) >= 0 ? '+' : ''} ${addAmount} ${addUnit}`, res);
    }
  };

  const diffResult = calculateDiff();
  const addResult = calculateAdd();

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-end mb-4">
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors ${showHistory ? 'bg-[var(--color-primary)] text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-sm border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
        >
          <History size={18} />
          Histórico
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 relative items-start">
        <div className="w-full bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden p-6 md:p-8 flex-1">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800 dark:text-white">
            <span className="w-1 h-6 rounded-full bg-[var(--color-primary)]"></span>
            Calculadora de Tempo
          </h2>

          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setTab('diff')}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${tab === 'diff' ? 'bg-[var(--color-primary)] text-white shadow-md' : 'bg-gray-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600'}`}
            >
              Diferença entre Datas
            </button>
            <button
              onClick={() => setTab('add')}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${tab === 'add' ? 'bg-[var(--color-primary)] text-white shadow-md' : 'bg-gray-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600'}`}
            >
              Adicionar/Subtrair
            </button>
          </div>

          {tab === 'diff' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup label="Data Inicial" icon={<Calendar size={18} />}>
                <input
                  type="datetime-local"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                />
              </InputGroup>
              
              <InputGroup label="Data Final" icon={<Calendar size={18} />}>
                <input
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                />
              </InputGroup>

              {diffResult && (
                <div className="md:col-span-2 mt-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    <div className="p-4 bg-gray-50 dark:bg-slate-900/50 rounded-2xl border border-gray-100 dark:border-slate-700 flex flex-col items-center">
                      <span className="text-xs font-medium text-slate-500 mb-1">Horas</span>
                      <span className="text-xl font-bold text-[var(--color-primary)]">{diffResult.hours}</span>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-slate-900/50 rounded-2xl border border-gray-100 dark:border-slate-700 flex flex-col items-center">
                      <span className="text-xs font-medium text-slate-500 mb-1">Dias</span>
                      <span className="text-xl font-bold text-[var(--color-primary)]">{diffResult.days}</span>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-slate-900/50 rounded-2xl border border-gray-100 dark:border-slate-700 flex flex-col items-center">
                      <span className="text-xs font-medium text-slate-500 mb-1">Meses (aprox)</span>
                      <span className="text-xl font-bold text-[var(--color-primary)]">{diffResult.months}</span>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-slate-900/50 rounded-2xl border border-gray-100 dark:border-slate-700 flex flex-col items-center">
                      <span className="text-xs font-medium text-slate-500 mb-1">Anos (aprox)</span>
                      <span className="text-xl font-bold text-[var(--color-primary)]">{diffResult.years}</span>
                    </div>
                  </div>
                  <button 
                    onClick={handleSaveDiff}
                    className="w-full py-3 px-6 rounded-xl font-bold text-slate-600 dark:text-slate-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    Salvar no Histórico
                  </button>
                </div>
              )}
              
              {!diffResult && (
                <div className="md:col-span-2 mt-4 p-6 bg-gray-50 dark:bg-slate-900/50 rounded-2xl border border-gray-100 dark:border-slate-700 flex flex-col items-center">
                   <span className="text-sm font-medium text-slate-500 mb-1">Diferença Total</span>
                   <span className="text-3xl font-bold text-gray-300 dark:text-slate-600">-</span>
                </div>
              )}
            </div>
          )}

          {tab === 'add' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup label="Data Base" icon={<Calendar size={18} />}>
                <input
                  type="datetime-local"
                  value={baseDate}
                  onChange={(e) => setBaseDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                />
              </InputGroup>
              
              <div className="flex gap-4">
                <div className="flex flex-col gap-2 flex-1">
                  <label className="font-semibold text-sm text-slate-600 dark:text-slate-300 ml-1">Valor (+ ou -)</label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Clock size={18} />
                    </div>
                    <input
                      type="text"
                      value={addAmount}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^-?\d*\.?\d*$/.test(val)) {
                          setAddAmount(val);
                        }
                      }}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-1/3 min-w-[120px]">
                  <SelectGroup label="Unidade" icon={<Clock size={18} />}>
                    <div className="relative">
                      <select
                        value={addUnit}
                        onChange={(e) => setAddUnit(e.target.value as any)}
                        className="w-full pl-10 pr-8 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] appearance-none transition-all"
                      >
                        <option value="hours">Horas</option>
                        <option value="days">Dias</option>
                        <option value="months">Meses</option>
                        <option value="years">Anos</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    </div>
                  </SelectGroup>
                </div>
              </div>

              <div className="md:col-span-2 mt-4 p-6 bg-gray-50 dark:bg-slate-900/50 rounded-2xl border border-gray-100 dark:border-slate-700 flex flex-col items-center text-center">
                <span className="text-sm font-medium text-slate-500 mb-1">Nova Data</span>
                <span className="text-3xl font-bold text-[var(--color-primary)] mb-4">
                  {addResult ? addResult : '-'}
                </span>
                {addResult && (
                  <button 
                    onClick={handleSaveAdd}
                    className="py-2 px-6 rounded-xl font-bold text-slate-600 dark:text-slate-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Salvar no Histórico
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {showHistory && (
          <div className="w-full md:w-72 bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 p-6 animate-in slide-in-from-top-4 md:slide-in-from-right-4 duration-300 flex-shrink-0">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100 dark:border-slate-700">
              <h3 className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                <History size={18} /> Histórico
              </h3>
              {history.length > 0 && (
                <button 
                  onClick={() => setHistory([])}
                  className="text-slate-400 hover:text-red-500 transition-colors p-1"
                  title="Limpar Histórico"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>
            <div className="space-y-3">
              {history.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-4">Ainda não há cálculos no histórico.</p>
              ) : (
                history.map((item, idx) => (
                  <div key={idx} className="flex flex-col p-3 rounded-xl border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900/50">
                    <span className="text-xs text-slate-500 mb-1 break-all">{item.expr}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{item.res}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
