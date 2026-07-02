import React, { useState } from 'react';
import { ArrowRightLeft, History, Trash2 } from 'lucide-react';
import { NumberInput, SelectGroup } from './ui';

type Category = 'length' | 'weight' | 'temperature' | 'speed';

const UNITS = {
  length: {
    m: { name: 'Metros (m)', factor: 1 },
    km: { name: 'Quilômetros (km)', factor: 1000 },
    cm: { name: 'Centímetros (cm)', factor: 0.01 },
    mm: { name: 'Milímetros (mm)', factor: 0.001 },
    in: { name: 'Polegadas (in)', factor: 0.0254 },
    ft: { name: 'Pés (ft)', factor: 0.3048 },
    mi: { name: 'Milhas (mi)', factor: 1609.34 },
  },
  weight: {
    kg: { name: 'Quilogramas (kg)', factor: 1 },
    g: { name: 'Gramas (g)', factor: 0.001 },
    mg: { name: 'Miligramas (mg)', factor: 0.000001 },
    lb: { name: 'Libras (lb)', factor: 0.453592 },
    oz: { name: 'Onças (oz)', factor: 0.0283495 },
  },
  speed: {
    'm/s': { name: 'Metros por segundo (m/s)', factor: 1 },
    'km/h': { name: 'Quilômetros por hora (km/h)', factor: 0.277778 },
    'mph': { name: 'Milhas por hora (mph)', factor: 0.44704 },
    'knot': { name: 'Nós (knots)', factor: 0.514444 },
  }
};

export const UnitConverter: React.FC = () => {
  const [category, setCategory] = useState<Category>('length');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('km');
  const [inputValue, setInputValue] = useState(0);

  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const saveToHistory = (expr: string, res: string) => {
    setHistory(prev => [{ expr, res }, ...prev].slice(0, 10));
  };

  const handleCategoryChange = (cat: Category) => {
    setCategory(cat);
    if (cat === 'length') {
      setFromUnit('m'); setToUnit('km');
    } else if (cat === 'weight') {
      setFromUnit('kg'); setToUnit('g');
    } else if (cat === 'temperature') {
      setFromUnit('C'); setToUnit('F');
    } else if (cat === 'speed') {
      setFromUnit('km/h'); setToUnit('m/s');
    }
  };

  const calculateResult = () => {
    if (category === 'temperature') {
      let c = 0;
      if (fromUnit === 'C') c = inputValue;
      else if (fromUnit === 'F') c = (inputValue - 32) * 5/9;
      else if (fromUnit === 'K') c = inputValue - 273.15;

      if (toUnit === 'C') return c;
      if (toUnit === 'F') return (c * 9/5) + 32;
      if (toUnit === 'K') return c + 273.15;
      return 0;
    }

    const units: Record<string, { factor: number }> = UNITS[category as keyof Omit<typeof UNITS, 'temperature'>] as any;
    const fromFactor = units[fromUnit]?.factor || 1;
    const toFactor = units[toUnit]?.factor || 1;
    
    // value * fromFactor gives base unit, then / toFactor
    return (inputValue * fromFactor) / toFactor;
  };

  const result = calculateResult();

  const handleSave = () => {
    const formattedResult = Number(result.toFixed(6));
    saveToHistory(`${inputValue} ${fromUnit}`, `${formattedResult} ${toUnit}`);
  };

  const categoriesMap: Record<Category, string> = {
    length: 'Comprimento / Distância',
    weight: 'Peso e Massa',
    temperature: 'Temperatura',
    speed: 'Velocidade'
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
            Conversor de Unidades
          </h2>

          <div className="flex gap-4 mb-8 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-slate-700">
            {(Object.keys(categoriesMap) as Category[]).map((c) => (
              <button
                key={c}
                onClick={() => handleCategoryChange(c)}
                className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${category === c ? 'bg-[var(--color-primary)] text-white shadow-md' : 'bg-gray-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600'}`}
              >
                {categoriesMap[c]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-6 items-end">
            <div className="space-y-4">
              <SelectGroup label="De" icon={<ArrowRightLeft size={18} />}>
                <select
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] appearance-none"
                >
                  {category === 'temperature' ? (
                    <>
                      <option value="C">Celsius (°C)</option>
                      <option value="F">Fahrenheit (°F)</option>
                      <option value="K">Kelvin (K)</option>
                    </>
                  ) : (
                    Object.entries(UNITS[category as keyof typeof UNITS]).map(([k, v]) => (
                      <option key={k} value={k}>{v.name}</option>
                    ))
                  )}
                </select>
              </SelectGroup>
              
              <NumberInput
                label="Valor"
                icon={<ArrowRightLeft size={18} />}
                value={inputValue}
                name="val"
                onChange={(_, v) => setInputValue(v)}
                step={1}
              />
            </div>

            <div className="hidden md:flex flex-col items-center justify-center h-full pb-4 gap-2">
              <div className="p-3 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                <ArrowRightLeft size={24} />
              </div>
            </div>

            <div className="space-y-4">
              <SelectGroup label="Para" icon={<ArrowRightLeft size={18} />}>
                <select
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] appearance-none"
                >
                  {category === 'temperature' ? (
                    <>
                      <option value="C">Celsius (°C)</option>
                      <option value="F">Fahrenheit (°F)</option>
                      <option value="K">Kelvin (K)</option>
                    </>
                  ) : (
                    Object.entries(UNITS[category as keyof typeof UNITS]).map(([k, v]) => (
                      <option key={k} value={k}>{v.name}</option>
                    ))
                  )}
                </select>
              </SelectGroup>
              
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-sm text-slate-600 dark:text-slate-300 ml-1">Resultado</label>
                <div className="w-full px-4 py-3 bg-gray-100 dark:bg-slate-900/50 border border-transparent rounded-xl text-xl font-bold text-slate-800 dark:text-white flex justify-between items-center">
                  <span>{Number(result.toFixed(6))} {toUnit}</span>
                  <button 
                    onClick={handleSave}
                    className="text-sm font-medium text-[var(--color-primary)] hover:opacity-80 transition-opacity"
                  >
                    Salvar
                  </button>
                </div>
              </div>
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
