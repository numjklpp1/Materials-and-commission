
import React, { useState } from 'react';
import { TabType } from './types';
import MaterialPanel from './components/MaterialPanel';
import CustomPanel from './components/CustomPanel';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.MATERIAL);

  return (
    <div className="min-h-screen pb-12 flex flex-col bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="bg-slate-900/50 border-b border-slate-800 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">P</div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-emerald-400">
              專業叫料與訂做管理
            </h1>
          </div>
          <div className="hidden md:block text-sm text-slate-500 font-medium">
            Version 1.0.4
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex bg-slate-900 p-1 rounded-2xl border border-slate-800 shadow-xl w-full max-w-md mx-auto">
            <button
              onClick={() => setActiveTab(TabType.MATERIAL)}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === TabType.MATERIAL
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              叫料軟體
            </button>
            <button
              onClick={() => setActiveTab(TabType.CUSTOM)}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === TabType.CUSTOM
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              訂做軟體
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 pt-4 w-full">
        {activeTab === TabType.MATERIAL ? (
          <div className="animate-in fade-in duration-500">
            <MaterialPanel />
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
            <CustomPanel />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-slate-600 text-xs">
        © 2024 工廠管理系統開發版 · 高效、簡潔、專業
      </footer>
    </div>
  );
};

export default App;
