
import React, { useState, useEffect, useMemo } from 'react';
import { scenarios } from '../data/scenarios';
import { Icons } from '../constants';
import { TRIPO, ScenarioChoice, ResponseType } from '../types';

interface TrainingModeProps {
  onBack: () => void;
}

// Configuration for External Metaverse Link
const METAVERSE_URL = "https://seeulair.com/space/x6ytpvxf?lang=en";

const ResponseTypeTag: React.FC<{ type: ResponseType }> = ({ type }) => {
  const config = {
    emotion: { label: '情緒回應', color: 'text-amber-400 border-amber-400/30 bg-amber-400/10' },
    verify: { label: '查證回應', color: 'text-teal-400 border-teal-400/30 bg-teal-400/10' },
    stoploss: { label: '停損回應', color: 'text-blue-400 border-blue-400/30 bg-blue-400/10' },
    help: { label: '求助回應', color: 'text-indigo-400 border-indigo-400/30 bg-indigo-400/10' },
    compliance: { label: '順從回應', color: 'text-red-400 border-red-400/30 bg-red-400/10' },
    neutral: { label: '一般回應', color: 'text-slate-400 border-slate-400/30 bg-slate-400/10' },
  }[type];

  return (
    <span className={`px-2 py-0.5 text-[10px] font-bold rounded border ${config.color} shrink-0`}>
      {config.label}
    </span>
  );
};

const TripoGrid: React.FC<{ tripo: TRIPO }> = ({ tripo }) => {
  const fields = [
    { key: 't', label: 'T (Task)', desc: '對方要你做什麼' },
    { key: 'r', label: 'R (Role)', desc: '對方扮演的角色' },
    { key: 'i', label: 'I (Input)', desc: '對方引用的線索' },
    { key: 'p', label: 'P (Process)', desc: '心理推進路徑' },
    { key: 'o', label: 'O (Output)', desc: '對方的目的' },
  ];

  return (
    <div className="grid grid-cols-1 gap-2">
      {fields.map(f => {
        const val = tripo[f.key as keyof TRIPO];
        return (
          <div key={f.key} className={`p-2 rounded border transition-all duration-500 ${val ? 'bg-slate-800/80 border-teal-500/30' : 'bg-slate-900/40 border-slate-700/30'}`}>
            <div className="flex justify-between items-center mb-1">
              <span className={`text-[10px] font-bold uppercase tracking-wider ${val ? 'text-teal-400' : 'text-slate-600'}`}>
                {f.label}
              </span>
            </div>
            {val ? (
              <div className="text-xs text-slate-200 animate-fade-in">{val}</div>
            ) : (
              <div className="text-[10px] text-slate-600 italic">待分析...</div>
            )}
          </div>
        )
      })}
    </div>
  );
};

// --- Mock Content for Blocked Sites (Reader View) ---
const MockArticleReader: React.FC = () => {
  return (
    <div className="bg-white text-slate-800 p-6 overflow-y-auto h-full font-sans leading-relaxed">
      <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded mb-4 inline-block">
        聯合新聞網 UDN
      </span>
      <h1 className="text-2xl font-black mb-4 text-slate-900 tracking-tight">
        退休師遭假檢警詐騙98萬 警銀聯手保住老本
      </h1>
      <div className="flex items-center gap-2 text-xs text-slate-400 mb-6 pb-6 border-b border-slate-100">
        <span>記者曾增勳／桃園即時報導</span>
        <span>•</span>
        <span>2024-06-18 11:30</span>
      </div>
      
      <div className="space-y-6 text-base text-slate-700">
        <p>
          <span className="font-bold text-teal-600">【案例摘要】</span> 桃園市一名退休老師譚艾珍（化名）日前接獲詐騙集團假冒檢察官來電，指其帳戶涉及洗錢案，需監管帳戶資金。譚女不疑有他，依指示匯款98萬元至指定帳戶。
        </p>
        <p>
          詐騙集團食髓知味，又要她再匯款，所幸銀行行員察覺有異報警，警方趕抵勸阻，保住譚女老本。
        </p>
        
        <div className="bg-slate-50 p-4 rounded-xl border-l-4 border-teal-500 my-6">
          <h3 className="font-bold text-slate-900 mb-2">警方呼籲</h3>
          <p className="text-sm">
            檢警單位絕對不會以「監管帳戶」、「偵查不公開」為由，要求民眾操作提款機或網銀匯款。接到類似電話，請務必遵循「一聽、二掛、三查證」原則，撥打165反詐騙專線求證。
          </p>
        </div>

        <p>
          警方調查，譚女接獲自稱是台北地檢署檢察官的男子來電，對方聲稱譚女的銀行帳戶涉及一起大型洗錢案，必須將帳戶內資金提領出來，交由法院公證帳戶監管，待案件釐清後會全數歸還。
        </p>
        <p>
          由於對方語氣嚴厲，且準確說出譚女個資，譚女一時心慌，便依照指示前往銀行匯款。
        </p>
      </div>
      
      <div className="mt-12 pt-6 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-400">
          內容來源：聯合新聞網 (模擬閱讀模式)
        </p>
      </div>
    </div>
  );
};

// Internal Browser Component
const InAppBrowser: React.FC<{ url: string; title: string; onClose: () => void }> = ({ url, title, onClose }) => {
  // Check if the URL is likely to block iframes (X-Frame-Options)
  const isBlockedSite = url.includes('udn.com') || url.includes('typd.gov.tw');

  return (
    <div className="absolute inset-0 z-[60] bg-slate-100 flex flex-col animate-slide-up">
      {/* Browser Header */}
      <div className="h-14 bg-slate-900 border-b border-teal-500/30 flex items-center justify-between px-4 shrink-0 shadow-md">
        <button 
          onClick={onClose}
          className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
        >
          <Icons.ArrowRight className="w-5 h-5 rotate-180" />
          <span className="text-sm font-bold">返回</span>
        </button>
        
        <div className="flex flex-col items-center max-w-[50%]">
          <span className="text-xs font-bold text-white truncate w-full text-center">{title}</span>
          <span className="text-xs text-teal-500 flex items-center gap-1">
            <Icons.Shield className="w-3 h-3" />
            {isBlockedSite ? '閱讀模式' : '安全瀏覽模式'}
          </span>
        </div>

        <a 
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-slate-400 hover:text-teal-400 flex items-center gap-1"
        >
          <Icons.Activity className="w-3 h-3" />
          原網頁開啟
        </a>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-white relative">
        {isBlockedSite ? (
           // Render simulated reader view for blocked sites to avoid "Refused to connect"
           <MockArticleReader />
        ) : (
           // Attempt iframe for other sites
           <iframe 
             src={url} 
             title="External Content"
             className="w-full h-full border-none"
             sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
           />
        )}
      </div>
    </div>
  );
};

export const TrainingMode: React.FC<TrainingModeProps> = ({ onBack }) => {
  const scenario = scenarios[0];
  const [currentTurnIndex, setCurrentTurnIndex] = useState(0);
  const [currentTRIPO, setCurrentTRIPO] = useState<TRIPO>({ t: '', r: '', i: '', p: '', o: '' });
  const [showDebrief, setShowDebrief] = useState(false);
  const [currentRisk, setCurrentRisk] = useState(45);
  const [activeSignals, setActiveSignals] = useState<string[]>([]);
  const [expandedSignal, setExpandedSignal] = useState<string | null>(null);
  
  // In-App Browser State
  const [browserUrl, setBrowserUrl] = useState<string | null>(null);
  const [browserTitle, setBrowserTitle] = useState<string>("瀏覽器");
  
  // Feedback State
  const [feedbackState, setFeedbackState] = useState<{
    show: boolean;
    choice?: ScenarioChoice;
    prevRisk: number;
    newRisk: number;
  }>({ show: false, prevRisk: 45, newRisk: 45 });

  const currentTurn = scenario.dialogue_turns[currentTurnIndex];

  // Initialize TRIPO and Risk on mount (first turn)
  useEffect(() => {
    if (currentTurnIndex === 0) {
      if (currentTurn.system_update.tripo_update) {
         setCurrentTRIPO(prev => ({ ...prev, ...currentTurn.system_update.tripo_update }));
      }
      setActiveSignals(currentTurn.system_update.top_signals);
      setCurrentRisk(currentTurn.system_update.base_risk_score);
    }
  }, []);

  const handleChoice = (choice: ScenarioChoice) => {
    const prevRisk = currentRisk;
    // Calculate new risk based on feedback delta, clamped 0-100
    const newRisk = Math.min(100, Math.max(0, currentRisk + choice.feedback.risk_delta));
    
    // Update signals immediately for the feedback view
    if (choice.feedback.signals_added) {
      setActiveSignals(prev => Array.from(new Set([...prev, ...choice.feedback.signals_added!])));
    }

    // Show Feedback View
    setFeedbackState({
      show: true,
      choice,
      prevRisk,
      newRisk
    });
    
    setCurrentRisk(newRisk);
  };

  const handleNextTurn = () => {
    setFeedbackState({ show: false, prevRisk: currentRisk, newRisk: currentRisk });
    
    if (currentTurnIndex < scenario.dialogue_turns.length - 2) {
      const nextTurn = scenario.dialogue_turns[currentTurnIndex + 1];
      setCurrentTurnIndex(prev => prev + 1);
      
      // Update TRIPO incrementally for next turn
      if (nextTurn.system_update.tripo_update) {
        setCurrentTRIPO(prev => ({ ...prev, ...nextTurn.system_update.tripo_update }));
      }
      
      // Merge new signals from next turn base state if any
      setActiveSignals(prev => Array.from(new Set([...prev, ...nextTurn.system_update.top_signals])));
      
    } else {
      setShowDebrief(true);
    }
  };

  const handleStopLoss = () => {
      // Simulate "One Click Stop"
      alert("啟動一鍵停損：\n1. 中斷通話\n2. 啟動 165 查證\n3. 通知銀行關懷機制");
  };

  const handleReturnToMetaverse = () => {
    // Open Metaverse in In-App Browser (Iframe)
    setBrowserTitle("Seeulair 元宇宙");
    setBrowserUrl(METAVERSE_URL);
  };

  const handleOpenNews = () => {
    setBrowserTitle("聯合新聞網");
    setBrowserUrl("https://udn.com/news/story/124490/8805373");
  };

  // Render WebView if active
  if (browserUrl) {
    return (
      <InAppBrowser 
        url={browserUrl} 
        title={browserTitle}
        onClose={() => setBrowserUrl(null)} 
      />
    );
  }

  if (showDebrief) {
    return (
      <div className="h-full flex flex-col items-center justify-start p-6 animate-fade-in text-white bg-slate-900 overflow-y-auto">
        <div className="w-full max-w-sm flex flex-col items-center py-8">
            {/* Icon */}
            <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(20,184,166,0.6)] shrink-0 animate-bounce-in">
               <Icons.Shield className="w-10 h-10 text-white" />
            </div>

            {/* Title & Subtitle */}
            <h2 className="text-2xl font-bold mb-1 tracking-wider text-center">演練完成</h2>
            <p className="text-teal-400 text-xs font-bold mb-6 text-center">NPC 角色扮演完成：假檢警（權威與緊迫）</p>

            {/* Risk Score */}
            <div className="mb-8 text-center bg-slate-800/50 px-6 py-3 rounded-2xl border border-white/5">
                <span className="text-slate-400 text-[10px] font-bold uppercase block mb-1 tracking-widest">最終風險指數</span>
                <span className={`text-4xl font-black ${currentRisk > 50 ? 'text-red-500' : 'text-teal-400'} tabular-nums`}>{currentRisk}</span>
            </div>

            {/* Case Study Card */}
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-teal-500/30 backdrop-blur-md w-full mb-6 shadow-lg text-left relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-3 opacity-20">
                  <Icons.Bot className="w-24 h-24 text-teal-500 rotate-12" />
               </div>
               
               <h4 className="text-xs font-bold text-teal-400 uppercase mb-3 flex items-center gap-2 border-b border-teal-500/20 pb-2 relative z-10">
                 <Icons.Bot className="w-3 h-3" />
                 真實案例改編說明
               </h4>
               
               <p className="text-xs text-slate-300 leading-relaxed mb-4 relative z-10 font-medium">
                 本演練內容改編自公開假檢警詐騙案例，重現常見的『權威＋緊迫＋保密隔離』語境操控。你在安全環境中練習的不是記招式，而是把停損程序變成直覺：先停、再查、再求助。
               </p>

               <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700/50 mb-3 relative z-10">
                  <span className="text-[10px] font-bold text-teal-500 block mb-1">公開案例：譚艾珍遭假檢警詐騙案</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                     公開案例顯示，詐騙者假冒檢察官，利用『涉案』與『秘密辦案、不得告知』等話術，逐步引導受害者配合。譚艾珍曾匯款 98 萬，並一度準備再匯第二筆，所幸及時攔阻。真正的檢警不會要求保密，更不會指示轉帳。
                  </p>
               </div>

               <div className="flex items-center gap-2 relative z-10 mt-2">
                   <span className="text-[10px] text-slate-500 shrink-0">來源：</span>
                   <button 
                     onClick={handleOpenNews}
                     className="text-[10px] text-teal-400 underline truncate hover:text-teal-300 transition-colors cursor-pointer text-left"
                   >
                     聯合新聞網 (udn.com)
                   </button>
               </div>
            </div>

            {/* Buttons - Metaverse Integration */}
            <div className="w-full space-y-3">
                <button 
                  onClick={handleReturnToMetaverse}
                  className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.5)] active:scale-95 transition-all flex items-center justify-center gap-2 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Icons.Gamepad className="w-5 h-5" />
                  <span>任務完成：返回元宇宙</span>
                </button>

                <button 
                  onClick={onBack}
                  className="w-full py-3 bg-transparent text-slate-400 font-bold rounded-xl border border-slate-700 hover:text-white hover:border-teal-500/50 hover:bg-slate-800 transition-colors text-xs active:scale-95"
                >
                  留在此處 (回到大廳)
                </button>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col relative overflow-hidden bg-slate-900 text-slate-200 font-sans">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#14b8a6 1px, transparent 1px), linear-gradient(90deg, #14b8a6 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      {/* Header: Explainable Risk */}
      <div className="relative z-10 p-4 border-b border-white/10 bg-slate-900/90 backdrop-blur">
        <div className="flex justify-between items-start mb-3">
           <button onClick={onBack} className="p-1 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-1 group">
              <Icons.ArrowRight className="w-5 h-5 rotate-180 text-slate-400 group-hover:text-white" />
           </button>
           <div className="flex flex-col items-end">
             {/* Metaverse Badge */}
             <div className="mb-2 px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center gap-1.5">
               <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
               </span>
               <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-wider">Metaverse Linked</span>
             </div>

             <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Risk Score</span>
                <span className={`text-2xl font-black tabular-nums ${currentRisk > 80 ? 'text-red-500' : currentRisk > 50 ? 'text-amber-500' : 'text-teal-500'}`}>
                  {currentRisk}
                </span>
             </div>
           </div>
        </div>
        
        {/* Signal Chips */}
        <div className="flex flex-wrap gap-2 justify-end">
          {activeSignals.map(sig => (
            <button
              key={sig}
              onClick={() => setExpandedSignal(expandedSignal === sig ? null : sig)}
              className={`px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 transition-all
                ${expandedSignal === sig ? 'bg-teal-500 text-white ring-2 ring-teal-500/50' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}
              `}
            >
              <Icons.Activity className="w-3 h-3" />
              {sig}
            </button>
          ))}
        </div>
        {expandedSignal && (
            <div className="mt-2 text-[10px] text-teal-400 text-right animate-fade-in">
              {expandedSignal === '權威偽裝' && '利用公務機關頭銜，迫使你進入服從模式。'}
              {expandedSignal === '緊迫時間' && '刻意壓縮思考時間，讓你依靠直覺而非邏輯。'}
              {expandedSignal === '保密隔離' && '切斷你的社會支持系統，讓你孤立無援。'}
              {expandedSignal === '金流要求' && '最終目標：透過轉帳或監管名義騙取資產。'}
              {expandedSignal === '權威壓迫' && '使用命令句與威脅後果，引發恐懼反應。'}
              {expandedSignal === '恐懼訴求' && '放大違法後果，讓你為了避險而喪失判斷力。'}
            </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 relative z-10 pb-24">
        
        {/* NPC Dialogue Area */}
        <div className={`bg-slate-800/50 border border-slate-700 rounded-2xl p-5 relative overflow-hidden transition-opacity duration-500 ${feedbackState.show ? 'opacity-40 blur-sm' : 'opacity-100'}`}>
           <div className="absolute top-0 left-0 w-1 h-full bg-red-500/80 shadow-[0_0_15px_rgba(239,68,68,0.5)]"></div>
           <div className="flex items-start gap-3 mb-2">
             <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-[10px] font-bold uppercase tracking-wider rounded border border-red-500/30">
               Incoming Call
             </span>
             <span className="text-xs text-slate-400 font-mono">ID: UNKNOWN_AUTHORITY</span>
           </div>
           <p className="text-lg font-bold text-white leading-relaxed mb-4">
             "{currentTurn.npc_line}"
           </p>
           {currentTurn.narrator_line && (
             <div className="flex items-center gap-2 text-slate-400 italic text-sm border-t border-white/5 pt-3">
               <div className="w-1 h-1 rounded-full bg-slate-500"></div>
               {currentTurn.narrator_line}
             </div>
           )}
        </div>

        {/* System Side Panel (Wittgenstein Engine) */}
        <div className="bg-teal-900/20 border border-teal-500/30 rounded-2xl p-3 relative backdrop-blur-sm animate-fade-in">
           <div className="flex justify-between items-center mb-3 pb-2 border-b border-teal-500/20">
             <h3 className="text-xs font-bold text-teal-400 flex items-center gap-2 uppercase tracking-wider">
               <Icons.Bot className="w-4 h-4" />
               Wittgenstein Engine
             </h3>
             <button 
               onClick={handleStopLoss}
               className="px-3 py-1 bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/50 rounded text-[10px] font-bold transition-all flex items-center gap-1"
             >
               <Icons.AlertTriangle className="w-3 h-3" />
               一鍵停損
             </button>
           </div>

           {/* Wittgenstein Hint (Current Turn) */}
           {!feedbackState.show && (
             <div className="mb-4">
                <p className="text-xs text-teal-100 leading-relaxed font-medium border-l-2 border-teal-500 pl-3">
                  {currentTurn.system_update.wittgenstein_hint}
                </p>
             </div>
           )}

           {/* TRIPO Grid */}
           <TripoGrid tripo={currentTRIPO} />
        </div>

      </div>

      {/* Choices Area (Bottom) - Hidden when feedback is showing */}
      {!feedbackState.show && (
        <div className="p-4 bg-slate-900/90 border-t border-white/10 backdrop-blur z-20 absolute bottom-0 w-full">
           <div className="grid gap-3">
              {currentTurn.user_choices.map((choice) => (
                <button
                  key={choice.choice_id}
                  onClick={() => handleChoice(choice)}
                  className="w-full p-4 text-left rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-teal-500/50 active:scale-[0.98] transition-all group"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                       <span className="text-sm font-bold text-slate-200 group-hover:text-white">{choice.text}</span>
                       <ResponseTypeTag type={choice.responseType} />
                    </div>
                  </div>
                </button>
              ))}
           </div>
        </div>
      )}

      {/* FEEDBACK OVERLAY (Step 1-3) */}
      {feedbackState.show && feedbackState.choice && (
        <div className="absolute inset-x-0 bottom-0 top-auto z-50 bg-slate-900/95 border-t border-teal-500/50 backdrop-blur-xl rounded-t-3xl animate-slide-up shadow-[0_-10px_40px_rgba(0,0,0,0.5)] flex flex-col max-h-[70vh]">
           <div className="p-6 flex flex-col h-full overflow-y-auto">
              
              {/* Header: Feedback Summary */}
              <div className="flex items-center justify-between mb-6">
                 <div>
                    <span className="text-xs font-bold text-slate-400 block mb-1">你剛才的選擇</span>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white truncate max-w-[200px]">{feedbackState.choice.text}</h3>
                      <ResponseTypeTag type={feedbackState.choice.responseType} />
                    </div>
                 </div>
                 <div className="text-right">
                    <div className="text-[10px] font-bold text-slate-400 mb-1">RISK CHANGE</div>
                    <div className={`text-xl font-black flex items-center justify-end gap-1 ${feedbackState.newRisk < feedbackState.prevRisk ? 'text-teal-400' : 'text-red-500'}`}>
                       {feedbackState.newRisk < feedbackState.prevRisk ? <Icons.Activity className="w-4 h-4 rotate-180" /> : <Icons.Activity className="w-4 h-4" />}
                       {Math.abs(feedbackState.choice.feedback.risk_delta)}%
                    </div>
                 </div>
              </div>

              {/* Wittgenstein Feedback Card */}
              <div className="bg-slate-800/80 p-5 rounded-2xl border-l-4 border-teal-500 mb-6 shadow-lg">
                 <h4 className="text-xs font-bold text-teal-400 uppercase mb-2 flex items-center gap-2">
                   <Icons.Bot className="w-3 h-3" />
                   語境解構
                 </h4>
                 <p className="text-sm text-white leading-relaxed font-bold">
                    {feedbackState.choice.feedback.wittgenstein_hint}
                 </p>
              </div>

              {/* Action Steps Recommendation */}
              <div className="mb-8">
                 <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">系統建議下一步</h4>
                 <div className="flex gap-2">
                    <div className={`flex-1 p-2 rounded-lg text-center border ${feedbackState.choice.responseType === 'stoploss' ? 'bg-white text-slate-900 border-white' : 'bg-slate-800 text-slate-500 border-slate-700 opacity-50'}`}>
                       <span className="text-xs font-bold block">先停</span>
                    </div>
                    <div className={`flex-1 p-2 rounded-lg text-center border ${feedbackState.choice.responseType === 'verify' ? 'bg-white text-slate-900 border-white' : 'bg-slate-800 text-slate-500 border-slate-700 opacity-50'}`}>
                       <span className="text-xs font-bold block">再查</span>
                    </div>
                    <div className={`flex-1 p-2 rounded-lg text-center border ${feedbackState.choice.responseType === 'help' ? 'bg-white text-slate-900 border-white' : 'bg-slate-800 text-slate-500 border-slate-700 opacity-50'}`}>
                       <span className="text-xs font-bold block">再求助</span>
                    </div>
                 </div>
              </div>

              {/* Next Button */}
              <button 
                onClick={handleNextTurn}
                className="w-full py-4 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.4)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-auto"
              >
                進入下一輪 <Icons.ArrowRight className="w-5 h-5" />
              </button>
           </div>
        </div>
      )}

    </div>
  );
};
