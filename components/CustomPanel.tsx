
import React, { useState } from 'react';
import { CUSTOM_CATEGORIES } from '../constants';
import { CustomOrder } from '../types';

const CustomPanel: React.FC = () => {
  const [category, setCategory] = useState<string>('');
  const [length, setLength] = useState<string>('');
  const [depth, setDepth] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [submittedOrders, setSubmittedOrders] = useState<CustomOrder[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleClear = () => {
    setCategory('');
    setLength('');
    setDepth('');
    setPrice('');
  };

  const handleConfirm = () => {
    if (!category || !length || !depth || !price) {
      alert('請填寫完整訂做資訊！');
      return;
    }
    
    const newOrder: CustomOrder = {
      id: Date.now().toString(),
      category,
      length,
      depth,
      price,
      timestamp: new Date().toLocaleTimeString()
    };
    
    setSubmittedOrders([newOrder, ...submittedOrders]);
    handleClear();
  };

  const handleCopySpec = (order: CustomOrder) => {
    const specToCopy = `${order.length} * ${order.depth}`;
    navigator.clipboard.writeText(specToCopy).then(() => {
      setCopiedId(order.id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
      {/* 輸入區 */}
      <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-800 p-8">
        <h2 className="text-2xl font-black text-white mb-8 flex items-center">
          <span className="bg-emerald-600/20 text-emerald-400 p-3 rounded-2xl mr-4 border border-emerald-500/20 shadow-lg shadow-emerald-900/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </span>
          訂做系統
        </h2>

        <div className="space-y-6">
          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3 px-1">訂做產品類別 Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-6 py-4 bg-slate-800 border-2 border-slate-700 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-lg font-bold text-slate-200 appearance-none shadow-lg"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2310b981'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1.5rem center', backgroundSize: '1.5em' }}
            >
              <option value="">-- 請選擇訂做類別 --</option>
              {CUSTOM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3 px-1">成品長度 (mm)</label>
              <input 
                type="number"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                placeholder="長度"
                className="w-full px-6 py-4 bg-slate-800 border-2 border-slate-700 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none text-xl font-black text-slate-200 placeholder-slate-600 shadow-inner"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3 px-1">成品深度 (mm)</label>
              <input 
                type="number"
                value={depth}
                onChange={(e) => setDepth(e.target.value)}
                placeholder="深度"
                className="w-full px-6 py-4 bg-slate-800 border-2 border-slate-700 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none text-xl font-black text-slate-200 placeholder-slate-600 shadow-inner"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3 px-1">預估報價 (TWD)</label>
            <div className="relative group">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-emerald-500 font-black text-2xl group-focus-within:text-emerald-400 transition-colors">$</span>
              <input 
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                className="w-full pl-12 pr-6 py-5 bg-slate-800 border-2 border-slate-700 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none text-3xl font-black text-slate-100 placeholder-slate-700 shadow-inner"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6">
            <button 
              onClick={handleClear}
              className="py-5 px-6 border-2 border-slate-700 text-slate-400 font-black text-lg rounded-2xl hover:bg-slate-800 hover:text-slate-200 hover:border-slate-600 transition-all active:scale-95"
            >
              清除內容
            </button>
            <button 
              onClick={handleConfirm}
              className="py-5 px-6 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-lg rounded-2xl transition-all shadow-xl shadow-emerald-900/40 active:scale-95"
            >
              確認訂做紀錄
            </button>
          </div>
        </div>
      </div>

      {/* 紀錄顯示區 */}
      <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-800 p-8 flex flex-col h-[650px]">
        <h3 className="text-xl font-black text-white mb-6 flex items-center justify-between">
          <span>最近訂單清單</span>
          <span className="text-xs bg-slate-800 text-slate-500 px-3 py-1 rounded-full font-bold">歷史紀錄: {submittedOrders.length}</span>
        </h3>
        
        {submittedOrders.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-700 space-y-4">
            <div className="w-24 h-24 bg-slate-950/50 rounded-full flex items-center justify-center border border-slate-800 opacity-20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-xl font-bold opacity-30">暫無訂做記錄</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {submittedOrders.map((order) => (
              <div key={order.id} className="group bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden hover:border-emerald-500/50 transition-all shadow-lg animate-in slide-in-from-right-8 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* 左側：型號與名稱 */}
                  <div className="p-6 border-b md:border-b-0 md:border-r border-slate-800/80 bg-slate-900/40">
                    <div className="flex justify-between items-start mb-2">
                      <span className="px-3 py-1 bg-emerald-950 text-emerald-400 text-[10px] font-black rounded-lg border border-emerald-900/50 uppercase">{order.category}</span>
                      <span className="text-[10px] text-slate-600 font-mono">{order.timestamp}</span>
                    </div>
                    <p className="text-lg font-black text-white mt-1">訂製項型號: {order.category}-MOD</p>
                    <p className="text-sm font-bold text-slate-500 mt-1">金額: <span className="text-emerald-400 font-black text-lg">${Number(order.price).toLocaleString()}</span></p>
                  </div>

                  {/* 右側：規格與複製 */}
                  <div className="p-6 flex flex-col justify-between items-end bg-emerald-500/0 group-hover:bg-emerald-500/5 transition-colors">
                    <div className="w-full text-right mb-4">
                      <span className="text-[10px] text-slate-600 font-black uppercase block mb-1">訂製規格內容</span>
                      <p className="text-3xl font-mono font-black text-emerald-400 leading-none">
                        {order.length} <span className="text-slate-600 text-lg mx-1">*</span> {order.depth}
                      </p>
                    </div>

                    <button 
                      onClick={() => handleCopySpec(order)}
                      className={`px-6 py-3 rounded-xl font-black text-sm transition-all transform active:scale-90 flex items-center gap-2 shadow-xl ${
                        copiedId === order.id 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-slate-800 text-slate-300 hover:bg-emerald-600 hover:text-white'
                      }`}
                    >
                      {copiedId === order.id ? (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          規格已複製
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                          </svg>
                          僅複製規格
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomPanel;
