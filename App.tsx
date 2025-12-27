
import React, { useState, useRef, useEffect } from 'react';
import { Icons } from './constants';
import { AnalysisResult } from './types';
import { analyzeContext } from './services/geminiService';
import { AnalysisResultDisplay } from './components/AnalysisResult';
import { TrainingMode } from './components/TrainingMode';

type ViewState = 'home' | 'chat' | 'loading' | 'result' | 'training_game';
type TabState = 'home' | 'tutor' | 'scan' | 'training' | 'profile';

const App: React.FC = () => {
  // Initialize state based on URL hash to prevent flash of wrong content
  const getInitialState = () => {
    if (typeof window !== 'undefined' && window.location.hash === '#training') {
      return { view: 'training_game' as ViewState, tab: 'training' as TabState };
    }
    return { view: 'home' as ViewState, tab: 'tutor' as TabState };
  };

  const initialState = getInitialState();
  const [currentView, setCurrentView] = useState<ViewState>(initialState.view);
  const [activeTab, setActiveTab] = useState<TabState>(initialState.tab);

  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [chatMessages, setChatMessages] = useState<{role: 'bot' | 'user', text: string}[]>([
    { role: 'bot', text: '先停一下，我來看語境。' }
  ]);
  
  // Ref for auto-scrolling chat
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Handle URL Hash Changes (Routing)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#training') {
        setActiveTab('training');
        setCurrentView('training_game');
      } else {
        // Default to tutor/home for empty hash or other hashes
        // Only switch if we are currently in training, to allow internal navigation if we add more routes later
        if (activeTab === 'training') {
           setActiveTab('tutor');
           setCurrentView('home');
        }
      }
    };

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    // Cleanup
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activeTab]);

  useEffect(() => {
    if (currentView === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, currentView]);

  const handleStartChat = (initialText: string = '') => {
    setCurrentView('chat');
    setActiveTab('tutor');
    // Clear hash to ensure we aren't in #training
    if (window.location.hash === '#training') {
       window.history.pushState(null, '', ' ');
    }

    if (initialText) {
      if (initialText === 'CALL_SCENARIO') {
         setChatMessages(prev => [...prev, { role: 'user', text: '我正在通話中，對方說我的帳戶有問題...' }]);
         setTimeout(() => startAnalysis('我正在通話中，對方說我的帳戶有問題...'), 1000);
      } else {
         setInputText(initialText);
      }
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      handleStartChat(text);
    } catch (e) {
      handleStartChat();
    }
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;
    
    const text = inputText;
    setInputText('');
    setChatMessages(prev => [...prev, { role: 'user', text }]);
    
    // Simulate thinking delay then start analysis
    setTimeout(() => {
       startAnalysis(text);
    }, 800);
  };

  const startAnalysis = async (text: string) => {
    setCurrentView('loading');
    try {
      const data = await analyzeContext(text);
      setResult(data);
      setTimeout(() => setCurrentView('result'), 2500);
    } catch (err) {
      setCurrentView('chat');
      setChatMessages(prev => [...prev, { role: 'bot', text: '抱歉，連線不穩，請再試一次。' }]);
    }
  };

  const resetFlow = () => {
    setResult(null);
    setChatMessages([{ role: 'bot', text: '先停一下，我來看語境。' }]);
    setInputText('');
    setCurrentView('home');
    setActiveTab('tutor');
    window.location.hash = '';
  };

  // Handle Navigation Click
  const handleNavClick = (tabId: TabState) => {
    if (tabId === 'training') {
      window.location.hash = 'training';
      // The hashchange event will trigger state updates
    } else {
      // Remove hash for other tabs
      if (window.location.hash === '#training') {
         window.location.hash = '';
         // The hashchange event will trigger state updates
      } else {
         // Manual update if no hash change (e.g., home -> chat)
         setActiveTab(tabId);
         if (tabId === 'tutor') setCurrentView('home');
         // Add other tab logic here if needed
      }
    }
  };

  const renderHome = () => (
    <div className="space-y-6 animate-fade-in pt-4 pb-8">
      {/* Main Action Card */}
      <div className="neu-flat p-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-teal-200">
          <Icons.Bot className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-lg font-bold text-slate-700 mb-2">貼上可疑訊息，<br/>我來幫你拆解語境</h2>
        <p className="text-xs text-slate-400 mb-6">不蒐集個資，僅用於風險判讀與訓練</p>
        
        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={handlePaste}
            className="neu-btn py-4 flex items-center justify-center gap-2 text-slate-600 font-bold hover:text-teal-600 active:scale-[0.98]"
          >
            <Icons.Paste className="w-5 h-5" />
            貼上對話文字
          </button>
          <button 
            onClick={() => handleStartChat('CALL_SCENARIO')}
            className="neu-btn py-4 flex items-center justify-center gap-2 text-slate-600 font-bold hover:text-red-500 active:scale-[0.98]"
          >
            <Icons.Phone className="w-5 h-5" />
            我正在通話中
          </button>
        </div>
      </div>

      {/* Recent Analysis Teaser */}
      <div>
        <h3 className="text-sm font-bold text-slate-400 mb-3 ml-2">最近分析</h3>
        <div className="flex gap-3 overflow-x-auto pb-4 px-2 -mx-2 no-scrollbar">
           {[
             { id: 1, risk: 'high', label: '高風險', text: '假冒檢察官要求...', date: '剛剛' },
             { id: 2, risk: 'medium', label: '中風險', text: 'Line 飆股群組...', date: '昨天' },
             { id: 3, risk: 'low', label: '低風險', text: '一般銀行信貸...', date: '3天前' },
           ].map(item => (
             <div key={item.id} className="glass-card min-w-[140px] p-3 flex flex-col justify-between gap-2 border border-white/50 active:scale-95 transition-transform cursor-pointer hover:shadow-md">
                <div className="flex justify-between items-start">
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                     item.risk === 'high' ? 'bg-red-100 text-red-500' : 
                     item.risk === 'medium' ? 'bg-amber-100 text-amber-500' : 'bg-teal-100 text-teal-500'
                   }`}>
                      <Icons.Activity className="w-4 h-4" />
                   </div>
                   <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                     item.risk === 'high' ? 'bg-red-500 text-white' : 
                     item.risk === 'medium' ? 'bg-amber-500 text-white' : 'bg-teal-500 text-white'
                   }`}>
                     {item.label}
                   </span>
                </div>
                <p className="text-xs text-slate-600 font-bold truncate mt-1">{item.text}</p>
                <p className="text-[10px] text-slate-400 text-right">{item.date}</p>
             </div>
           ))}
        </div>
      </div>

      {/* Golden Slogans Section */}
      <div className="px-1">
        <h3 className="text-sm font-bold text-slate-400 mb-3 ml-2 flex items-center gap-2">
            <Icons.Shield className="w-4 h-4" />
            語境防身金句
        </h3>
        <div className="space-y-4">
             <div className="neu-pressed p-4 relative overflow-hidden group">
                 <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-teal-500 rounded-l-lg"></div>
                 <p className="text-sm text-slate-700 font-bold leading-relaxed pl-2 tracking-wide">
                   "詐騙不是說謊，是在設計一場語言遊戲。"
                 </p>
             </div>
             <div className="neu-pressed p-4 relative overflow-hidden group">
                 <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-500 rounded-l-lg"></div>
                 <p className="text-sm text-slate-700 font-bold leading-relaxed pl-2 tracking-wide">
                   "真正的免疫，不是記住招式，是走得出語境。"
                 </p>
             </div>
             <div className="neu-pressed p-4 relative overflow-hidden group">
                 <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-500 rounded-l-lg"></div>
                 <p className="text-sm text-slate-700 font-bold leading-relaxed pl-2 tracking-wide">
                   "無間可「道」，越用越醒，越練越不怕。"
                 </p>
             </div>
        </div>
      </div>

      {/* News Section */}
      <div className="px-1">
        <h3 className="text-sm font-bold text-slate-400 mb-3 ml-2">防詐快訊</h3>
        <div className="space-y-2">
           {[
             '金管會示警：AI 生成語音詐騙案件攀升',
             '新版打詐專法今日上路，加重刑責',
             '警政署公佈「假投資」群組三大特徵',
             '收到「飆股」簡訊？銀行教你一秒識破'
           ].map((news, i) => (
               <div key={i} className="glass-card p-3 flex items-center justify-between active:scale-[0.99] transition-transform cursor-pointer hover:bg-white/80">
                  <span className="text-xs text-slate-600 font-medium truncate pr-4">{news}</span>
                  <Icons.ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
               </div>
           ))}
        </div>
      </div>
    </div>
  );

  const renderChat = () => (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in">
       <div className="flex-1 overflow-y-auto p-4 space-y-4">
         {chatMessages.map((msg, idx) => (
           <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm
                ${msg.role === 'user' 
                  ? 'bg-teal-500 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                }
              `}>
                {msg.text}
              </div>
           </div>
         ))}
         <div ref={chatEndRef} />
       </div>

       {/* Quick Chips */}
       <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
          {['這是真的嗎？', '對方要我轉帳', '要求保密'].map(chip => (
             <button 
               key={chip}
               onClick={() => { setInputText(chip); }}
               className="whitespace-nowrap px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs text-slate-500 font-bold shadow-sm active:bg-slate-100"
             >
               {chip}
             </button>
          ))}
       </div>

       {/* Input Area */}
       <div className="p-4 bg-slate-100">
         <div className="neu-pressed flex items-center p-2 pr-2 bg-slate-100">
            <input 
              type="text" 
              className="flex-1 bg-transparent border-none outline-none px-2 text-sm text-slate-700 placeholder-slate-400"
              placeholder="輸入訊息..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button 
              onClick={sendMessage}
              disabled={!inputText.trim()}
              className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-white shadow-md active:scale-95 disabled:opacity-50 disabled:active:scale-100 transition-all"
            >
               <Icons.Send className="w-5 h-5" />
            </button>
         </div>
       </div>
    </div>
  );

  const renderLoading = () => (
    <div className="flex flex-col items-center justify-center h-[60vh] animate-fade-in">
       <div className="w-24 h-24 rounded-full bg-slate-200 neu-flat flex items-center justify-center mb-8 relative">
          <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
          <div className="absolute inset-0 rounded-full border-t-4 border-teal-500 animate-spin"></div>
          <Icons.Bot className="w-10 h-10 text-teal-500" />
       </div>
       <h2 className="text-lg font-bold text-slate-700 mb-2">正在建立語境判讀</h2>
       
       <div className="space-y-4 w-64 mt-4">
          <div className="flex items-center gap-3 text-sm text-teal-600 font-bold opacity-100 transition-opacity">
             <Icons.CheckCircle className="w-4 h-4" /> 語句特徵擷取
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400 font-medium animate-pulse">
             <div className="w-4 h-4 rounded-full border-2 border-slate-300"></div> TRIPO 結構化拆解
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400 font-medium">
             <div className="w-4 h-4 rounded-full border-2 border-slate-300"></div> 風險標註與行動建議
          </div>
       </div>
    </div>
  );

  // If we are in training game mode, we render full screen game
  if (currentView === 'training_game') {
     return (
       <div className="bg-slate-900 min-h-screen font-sans flex justify-center">
         <div className="w-full max-w-md h-screen relative shadow-2xl flex flex-col">
            <TrainingMode onBack={() => { window.location.hash = ''; }} />
         </div>
       </div>
     );
  }

  return (
    <div className="bg-slate-100 min-h-screen font-sans text-slate-600 flex justify-center">
      <div className="w-full max-w-md bg-[#ecf0f3] min-h-screen relative shadow-2xl flex flex-col">
        
        {/* Header - Fixed Gradient */}
        <header className="h-16 bg-gradient-to-r from-blue-600 to-teal-400 flex items-center justify-between px-4 text-white shadow-lg z-10 shrink-0">
           <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                 <Icons.Shield className="w-5 h-5" />
              </div>
              <span className="font-bold tracking-wide text-lg">語境導師</span>
           </div>
           <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Icons.User className="w-4 h-4" />
           </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto scroll-smooth">
           <div className="px-4 pb-20 pt-6">
              {currentView === 'home' && renderHome()}
              {currentView === 'chat' && renderChat()}
              {currentView === 'loading' && renderLoading()}
              {currentView === 'result' && result && <AnalysisResultDisplay data={result} onReset={resetFlow} />}
           </div>
        </main>

        {/* Bottom Navigation */}
        <nav className="h-16 bg-[#ecf0f3] border-t border-white shadow-[0_-5px_10px_rgba(0,0,0,0.02)] flex items-center justify-around px-2 absolute bottom-0 w-full z-10">
           {[
             { id: 'home', icon: Icons.Home, label: '首頁' },
             { id: 'tutor', icon: Icons.Bot, label: '語境導師' },
             { id: 'scan', icon: Icons.Scan, label: '語境掃描' },
             { id: 'training', icon: Icons.Gamepad, label: '演練關卡' },
             { id: 'profile', icon: Icons.User, label: '我的' },
           ].map(tab => (
             <button 
               key={tab.id}
               onClick={() => handleNavClick(tab.id as TabState)}
               className={`flex flex-col items-center gap-1 p-2 transition-colors ${activeTab === tab.id ? 'text-teal-600' : 'text-slate-400'}`}
             >
                <tab.icon className="w-5 h-5" />
                <span className="text-[10px] font-bold">{tab.label}</span>
             </button>
           ))}
        </nav>

      </div>
    </div>
  );
};

export default App;
