
import React, { useState } from 'react';
import { PRODUCT_DATA } from '../constants';
import { MaterialPart } from '../types';

const MaterialPanel: React.FC = () => {
  const [selectedModelId, setSelectedModelId] = useState<string>('');
  const [modelQuantity, setModelQuantity] = useState<number>(1);
  const [copyFeedback, setCopyFeedback] = useState<boolean>(false);

  const selectedModel = PRODUCT_DATA.find(m => m.id === selectedModelId);

  const handleCopyAll = () => {
    if (!selectedModel) return;
    
    // 統一組合成多行規格字串：[規格] * [總量]
    const allSpecsText = selectedModel.parts
      .map(part => `${part.specs} * ${part.baseQty * modelQuantity}`)
      .join('\n');

    navigator.clipboard.writeText(allSpecsText).then(() => {
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    });
  };

  return (
    <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 p-6 max-w-5xl mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <span className="bg-indigo-600/20 text-indigo-400 p-2 rounded-xl mr-3 border border-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </span>
          叫料軟體
        </h2>

        <div className="flex items-center bg-slate-800/50 p-2 rounded-2xl border border-slate-700/50">
          <span className="text-xs font-black text-slate-500 mr-3 px-2">型號需求數量:</span>
          <div className="flex items-center bg-slate-900 rounded-xl p-1 border border-slate-700 shadow-inner">
            <button 
              onClick={() => setModelQuantity(Math.max(1, modelQuantity - 1))} 
              className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            <input 
              type="number" 
              value={modelQuantity} 
              onChange={(e) => setModelQuantity(Number(e.target.value))}
              className="w-16 bg-transparent text-center font-black text-indigo-400 text-xl focus:outline-none"
            />
            <button 
              onClick={() => setModelQuantity(modelQuantity + 1)} 
              className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 px-1">選擇產品型號 Select Model</label>
          <select 
            value={selectedModelId}
            onChange={(e) => setSelectedModelId(e.target.value)}
            className="w-full px-6 py-5 bg-slate-800 border-2 border-slate-700 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-xl font-black text-slate-100 appearance-none shadow-xl"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236366f1'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1.5rem center', backgroundSize: '1.5em' }}
          >
            <option value="">-- 請選擇產品型號展開清單 --</option>
            {PRODUCT_DATA.map((model) => (
              <option key={model.id} value={model.id}>{model.modelName}</option>
            ))}
          </select>
        </div>

        {selectedModel ? (
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
            <div className="bg-slate-950/80 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
              <div className="bg-indigo-600/10 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[10px] text-indigo-500 font-black uppercase tracking-widest">目前選中型號</span>
                  <span className="text-xl font-black text-white">{selectedModel.modelName}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">材料總項</span>
                  <div className="text-xl font-black text-slate-400">{selectedModel.parts.length} 項</div>
                </div>
              </div>
              
              <div className="divide-y divide-slate-800">
                {selectedModel.parts.map((part) => (
                  <div key={part.id} className="grid grid-cols-1 md:grid-cols-2 group hover:bg-slate-800/40 transition-colors">
                    {/* 左方：名稱與核對 */}
                    <div className="p-5 border-b md:border-b-0 md:border-r border-slate-800/50 flex flex-col justify-center">
                      <span className="text-[10px] text-slate-600 font-black uppercase mb-1">零件名稱</span>
                      <span className="text-lg font-bold text-slate-200 group-hover:text-white transition-colors">{part.name}</span>
                      <span className="text-[10px] text-indigo-500/60 font-mono mt-1">基準量: {part.baseQty}</span>
                    </div>

                    {/* 右方：規格與計算結果 */}
                    <div className="p-5 flex items-center justify-between bg-emerald-500/0 group-hover:bg-emerald-500/5 transition-colors">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-600 font-black uppercase mb-1">計算後規格 (規格 * 總量)</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-mono font-black text-emerald-400">{part.specs}</span>
                          <span className="text-slate-500 font-mono">*</span>
                          <span className="text-2xl font-mono font-black text-indigo-400">{part.baseQty * modelQuantity}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 底部統一複製按鈕 */}
              <div className="p-6 bg-slate-900/80 border-t border-slate-800">
                <button 
                  onClick={handleCopyAll}
                  className={`w-full py-6 rounded-2xl font-black text-2xl transition-all transform active:scale-95 flex items-center justify-center gap-4 shadow-2xl ${
                    copyFeedback 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-900/40'
                  }`}
                >
                  {copyFeedback ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      已複製全部清單規格
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      統一複製所有清單規格
                    </>
                  )}
                </button>
                <p className="mt-3 text-center text-slate-500 text-xs font-bold uppercase tracking-widest">
                  點擊將一鍵複製該型號下所有零件規格內容，方便貼入下單系統
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-40 bg-slate-950/20 border-2 border-dashed border-slate-800 rounded-[3rem]">
            <div className="inline-block p-8 bg-slate-900 rounded-full mb-6 border border-slate-800 shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-indigo-500 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <p className="text-2xl font-black text-slate-500">請由上方選單選擇產品型號</p>
            <p className="text-slate-600 mt-2 font-medium">展開零件規格清單並進行統一複製</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MaterialPanel;
