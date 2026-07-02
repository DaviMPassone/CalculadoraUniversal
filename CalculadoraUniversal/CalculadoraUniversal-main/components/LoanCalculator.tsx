import React, { useState } from 'react';
import { InstallmentType, InterestType, LoanParams, Periodicity, CalculationResult } from '../types';
import { calculateLoan } from '../services/calculator';
import { DollarSign, Calendar, Percent, Hash, Calculator, ChevronDown, LayoutList, CalendarDays, History, Trash2 } from 'lucide-react';
import { NumberInput, InputGroup, SelectGroup, SummaryCard } from './ui';

export const LoanCalculator: React.FC = () => {
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [history, setHistory] = useState<{ params: LoanParams; result: CalculationResult }[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const [formData, setFormData] = useState<LoanParams>({
    amount: 0,
    installments: 0,
    rate: 0,
    interestType: InterestType.COMPOUND,
    installmentType: InstallmentType.PRICE,
    periodicity: Periodicity.MONTHLY,
    firstDate: new Date().toISOString().split('T')[0],
  });

  const handleInputChange = (name: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCalculate = () => {
    if (!formData.amount || !formData.installments || !formData.firstDate) {
      return; 
    }
    const res = calculateLoan(formData);
    setResult(res);
    setHistory(prev => [{ params: { ...formData }, result: res }, ...prev].slice(0, 5));
  };

  const loadHistoryItem = (item: { params: LoanParams; result: CalculationResult }) => {
    setFormData(item.params);
    setResult(item.result);
  };

  const formatCurrency = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-end mb-4">
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors ${showHistory ? 'bg-[var(--color-primary)] text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-sm border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
        >
          <History size={18} />
          Histórico
        </button>
      </div>

      <div className="flex flex-col xl:flex-row gap-6 relative items-start">
        <div className="w-full xl:flex-1">
          {/* Input Card */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-visible mb-10 transition-all">
            <div className="p-6 md:p-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800 dark:text-white">
                <span className="w-1 h-6 rounded-full bg-[var(--color-primary)]"></span>
                Simulação de Empréstimos
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <NumberInput 
                  label="Valor" 
                  icon={<DollarSign size={18} />} 
                  value={formData.amount}
                  name="amount"
                  onChange={handleInputChange}
                  step={100}
                  placeholder="0,00"
                />

                <NumberInput 
                  label="Nº de Parcelas" 
                  icon={<Hash size={18} />} 
                  value={formData.installments}
                  name="installments"
                  onChange={handleInputChange}
                  step={1}
                  isInteger
                  placeholder="0"
                />

                <NumberInput 
                  label="Taxa (%)" 
                  icon={<Percent size={18} />} 
                  value={formData.rate}
                  name="rate"
                  onChange={handleInputChange}
                  step={0.1}
                  placeholder="0,00"
                />

                <InputGroup label="1ª Parcela" icon={<Calendar size={18} />}>
                  <input
                    type="date"
                    name="firstDate"
                    defaultValue={formData.firstDate}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                    onChange={(e) => handleInputChange('firstDate', e.target.value)}
                  />
                </InputGroup>

                <SelectGroup label="Amortização" icon={<LayoutList size={18} />}>
                  <div className="relative">
                    <select
                      name="installmentType"
                      value={formData.installmentType}
                      className="w-full pl-10 pr-10 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] appearance-none transition-all"
                      onChange={(e) => handleInputChange('installmentType', e.target.value)}
                    >
                      <option value={InstallmentType.PRICE}>Price</option>
                      <option value={InstallmentType.SAC}>SAC</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </SelectGroup>

                <SelectGroup label="Juros" icon={<Percent size={18} />}>
                  <div className="relative">
                    <select
                      name="interestType"
                      value={formData.interestType}
                      className="w-full pl-10 pr-10 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] appearance-none transition-all"
                      onChange={(e) => handleInputChange('interestType', e.target.value)}
                    >
                      <option value={InterestType.COMPOUND}>Compostos</option>
                      <option value={InterestType.SIMPLE}>Simples</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </SelectGroup>

                <SelectGroup label="Período" icon={<CalendarDays size={18} />}>
                  <div className="relative">
                    <select
                      name="periodicity"
                      value={formData.periodicity}
                      className="w-full pl-10 pr-10 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] appearance-none transition-all"
                      onChange={(e) => handleInputChange('periodicity', e.target.value)}
                    >
                      <option value={Periodicity.MONTHLY}>Mensal</option>
                      <option value={Periodicity.YEARLY}>Anual</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </SelectGroup>

                <div className="flex items-end">
                  <button
                    onClick={handleCalculate}
                    className="w-full py-3 px-6 rounded-xl font-bold text-white shadow-lg shadow-[var(--color-primary)]/20 dark:shadow-none transition-all transform active:scale-95 flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)]"
                  >
                    <Calculator size={20} />
                    Calcular
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          {result && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <SummaryCard label="Total Pago" value={result.totalPaid} colorClass="text-blue-600 dark:text-blue-400" />
                <SummaryCard label="Amortizado" value={result.totalAmortization} colorClass="text-emerald-600 dark:text-emerald-400" />
                <SummaryCard label="Total em Juros" value={result.totalInterest} colorClass="text-red-600 dark:text-red-400" />
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
                   <h2 className="text-xl font-bold text-slate-800 dark:text-white">Parcelas</h2>
                   <span className="text-sm text-slate-500 bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full">{result.installments.length} x</span>
                </div>
                
                <div className="overflow-x-auto max-h-[600px] scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-slate-600">
                  <table className="w-full min-w-[700px] border-collapse text-sm">
                    <thead className="bg-gray-50 dark:bg-slate-900/50 sticky top-0 z-10 backdrop-blur-sm">
                      <tr>
                        <th className="p-4 text-center font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-xs">#</th>
                        <th className="p-4 text-center font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-xs">Vencimento</th>
                        <th className="p-4 text-right font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-xs">Parcela</th>
                        <th className="p-4 text-right font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-xs">Amortização</th>
                        <th className="p-4 text-right font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-xs">Juros</th>
                        <th className="p-4 text-right font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-xs">Saldo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                      {result.installments.map((row) => (
                        <tr 
                          key={row.number} 
                          className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <td className="p-4 text-center font-medium text-slate-400">{row.number}</td>
                          <td className="p-4 text-center text-slate-600 dark:text-slate-300">{row.date}</td>
                          <td className="p-4 text-right font-medium text-slate-800 dark:text-white">{formatCurrency(row.installmentValue)}</td>
                          <td className="p-4 text-right text-emerald-600 dark:text-emerald-400">{formatCurrency(row.amortization)}</td>
                          <td className="p-4 text-right text-red-500 dark:text-red-400">{formatCurrency(row.interest)}</td>
                          <td className="p-4 text-right text-slate-500 dark:text-slate-400">{formatCurrency(row.balance)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-50 dark:bg-slate-900/50 font-bold sticky bottom-0 z-10 border-t border-gray-200 dark:border-slate-600">
                      <tr>
                        <td colSpan={2} className="p-4 text-center text-slate-800 dark:text-white">TOTAIS</td>
                        <td className="p-4 text-right text-slate-800 dark:text-white">{formatCurrency(result.totalPaid)}</td>
                        <td className="p-4 text-right text-emerald-600 dark:text-emerald-400">{formatCurrency(result.totalAmortization)}</td>
                        <td className="p-4 text-right text-red-600 dark:text-red-400">{formatCurrency(result.totalInterest)}</td>
                        <td className="p-4"></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          )}

          {!result && (
            <div className="mt-10 flex flex-col items-center justify-center p-12 bg-white dark:bg-slate-800/50 rounded-3xl border border-dashed border-gray-300 dark:border-slate-700 text-slate-400">
              <Calculator size={48} className="mb-4 opacity-50 text-[var(--color-primary)]" />
              <p className="text-lg font-medium text-center">Preencha os dados e clique em "Calcular"<br/>para ver o cronograma.</p>
            </div>
          )}
        </div>

        {showHistory && (
          <div className="w-full xl:w-80 bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 p-6 animate-in slide-in-from-top-4 xl:slide-in-from-right-4 duration-300 flex-shrink-0">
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
                  <div 
                    key={idx} 
                    className="flex flex-col p-3 rounded-xl border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900/50 hover:bg-gray-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                    onClick={() => loadHistoryItem(item)}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{formatCurrency(item.params.amount)}</span>
                      <span className="text-xs font-medium text-slate-500 bg-gray-200 dark:bg-slate-700 px-2 py-0.5 rounded-md">{item.params.installmentType}</span>
                    </div>
                    <div className="text-xs text-slate-500 flex justify-between">
                      <span>{item.params.installments}x de {item.params.rate}%</span>
                      <span className="text-[var(--color-primary)] font-medium">Total: {formatCurrency(item.result.totalPaid)}</span>
                    </div>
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
