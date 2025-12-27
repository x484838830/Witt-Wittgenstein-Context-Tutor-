import React from 'react';
import { AnalysisResult } from '../types';
import { Icons } from '../constants';

interface AnalysisResultProps {
  data: AnalysisResult;
  onReset: () => void;
}

const TripoRow: React.FC<{ label: string; value: string; isLast?: boolean; highlight?: boolean; description?: string }> = ({ label, value, isLast, highlight, description }) => (
  <div className={`p-4 ${!isLast ? 'border-b border-slate-100' : ''}`}>
    <div className="flex flex-col md:flex-row md:gap-4">
      <span className="text-xs font-bold text-teal-600 uppercase w-24 shrink-0 pt-1 tracking-wider">{label}</span>
      <div className="flex flex-col">
        <span className={`text-sm ${highlight ? 'text-red-500 font-bold' : 'text-slate-600'} leading-relaxed`}>{value}</span>
        {description && (
          <span className="text-xs text-slate-400 mt-1 font-medium">{description}</span>
        )}
      </div>
    </div>
  </div>
);

export const AnalysisResultDisplay: React.FC<AnalysisResultProps> = ({ data, onReset }) => {
  const isHighRisk = data.risk_level === 'high';
  const riskColor = isHighRisk ? 'text-red-500' : data.risk_level === 'medium' ? 'text-amber-500' : 'text-teal-500';
  const riskBg = isHighRisk ? 'bg-red-500' : data.risk_level === 'medium' ? 'bg-amber-500' : 'bg-teal-500';

  return (
    <div className="space-y-6 pb-24 animate-fade-in">
      
      {/* 1. Risk Score Card */}
      <div className="neu-flat p-6 relative overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold text-slate-500">風險語境指數</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-bold text-white uppercase ${riskBg}`}>
            {data.risk_level} Risk
          </span>
        </div>
        
        <div className="flex items-end gap-2 mb-4">
          <span className={`text-5xl font-black ${riskColor} tabular-nums`}>{data.risk_score}</span>
          <span className="text-sm text-slate-400 font-medium mb-2">/ 100</span>
        </div>

        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-4">
          <div 
            className={`h-full ${riskBg} transition-all duration-1000 ease-out`} 
            style={{ width: `${data.risk_score}%` }}
          ></div>
        </div>

        <div className="flex flex-wrap gap-2">
          {data.top_signals.map((signal, idx) => (
            <span key={idx} className="px-3 py-1.5 bg-slate-200/50 text-slate-600 text-xs font-bold rounded-lg flex items-center gap-1">
              <Icons.Activity className="w-3 h-3 text-teal-500" />
              {signal}
            </span>
          ))}
        </div>
      </div>

      {/* 2. TRIPO Breakdown Card */}
      <div className="neu-flat overflow-hidden">
        <div className="bg-gradient-to-r from-teal-50 to-transparent p-4 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Icons.Bot className="w-4 h-4 text-teal-600" />
            語境結構拆解 (TRIPO)
          </h3>
        </div>
        <div className="bg-white/60">
           <TripoRow 
             label="T (Task)" 
             value={data.tripo.t} 
             description="常見高風險指令：要求轉帳、操作網銀、提供驗證碼、下載不明 APP、點擊連結。"
           />
           <TripoRow label="R (Role)" value={data.tripo.r} />
           <TripoRow label="I (Input)" value={data.tripo.i} />
           <TripoRow label="P (Process)" value={data.tripo.p} />
           <TripoRow label="O (Output)" value={data.tripo.o} isLast highlight />
        </div>
      </div>

      {/* 3. Action Steps Card */}
      <div className="neu-flat p-5">
         <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
            <Icons.Shield className="w-4 h-4 text-teal-600" />
            行動建議
         </h3>
         <div className="grid grid-cols-1 gap-3">
            {data.action_steps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-4 bg-white/60 p-3 rounded-xl border border-white">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0
                  ${idx === 0 ? 'bg-red-100 text-red-600' : 'bg-teal-100 text-teal-600'}
                `}>
                  {idx + 1}
                </div>
                <div>
                  <div className={`text-xs font-bold uppercase mb-0.5 ${idx === 0 ? 'text-red-500' : 'text-teal-600'}`}>
                    {step.title}
                  </div>
                  <div className="text-sm font-medium text-slate-700">{step.text}</div>
                </div>
              </div>
            ))}
         </div>
      </div>

       {/* 4. Recommended Training Card */}
       <div>
         <h3 className="text-sm font-bold text-slate-400 mb-3 ml-2">推薦演練關卡</h3>
         <div className="space-y-3">
          {data.recommended_training.map((module) => (
            <div key={module.id} className="glass-card p-4 relative group cursor-pointer hover:bg-white/80 transition-all border border-transparent hover:border-teal-200">
                <div className="flex justify-between items-start mb-2">
                  <span className="px-2 py-0.5 bg-teal-100 text-teal-700 text-[10px] font-bold rounded uppercase">
                    {module.difficulty}
                  </span>
                  <Icons.ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-teal-500 transition-colors" />
                </div>
                <h4 className="text-md font-bold text-slate-800 mb-1">{module.title}</h4>
                <p className="text-xs text-slate-500">{module.goal}</p>
            </div>
          ))}
         </div>
       </div>

       {/* Footer / Meta */}
       <div className="flex justify-between items-center pt-4 border-t border-slate-200/50">
          <span className="text-[10px] text-slate-400 font-mono">{data.meta.engine_version}</span>
          <button 
            onClick={onReset}
            className="text-xs font-bold text-teal-600 flex items-center gap-1 hover:text-teal-700 py-2"
          >
            <Icons.RefreshCw className="w-3 h-3" />
            分析下一則
          </button>
       </div>

    </div>
  );
};