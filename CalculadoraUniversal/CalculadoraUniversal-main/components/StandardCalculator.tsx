import React, { useState } from 'react';
import { Delete, History, Trash2 } from 'lucide-react';

export const StandardCalculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const saveToHistory = (expr: string, res: string) => {
    setHistory(prev => [{ expr, res }, ...prev].slice(0, 10)); // Keep last 10
  };

  const handlePress = (val: string) => {
    if (display === 'Erro') setDisplay('0');

    if (['+', '-', '*', '/', '%'].includes(val)) {
      setExpression(display + ' ' + val + ' ');
      setDisplay('0');
      return;
    }

    if (val === '=') {
      try {
        const fullExpr = expression + display;
        if (!fullExpr) return;
        const sanitized = fullExpr.replace(/[^0-9+\-*/.%() ]/g, '');
        // eslint-disable-next-line no-new-func
        const res = new Function(`return ${sanitized}`)();
        const finalRes = String(Number(res.toFixed(8)));
        setDisplay(finalRes);
        setExpression('');
        saveToHistory(fullExpr + ' =', finalRes);
      } catch (e) {
        setDisplay('Erro');
      }
      return;
    }

    if (val === 'C') {
      setDisplay('0');
      setExpression('');
      return;
    }

    if (val === 'DEL') {
      setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
      return;
    }

    if (val === '.') {
      if (!display.includes('.')) setDisplay(display + '.');
      return;
    }

    if (val === 'sqrt') {
      const v = Math.sqrt(parseFloat(display));
      const resStr = String(v);
      setDisplay(resStr);
      saveToHistory(`√(${display}) =`, resStr);
      return;
    }

    if (val === '^2') {
      const v = Math.pow(parseFloat(display), 2);
      const resStr = String(v);
      setDisplay(resStr);
      saveToHistory(`(${display})² =`, resStr);
      return;
    }

    setDisplay(display === '0' ? val : display + val);
  };

  const btnClass = "p-2 sm:p-3 text-base sm:text-lg font-bold rounded-2xl bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors text-slate-800 dark:text-white flex items-center justify-center";
  const opClass = "p-2 sm:p-3 text-base sm:text-lg font-bold rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)] hover:opacity-80 transition-opacity flex items-center justify-center";

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col md:flex-row gap-6 relative items-start justify-center">
      <div className="w-full max-w-[280px] bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden p-4 sm:p-5 z-10">
        <div className="flex justify-between items-center mb-2 px-1">
          <span className="text-sm font-semibold text-slate-400">Padrão</span>
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className={`p-2 rounded-lg transition-colors ${showHistory ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]' : 'text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700'}`}
          >
            <History size={18} />
          </button>
        </div>
        <div className="bg-gray-50 dark:bg-slate-900 rounded-2xl p-4 mb-4 flex flex-col items-end border border-gray-200 dark:border-slate-700">
          <span className="text-slate-400 text-sm h-5">{expression}</span>
          <span className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight break-all">
            {display}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <button onClick={() => handlePress('C')} className={btnClass + " col-span-2 !bg-red-100 !text-red-600 dark:!bg-red-900/30 dark:!text-red-400"}>C</button>
          <button onClick={() => handlePress('DEL')} className={btnClass}><Delete size={20} /></button>
          <button onClick={() => handlePress('/')} className={opClass}>÷</button>

          <button onClick={() => handlePress('sqrt')} className={btnClass}>√</button>
          <button onClick={() => handlePress('^2')} className={btnClass}>x²</button>
          <button onClick={() => handlePress('%')} className={btnClass}>%</button>
          <button onClick={() => handlePress('*')} className={opClass}>×</button>

          <button onClick={() => handlePress('7')} className={btnClass}>7</button>
          <button onClick={() => handlePress('8')} className={btnClass}>8</button>
          <button onClick={() => handlePress('9')} className={btnClass}>9</button>
          <button onClick={() => handlePress('-')} className={opClass}>-</button>

          <button onClick={() => handlePress('4')} className={btnClass}>4</button>
          <button onClick={() => handlePress('5')} className={btnClass}>5</button>
          <button onClick={() => handlePress('6')} className={btnClass}>6</button>
          <button onClick={() => handlePress('+')} className={opClass}>+</button>

          <button onClick={() => handlePress('1')} className={btnClass}>1</button>
          <button onClick={() => handlePress('2')} className={btnClass}>2</button>
          <button onClick={() => handlePress('3')} className={btnClass}>3</button>
          <button onClick={() => handlePress('=')} className={opClass + " row-span-2 !bg-[var(--color-primary)] !text-white"}>=</button>

          <button onClick={() => handlePress('0')} className={btnClass + " col-span-2"}>0</button>
          <button onClick={() => handlePress('.')} className={btnClass}>.</button>
        </div>
      </div>

      {showHistory && (
        <div className="w-full md:w-64 bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 p-4 animate-in slide-in-from-top-4 md:slide-in-from-left-4 duration-300">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100 dark:border-slate-700">
            <h3 className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
              <History size={16} /> Histórico
            </h3>
            {history.length > 0 && (
              <button 
                onClick={() => setHistory([])}
                className="text-slate-400 hover:text-red-500 transition-colors p-1"
                title="Limpar Histórico"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
          <div className="space-y-4 max-h-[360px] overflow-y-auto scrollbar-thin pr-2">
            {history.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-4">Ainda não há cálculos no histórico.</p>
            ) : (
              history.map((item, idx) => (
                <div key={idx} className="flex flex-col items-end text-right p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors" onClick={() => setDisplay(item.res)}>
                  <span className="text-xs text-slate-400 mb-1">{item.expr}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{item.res}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
