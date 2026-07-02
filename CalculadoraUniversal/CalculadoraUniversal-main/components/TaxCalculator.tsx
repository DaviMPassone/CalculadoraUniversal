import React, { useState } from 'react';
import { DollarSign, Percent, History, Trash2 } from 'lucide-react';

export const TaxCalculator: React.FC = () => {
  const [amount, setAmount] = useState<number>(0);
  const [taxRate, setTaxRate] = useState<number>(0);
  const [taxType, setTaxType] = useState<'add' | 'subtract'>('add');

  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const saveToHistory = (expr: string, res: string) => {
    setHistory(prev => [{ expr, res }, ...prev].slice(0, 10));
  };

  const taxAmount = amount * (taxRate / 100);
  const total = taxType === 'add' ? amount + taxAmount : amount - taxAmount;

  const handleSave = () => {
    if (!amount) return;
    const sign = taxType === 'add' ? '+' : '-';
    const formattedAmount = amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const formattedTotal = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    saveToHistory(`${formattedAmount} ${sign} ${taxRate}%`, formattedTotal);
  };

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
            Calculadora de Imposto / Desconto
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <DollarSign size={18} />
              </div>
              <input
                type="number"
                value={amount || ''}
                onChange={(e) => setAmount(Number(e.target.value))}
                placeholder="Valor Base"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>

            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Percent size={18} />
              </div>
              <input
                type="number"
                value={taxRate || ''}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                placeholder="Taxa (%)"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>
          </div>

          <div className="flex gap-4 mb-8 justify-center flex-wrap">
            <button
              onClick={() => setTaxType('add')}
              className={`px-6 py-2 rounded-xl font-medium transition-all ${taxType === 'add' ? 'bg-[var(--color-primary)] text-white shadow-md' : 'bg-gray-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600'}`}
            >
              Adicionar (+ Imposto)
            </button>
            <button
              onClick={() => setTaxType('subtract')}
              className={`px-6 py-2 rounded-xl font-medium transition-all ${taxType === 'subtract' ? 'bg-red-500 text-white shadow-md' : 'bg-gray-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600'}`}
            >
              Subtrair (- Desconto)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 bg-gray-50 dark:bg-slate-900/50 rounded-2xl border border-gray-100 dark:border-slate-700 flex flex-col items-center justify-center">
              <span className="text-sm font-medium text-slate-500 mb-1">Valor do {taxType === 'add' ? 'Imposto' : 'Desconto'}</span>
              <span className={`text-2xl font-bold ${taxType === 'add' ? 'text-red-500' : 'text-emerald-500'}`}>
                {taxAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>

            <div className="p-6 bg-gray-50 dark:bg-slate-900/50 rounded-2xl border border-gray-100 dark:border-slate-700 flex flex-col items-center text-center">
              <span className="text-sm font-medium text-slate-500 mb-1">Valor Final</span>
              <span className="text-3xl font-bold text-[var(--color-primary)] mb-4">
                {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
              {(amount > 0) && (
                <button 
                  onClick={handleSave}
                  className="py-2 px-6 rounded-xl font-bold text-slate-600 dark:text-slate-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors w-full"
                >
                  Salvar no Histórico
                </button>
              )}
            </div>
          </div>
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
                    <span className="text-xs text-slate-500 mb-1 break-all">{item.expr} =</span>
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
