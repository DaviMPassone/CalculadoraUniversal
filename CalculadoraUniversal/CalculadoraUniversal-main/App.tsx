import React, { useState, useEffect } from 'react';
import { Settings, Moon, Sun, Calculator, CheckCircle2, Palette, Banknote, Scale, Clock, Percent, Calculator as CalcIcon, Receipt, Dices, Menu, X } from 'lucide-react';
import { LoanCalculator } from './components/LoanCalculator';
import { StandardCalculator } from './components/StandardCalculator';
import { UnitConverter } from './components/UnitConverter';
import { TimeCalculator } from './components/TimeCalculator';
import { PercentageCalculator } from './components/PercentageCalculator';
import { TaxCalculator } from './components/TaxCalculator';
import { ProbabilityCalculator } from './components/ProbabilityCalculator';

// --- Utils ---
const adjustColor = (hex: string, percent: number) => {
  hex = hex.replace(/^#/, '');
  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);

  r = Math.floor(r * (1 + percent / 100));
  g = Math.floor(g * (1 + percent / 100));
  b = Math.floor(b * (1 + percent / 100));

  r = r < 255 ? r : 255;
  g = g < 255 ? g : 255;
  b = b < 255 ? b : 255;

  const rr = (r.toString(16).length === 1 ? "0" : "") + r.toString(16);
  const gg = (g.toString(16).length === 1 ? "0" : "") + g.toString(16);
  const bb = (b.toString(16).length === 1 ? "0" : "") + b.toString(16);

  return `#${rr}${gg}${bb}`;
};

const lightenColor = (hex: string, factor: number = 0.9) => {
  hex = hex.replace(/^#/, '');
  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);

  r = Math.floor(r + (255 - r) * factor);
  g = Math.floor(g + (255 - g) * factor);
  b = Math.floor(b + (255 - b) * factor);

  const rr = (r.toString(16).length === 1 ? "0" : "") + r.toString(16);
  const gg = (g.toString(16).length === 1 ? "0" : "") + g.toString(16);
  const bb = (b.toString(16).length === 1 ? "0" : "") + b.toString(16);
  
  return `#${rr}${gg}${bb}`;
};

const PRESETS = {
  BLUE: '#4F46E5',
  GREEN: '#059669',
  ORANGE: '#EA580C',
};

type AppTab = 'loan' | 'standard' | 'unit' | 'time' | 'percent' | 'tax' | 'probability';

const TABS: { id: AppTab; label: string; icon: React.ReactNode }[] = [
  { id: 'standard', label: 'Comum / Científica', icon: <CalcIcon size={18} /> },
  { id: 'unit', label: 'Conversor de Unidades', icon: <Scale size={18} /> },
  { id: 'time', label: 'Calculadora de Tempo', icon: <Clock size={18} /> },
  { id: 'percent', label: 'Porcentagem', icon: <Percent size={18} /> },
  { id: 'tax', label: 'Imposto / Desconto', icon: <Receipt size={18} /> },
  { id: 'loan', label: 'Empréstimos', icon: <Banknote size={18} /> },
  { id: 'probability', label: 'Probabilidade', icon: <Dices size={18} /> },
];

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [accentColor, setAccentColor] = useState<string>(PRESETS.BLUE);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>('standard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => window.innerWidth >= 1024);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    const primary = accentColor;
    const primaryHover = adjustColor(accentColor, -10);
    const primaryLight = lightenColor(accentColor, 0.9);
    
    root.style.setProperty('--color-primary', primary);
    root.style.setProperty('--color-primary-hover', primaryHover);
    root.style.setProperty('--color-primary-light', primaryLight);
  }, [accentColor]);

  // Fechar sidebar no mobile ao trocar de rota
  const handleTabChange = (tabId: AppTab) => {
    setActiveTab(tabId);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex transition-colors duration-300 bg-gray-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans selection:bg-gray-200 dark:selection:bg-gray-700"
      style={{ '--color-primary': accentColor } as React.CSSProperties}
    >
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[var(--color-primary)] to-transparent opacity-10 dark:opacity-20 pointer-events-none z-0"></div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-[40] bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed lg:relative inset-y-0 left-0 z-[45] bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 shadow-xl lg:shadow-none transition-all duration-300 ease-in-out flex flex-col flex-shrink-0 ${isSidebarOpen ? 'translate-x-0 w-72' : '-translate-x-full w-72 lg:translate-x-0 lg:w-0 lg:overflow-hidden lg:border-r-0'}`}
      >
        <div className="w-72 flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center p-2 rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                <Calculator size={24} />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Calculadora<span className="text-[var(--color-primary)]"> Universal</span>
              </h1>
            </div>
            <button 
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-slate-700">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-left ${
                  activeTab === tab.id
                    ? 'bg-[var(--color-primary)] text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-slate-700">
          <button
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className="w-full flex items-center justify-center gap-2 bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-3 rounded-xl transition-all hover:bg-gray-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] font-medium"
          >
            <Settings size={18} className={isSettingsOpen ? 'animate-spin-slow' : ''} />
            Aparência
          </button>
        </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        <header className={`flex items-center justify-between p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 z-30 transition-all ${isSidebarOpen ? 'lg:hidden' : ''}`}>
          <button 
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
          <div className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Calculator size={18} className="text-[var(--color-primary)]" />
            Calculadora<span className="text-[var(--color-primary)]"> Universal</span>
          </div>
          <div className="w-10"></div> {/* Spacer for centering */}
        </header>

        {isSettingsOpen && (
          <>
            <div className="fixed inset-0 z-[55] bg-black/20 backdrop-blur-sm" onClick={() => setIsSettingsOpen(false)}></div>
            <div className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:left-auto lg:top-auto lg:right-6 lg:bottom-6 z-[60] lg:w-80 p-6 rounded-t-3xl lg:rounded-3xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xl animate-in slide-in-from-bottom-10 lg:slide-in-from-right-10 duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Aparência</h3>
                <button onClick={() => setIsSettingsOpen(false)} className="text-sm font-medium text-slate-400 hover:text-slate-600">Fechar</button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 block">Tema</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setTheme('light')}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl text-sm font-medium transition-all ${theme === 'light' ? 'bg-gray-100 shadow-sm text-slate-800 border border-gray-200' : 'bg-transparent border border-gray-200 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      <Sun size={18} /> Claro
                    </button>
                    <button
                      onClick={() => setTheme('dark')}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl text-sm font-medium transition-all ${theme === 'dark' ? 'bg-slate-700 shadow-sm text-white border border-slate-600' : 'bg-transparent border border-gray-200 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      <Moon size={18} /> Escuro
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 block">Cor de Destaque</label>
                  <div className="grid grid-cols-4 gap-3">
                    {Object.values(PRESETS).map((color) => (
                      <button
                        key={color}
                        onClick={() => setAccentColor(color)}
                        className={`w-full h-12 rounded-xl border-2 flex items-center justify-center transition-all ${accentColor.toLowerCase() === color.toLowerCase() ? 'border-gray-400 dark:border-white scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                        style={{ backgroundColor: color }}
                      >
                        {accentColor.toLowerCase() === color.toLowerCase() && <CheckCircle2 size={18} className="text-white drop-shadow-md" />}
                      </button>
                    ))}
                    
                    <div className={`relative w-full h-12 rounded-xl border-2 flex items-center justify-center transition-all overflow-hidden ${!Object.values(PRESETS).includes(accentColor.toUpperCase()) ? 'border-gray-400 dark:border-white scale-105' : 'border-gray-200 dark:border-slate-700'}`}>
                      <input 
                        type="color" 
                        value={accentColor} 
                        onChange={(e) => setAccentColor(e.target.value)}
                        className="absolute inset-0 w-[150%] h-[150%] -top-[25%] -left-[25%] p-0 m-0 cursor-pointer opacity-0"
                      />
                      <div className="pointer-events-none flex items-center justify-center w-full h-full bg-gray-50 dark:bg-slate-800" style={{ backgroundColor: !Object.values(PRESETS).includes(accentColor.toUpperCase()) ? accentColor : undefined }}>
                         {!Object.values(PRESETS).includes(accentColor.toUpperCase()) ? (
                           <CheckCircle2 size={18} className="text-white drop-shadow-md" />
                         ) : (
                           <Palette size={20} className="text-slate-500 dark:text-slate-400" />
                         )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        <div className={`flex-1 p-4 md:p-8 ${activeTab === 'standard' ? 'overflow-hidden flex items-center justify-center' : 'overflow-y-auto'}`}>
          <div className={`max-w-4xl mx-auto w-full ${activeTab === 'standard' ? '' : 'pt-4 pb-20'}`}>
            {activeTab !== 'standard' && (
              <header className="mb-10 text-center lg:text-left">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
                  {TABS.find(t => t.id === activeTab)?.label}
                </h2>
              </header>
            )}

            {/* Tab Content */}
            {activeTab === 'loan' && <LoanCalculator />}
            {activeTab === 'standard' && <StandardCalculator />}
            {activeTab === 'unit' && <UnitConverter />}
            {activeTab === 'time' && <TimeCalculator />}
            {activeTab === 'percent' && <PercentageCalculator />}
            {activeTab === 'tax' && <TaxCalculator />}
            {activeTab === 'probability' && <ProbabilityCalculator />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
