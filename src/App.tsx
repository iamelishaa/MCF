import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Wifi, 
  WifiOff, 
  RotateCw, 
  Share2, 
  ChevronLeft, 
  Copy, 
  Check, 
  FileText, 
  FileCode, 
  Play, 
  HelpCircle, 
  Info, 
  ExternalLink, 
  AlertCircle,
  BookOpen,
  Terminal,
  ArrowRight,
  Globe,
  Share,
  Compass,
  Briefcase,
  Heart,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Cpu,
  RefreshCw,
  AppWindow,
  Activity,
  Sparkles,
  Award,
  Sliders,
  Scale,
  Search,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EXPO_FILES, ExpoFile } from './expoFilesData';

export default function App() {
  // Mobile Simulator State
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [forceError, setForceError] = useState<boolean>(false);
  const [currentSimUrl, setCurrentSimUrl] = useState<string>('https://mcfglobal.org/');
  const [simHistory, setSimHistory] = useState<string[]>(['https://mcfglobal.org/']);
  const [simViewMode, setSimViewMode] = useState<'iframe' | 'mock'>('iframe');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [showShareSheet, setShowShareSheet] = useState<boolean>(false);
  const [externalBrowserUrl, setExternalBrowserUrl] = useState<string | null>(null);
  const [nativeAppLog, setNativeAppLog] = useState<string | null>(null);
  const [appExitedMessage, setAppExitedMessage] = useState<boolean>(false);

  // Metaphysics Christ Foundation (MCF) Interactive States
  const [isSimMenuOpen, setIsSimMenuOpen] = useState<boolean>(false);
  const [faqSearchQuery, setFaqSearchQuery] = useState<string>('');
  const [faqExpandedIndex, setFaqExpandedIndex] = useState<number | null>(null);
  const [invitationCode, setInvitationCode] = useState<string>('');
  const [invitationResult, setInvitationResult] = useState<'success' | 'invalid' | 'neutral'>('neutral');
  const [nominatedName, setNominatedName] = useState<string>('');
  const [nominatedList, setNominatedList] = useState<string[]>(['Johnathan Vance', 'Clara K. Mercer']);
  const [blueprintTopic, setBlueprintTopic] = useState<'order' | 'resonance' | 'bio'>('order');
  const [consciousnessAxis, setConsciousnessAxis] = useState<number>(50); // 0 to 100 tuning slider
  const [paradigmMode, setParadigmMode] = useState<'separated' | 'axis'>('separated');

  // Push Notification Simulation States
  const [activeNotification, setActiveNotification] = useState<{
    badge: string;
    title: string;
    body: string;
    url: string;
  } | null>(null);

  // Trigger simulated push notification
  const triggerSimPushNotification = (badge: string, title: string, body: string, url: string) => {
    setActiveNotification({ badge, title, body, url });
    setNativeAppLog(`[Expo Notifications] Push notification received! (Trigger payload: "${title}")`);
    setTimeout(() => setNativeAppLog(null), 5000);
  };

  // Developer Workspace State
  const [selectedFile, setSelectedFile] = useState<ExpoFile>(EXPO_FILES[0]);
  const [copiedFile, setCopiedFile] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'explorer' | 'eas' | 'submission'>('explorer');

  // Simulate Page Loading
  const triggerSimLoading = (url: string) => {
    setIsLoading(true);
    setLoadProgress(0.1);
    
    const interval = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 0.9) {
          clearInterval(interval);
          return 0.9;
        }
        return prev + 0.2;
      });
    }, 120);

    setTimeout(() => {
      clearInterval(interval);
      setLoadProgress(1);
      setTimeout(() => {
        setIsLoading(false);
        setLoadProgress(0);
      }, 100);
    }, 600);
  };

  // Handle Sim Link Navigation
  const navigateSim = (url: string) => {
    // 1. Check custom URL schemes
    const lowerUrl = url.toLowerCase();
    if (
      lowerUrl.startsWith('tel:') ||
      lowerUrl.startsWith('mailto:') ||
      lowerUrl.startsWith('whatsapp:') ||
      lowerUrl.includes('maps.google.com')
    ) {
      setNativeAppLog(`Device Intent: Opened corresponding native app for "${url}"`);
      setTimeout(() => setNativeAppLog(null), 4000);
      return;
    }

    // 2. Check external domains
    if (!url.includes('mcfglobal.org') && !url.includes('mcf.foundation')) {
      setExternalBrowserUrl(url);
      return;
    }

    // 3. Regular Allowed Internal Domain
    setIsSimMenuOpen(false);
    setSimHistory((prev) => [...prev, url]);
    setCurrentSimUrl(url);
    triggerSimLoading(url);
  };

  // Sim Back Navigation (Simulating Android hardware back button / Swipe gesture)
  const handleSimBack = () => {
    if (simHistory.length > 1) {
      const newHistory = [...simHistory];
      newHistory.pop();
      const previousUrl = newHistory[newHistory.length - 1];
      setSimHistory(newHistory);
      setCurrentSimUrl(previousUrl);
      triggerSimLoading(previousUrl);
    } else {
      // No history: Exiting app simulation
      setAppExitedMessage(true);
      setTimeout(() => setAppExitedMessage(false), 3000);
    }
  };

  // Sim Retry Handler
  const handleSimRetry = () => {
    setForceError(false);
    triggerSimLoading(currentSimUrl);
  };

  // Sim Home Nav
  const handleSimGoHome = () => {
    setForceError(false);
    setIsSimMenuOpen(false);
    const homeUrl = 'https://mcfglobal.org/';
    setSimHistory([homeUrl]);
    setCurrentSimUrl(homeUrl);
    triggerSimLoading(homeUrl);
  };

  // Sim Pull to Refresh
  const handleSimPullRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      triggerSimLoading(currentSimUrl);
    }, 1000);
  };

  // Copy Code to Clipboard
  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopiedFile(true);
    setTimeout(() => setCopiedFile(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#2D3748] font-sans flex flex-col overflow-x-hidden antialiased selection:bg-[#3182CE]/20 selection:text-[#1A365D]">
      
      {/* Header Navigation Area (Geometric Balance Theme) */}
      <nav className="bg-[#1A365D] text-white px-8 h-16 flex items-center justify-between border-b border-white/10 shrink-0 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center shadow-inner">
            <div className="w-4 h-4 border-2 border-[#1A365D] rounded-full"></div>
          </div>
          <span className="font-bold tracking-tight text-lg uppercase">MCF Foundation Wrapper Core</span>
        </div>
        
        <div className="flex gap-6 items-center text-xs sm:text-sm font-semibold uppercase tracking-widest">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> 
            EAS Build Ready
          </span>
          <span className="opacity-60 hidden md:inline">SDK 52.0.0</span>
          <button 
            onClick={() => setActiveTab('eas')}
            className="bg-white text-[#1A365D] hover:bg-[#F4F7FA] px-4 py-1.5 rounded text-xs font-bold tracking-tight shadow transition active:scale-95"
          >
            RELEASE AAB
          </button>
        </div>
      </nav>

      {/* Main Workspace Frame */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-8 py-8 flex flex-col gap-8">
        
        {/* Core Workspace Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Device Mockup & Control Block (lg:col-span-5) */}
          <section className="lg:col-span-5 flex flex-col items-center">
            
            {/* Control Panel (Geometric Balance card layout) */}
            <div className="w-full max-w-[340px] mb-6 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] flex items-center justify-between font-mono">
                <span>SIMULATOR CONTROL UNIT</span>
                <span className="text-[#3182CE]">●</span>
              </h3>
              
              <div className="grid grid-cols-2 gap-2.5">
                {/* Network Toggle Button */}
                <button
                  onClick={() => setIsOnline(!isOnline)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-xs font-bold tracking-tight transition active:scale-95 ${
                    isOnline 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100/70' 
                      : 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100/70'
                  }`}
                  id="btn-network-toggle"
                >
                  {isOnline ? (
                    <>
                      <Wifi className="w-3.5 h-3.5" />
                      <span>Online Mode</span>
                    </>
                  ) : (
                    <>
                      <WifiOff className="w-3.5 h-3.5" />
                      <span>Offline Mode</span>
                    </>
                  )}
                </button>

                {/* HTTP Error Toggle Button */}
                <button
                  onClick={() => setForceError(!forceError)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-xs font-bold tracking-tight transition active:scale-95 ${
                    forceError 
                      ? 'bg-amber-100 border-amber-300 text-amber-800 hover:bg-amber-200' 
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                  id="btn-error-toggle"
                >
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                  <span>{forceError ? 'Reset Page' : 'Inject Error'}</span>
                </button>
              </div>

              {/* simulated pull to refresh trigger */}
              <button
                onClick={handleSimPullRefresh}
                disabled={!isOnline || forceError}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold tracking-tight transition disabled:opacity-50 disabled:cursor-not-allowed active:scale-98"
                id="btn-pull-refresh"
              >
                <RotateCw className="w-3.5 h-3.5 text-[#3182CE]" />
                <span>Trigger Pull-To-Refresh</span>
              </button>
            </div>

            {/* Push Updates Console Card */}
            <div className="w-full max-w-[340px] mb-6 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-3">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] flex items-center justify-between font-mono">
                <span>PUSH UPDATES CONSOLE</span>
                <span className="text-[#3182CE] animate-ping">●</span>
              </h3>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                Simulate Expo Push Notifications from the MCF platform. Tapping a notification will automatically route the native app's WebView straight to the target teachings or your Divinitan card.
              </p>
              
              <div className="flex flex-col gap-2">
                {/* Divinitan Preset */}
                <button
                  onClick={() => triggerSimPushNotification(
                    "✨ Nominated",
                    "You have been nominated!",
                    "An MCF Divinitan has proposed you for membership. Enter code DIVINITAN-777 to confer your title.",
                    "https://mcf.foundation/divinitan"
                  )}
                  className="w-full flex flex-col items-start p-2.5 rounded-xl border border-blue-100 bg-blue-50/30 hover:bg-blue-50 hover:border-blue-200 transition text-left active:scale-98 cursor-pointer"
                >
                  <span className="text-[8px] font-black text-blue-600 uppercase tracking-wider">✨ DIVINITAN NOMINATION</span>
                  <span className="text-[11px] font-extrabold text-slate-800 mt-0.5">Invitation Code Ready</span>
                  <p className="text-[9px] text-slate-500 mt-0.5 leading-normal line-clamp-1">Nominated by a recognized member. Tap to check status.</p>
                </button>

                {/* Paradigm Shift Preset */}
                <button
                  onClick={() => triggerSimPushNotification(
                    "📖 Teachings",
                    "The Paradigm Shift Revealed",
                    "Discover how major religions, science, and philosophy converge on a single fundamental axis.",
                    "https://mcf.foundation/paradigm"
                  )}
                  className="w-full flex flex-col items-start p-2.5 rounded-xl border border-purple-100 bg-purple-50/30 hover:bg-purple-50 hover:border-purple-200 transition text-left active:scale-98 cursor-pointer"
                >
                  <span className="text-[8px] font-black text-purple-600 uppercase tracking-wider">📖 CORE PHILOSOPHY RELEASE</span>
                  <span className="text-[11px] font-extrabold text-slate-800 mt-0.5">The Standard of Living Axis</span>
                  <p className="text-[9px] text-slate-500 mt-0.5 leading-normal line-clamp-1">Examine the ultimate foundation of human existence.</p>
                </button>
              </div>
            </div>

            {/* Simulated Smartphone Shell (High-fidelity design mockup) */}
            <div className="relative w-full max-w-[340px] h-[670px] bg-[#111] rounded-[3rem] p-3 shadow-2xl border-[6px] border-[#CBD5E0]">
              
              {/* iOS Camera Notch / Island */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-between px-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800"></span>
                <span className="w-2.5 h-1 bg-slate-800 rounded-full"></span>
              </div>

              {/* Screen Inside Mockup */}
              <div className="w-full h-full bg-white rounded-[2.2rem] overflow-hidden flex flex-col relative select-none">
                
                {/* Visual Push Notification Toast Overlay (Slide-down banner) */}
                <AnimatePresence>
                  {activeNotification && (
                    <motion.div
                      initial={{ y: -120, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -120, opacity: 0 }}
                      transition={{ type: "spring", damping: 15, stiffness: 120 }}
                      onClick={() => {
                        // Click action simulates opening the push notification
                        navigateSim(activeNotification.url);
                        setActiveNotification(null);
                      }}
                      className="absolute top-10 left-3 right-3 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-gray-100 flex gap-3 z-[100] cursor-pointer hover:bg-slate-50 transition select-none"
                    >
                      {/* App Icon Mockup */}
                      <div className="w-8 h-8 rounded-xl bg-[#1A365D] text-white flex items-center justify-center font-black text-[10px] shrink-0 shadow-inner">
                        MCF
                      </div>
                      
                      {/* Notification Meta & Content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between items-baseline">
                          <span className="text-[9px] font-black text-slate-800 uppercase tracking-wider">MCF Global</span>
                          <span className="text-[8px] text-slate-400 font-mono">now</span>
                        </div>
                        <h4 className="text-[10px] font-extrabold text-slate-900 truncate mt-0.5">{activeNotification.title}</h4>
                        <p className="text-[9px] text-slate-500 leading-normal mt-0.5 line-clamp-2">{activeNotification.body}</p>
                        <span className="text-[8px] font-black text-[#3182CE] mt-1.5 block uppercase tracking-wider">Tap to open target page →</span>
                      </div>
                      
                      {/* Close button */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveNotification(null);
                        }}
                        className="text-slate-400 hover:text-slate-600 text-sm font-bold self-start px-1"
                      >
                        ×
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* iOS Status Bar */}
                <div className="h-8 px-6 pt-2 flex items-center justify-between text-[10px] font-bold text-slate-700 shrink-0 z-40 bg-white">
                  <span>9:41</span>
                  <div className="flex gap-1.5 items-center">
                    {isOnline ? (
                      <Wifi className="w-3 h-3 text-slate-800" />
                    ) : (
                      <WifiOff className="w-3 h-3 text-rose-500" />
                    )}
                    <span className="text-[9px] font-mono">LTE</span>
                    <div className="w-4 h-2 bg-black rounded-sm p-0.5 flex items-center">
                      <div className="w-full h-full bg-white rounded-sm"></div>
                    </div>
                  </div>
                </div>

                {/* Progressive Load Bar */}
                <div className="w-full h-0.5 bg-gray-100 shrink-0 relative z-40">
                  {isLoading ? (
                    <motion.div 
                      className="h-full bg-[#3182CE]"
                      initial={{ width: 0 }}
                      animate={{ width: `${loadProgress * 100}%` }}
                      transition={{ ease: "easeInOut" }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100"></div>
                  )}
                </div>

                {/* WebView Header */}
                <header className="py-4 px-6 border-b border-gray-100 flex items-center justify-center bg-white shrink-0 z-40 relative">
                  <div className="text-sm font-black text-[#1A365D] tracking-wider font-sans text-center">MCF FOUNDATION</div>
                </header>

                {/* Simulated Content Frame */}
                <div className="flex-1 bg-white relative overflow-hidden flex flex-col">
                  
                  {/* PULL-TO-REFRESH LOADING SPINNER */}
                  <AnimatePresence>
                    {isRefreshing && (
                      <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-3 left-0 right-0 flex justify-center z-30"
                      >
                        <div className="bg-white rounded-full p-2 shadow-md border border-gray-100">
                          <RotateCw className="w-4 h-4 text-[#3182CE] animate-spin" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Offline view interceptor */}
                  {!isOnline ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6 text-center z-20"
                    >
                      <div className="w-14 h-14 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 mb-4 border border-rose-100">
                        <WifiOff className="w-6 h-6" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Network Disconnected</h4>
                      <p className="text-[11px] text-slate-500 mb-5 leading-relaxed">
                        The MCF Global wrapper intercepted a network drop. Displaying custom native error callback screen.
                      </p>
                      <button 
                        onClick={() => {
                          setIsOnline(true);
                          triggerSimLoading(currentSimUrl);
                        }}
                        className="bg-[#3182CE] hover:bg-[#2572b4] text-white text-xs font-bold py-2 px-5 rounded-lg shadow-sm transition active:scale-95"
                      >
                        Retry Connection
                      </button>
                    </motion.div>
                  ) : forceError ? (
                    /* Mock HTTP / Loading failure */
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6 text-center z-20"
                    >
                      <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 mb-4 border border-amber-100">
                        <AlertCircle className="w-6 h-6" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Navigation Intercept Error</h4>
                      <p className="text-[11px] text-slate-500 mb-5 leading-relaxed">
                        Simulating WebResourceError layout. Native handler prevented general web browser crash loop.
                      </p>
                      <div className="flex gap-2 w-full justify-center">
                        <button 
                          onClick={handleSimGoHome}
                          className="bg-gray-100 hover:bg-gray-200 text-slate-700 text-xs font-bold py-2 px-3 rounded-lg transition"
                        >
                          Go Home
                        </button>
                        <button 
                          onClick={handleSimRetry}
                          className="bg-[#3182CE] hover:bg-[#2572b4] text-white text-xs font-bold py-2 px-3 rounded-lg transition"
                        >
                          Retry Webview
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <>
                      {/* BURGER MENU DRAWER OVERLAY */}
                      <AnimatePresence>
                      {isSimMenuOpen && (
                        <motion.div
                          initial={{ x: '-100%' }}
                          animate={{ x: 0 }}
                          exit={{ x: '-100%' }}
                          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                          className="absolute inset-y-0 left-0 w-[240px] bg-[#1A365D] text-white z-50 shadow-2xl flex flex-col border-r border-white/10"
                        >
                          {/* Drawer Header */}
                          <div className="p-4 bg-[#11243F] border-b border-white/10 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-amber-400" />
                              <span className="text-[10px] font-black tracking-widest text-amber-400 uppercase">MCF Blueprint</span>
                            </div>
                            <button
                              onClick={() => setIsSimMenuOpen(false)}
                              className="w-6 h-6 hover:bg-white/10 rounded flex items-center justify-center text-white/70 hover:text-white font-bold"
                            >
                              ×
                            </button>
                          </div>

                          {/* Drawer Menu Items */}
                          <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
                            {[
                              { name: 'Home Hub', url: 'https://mcfglobal.org/', icon: Globe },
                              { name: "Creator's Blueprint", url: 'https://mcfglobal.org/blueprint', icon: Compass },
                              { name: 'Paradigm Shift', url: 'https://mcfglobal.org/paradigm', icon: Sliders },
                              { name: 'Divinitan Portal', url: 'https://mcfglobal.org/divinitan', icon: Award },
                              { name: 'Searchable FAQs', url: 'https://mcfglobal.org/faqs', icon: HelpCircle },
                              { name: 'Chapters & Groups', url: 'https://mcfglobal.org/chapters', icon: Users },
                            ].map((item) => {
                              const Icon = item.icon;
                              const isActive = currentSimUrl === item.url;
                              return (
                                <button
                                  key={item.name}
                                  onClick={() => navigateSim(item.url)}
                                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-[11px] font-bold transition-all ${
                                    isActive
                                      ? 'bg-[#3182CE] text-white shadow-xs'
                                      : 'text-blue-100 hover:bg-white/5 hover:text-white'
                                  }`}
                                >
                                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-blue-300'}`} />
                                  <span>{item.name}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Drawer Footer */}
                          <div className="p-3 bg-[#11243F] border-t border-white/10 text-center shrink-0">
                            <p className="text-[8px] text-blue-300 font-semibold tracking-wider uppercase">Metaphysics Christ</p>
                            <p className="text-[7px] text-blue-400 mt-0.5">Divine Order Alignment</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    /* Normal WebView Simulation */
                    <div className="absolute inset-0 flex flex-col bg-white overflow-hidden">
                      
                      {/* URL Indicator panel with Mode Toggle */}
                      <div className="bg-gray-50 px-3 py-1.5 border-b border-gray-100 text-[9px] flex items-center justify-between shrink-0 select-none">
                        <div className="flex items-center gap-1.5 truncate text-slate-400 font-mono select-text max-w-[155px]">
                          <Globe className="w-2.5 h-2.5 text-[#3182CE] shrink-0" />
                          <span className="truncate text-slate-600">{currentSimUrl}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => setSimViewMode('iframe')}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-bold transition-all cursor-pointer ${
                              simViewMode === 'iframe'
                                ? 'bg-[#3182CE] text-white shadow-xs'
                                : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                            }`}
                          >
                            Live (Iframe)
                          </button>
                          <button
                            onClick={() => setSimViewMode('mock')}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-bold transition-all cursor-pointer ${
                              simViewMode === 'mock'
                                ? 'bg-amber-500 text-slate-950'
                                : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                            }`}
                          >
                            Mock App
                          </button>
                        </div>
                      </div>

                      {simViewMode === 'iframe' ? (
                        <div className="flex-1 w-full h-full relative bg-white">
                          <iframe 
                            src={currentSimUrl} 
                            className="w-full h-full border-0 bg-white"
                            title="MCF Live Webview"
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Intelligent, elegant overlay reminder in case CSP blocks the iframe */}
                          <div className="absolute bottom-2 left-2 right-2 bg-slate-900/90 backdrop-blur-xs text-white p-2 rounded-lg border border-white/10 text-[8px] leading-relaxed flex items-center justify-between shadow-md">
                            <span className="text-slate-300 font-medium">
                              ⚠️ Note: If {new URL(currentSimUrl).hostname} restricts framing, tap <strong>"Mock App"</strong> for local simulation.
                            </span>
                            <button 
                              onClick={() => setSimViewMode('mock')}
                              className="bg-amber-500 text-slate-950 font-black px-1.5 py-0.5 rounded-md hover:bg-amber-600 active:scale-95 transition ml-2 shrink-0 cursor-pointer"
                            >
                              Go to Mock App
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex-1 flex flex-col overflow-y-auto">
                          {/* 1. HOMEPAGE DOCUMENT SIMULATION */}
                          {(currentSimUrl.endsWith('/') || currentSimUrl.endsWith('/home')) && (
                        <div className="flex-1 flex flex-col bg-[#F8FAFC]">
                          {/* Elegant Metaphysical Hero Banner */}
                          <div className="w-full bg-[#1A365D] text-white p-5 relative overflow-hidden shrink-0 border-b-2 border-amber-500">
                            <div className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-blue-500/10 border border-blue-400/20"></div>
                            <div className="absolute -left-12 -top-12 w-28 h-28 rounded-full bg-amber-500/5 border border-amber-400/10"></div>
                            
                            <div className="relative z-10 flex flex-col items-center text-center">
                              <Sparkles className="w-6 h-6 text-amber-400 mb-1.5 animate-pulse" />
                              <h2 className="text-xs font-black tracking-[0.15em] uppercase text-amber-400">Metaphysics Christ Foundation</h2>
                              <p className="text-[10px] text-blue-100 mt-1 max-w-[240px] leading-relaxed">
                                Unveiling the Creator’s blueprint aligned to empirical science for global transformation.
                              </p>
                              
                              <div className="mt-4 flex gap-2">
                                <button
                                  onClick={() => navigateSim('https://mcfglobal.org/blueprint')}
                                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-3 py-1.5 rounded-lg text-[9px] font-black tracking-tight shadow-sm transition active:scale-95 cursor-pointer"
                                >
                                  Explore Blueprint
                                </button>
                                <button
                                  onClick={() => navigateSim('https://mcfglobal.org/paradigm')}
                                  className="bg-white/10 hover:bg-white/15 text-white border border-white/20 px-3 py-1.5 rounded-lg text-[9px] font-black tracking-tight transition active:scale-95 cursor-pointer"
                                >
                                  Paradigm Shift
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Core Interactive Hub */}
                          <div className="p-4 space-y-4">
                            {/* Live Cosmic Clock Accent (Tethering spirituality & observable spacetime!) */}
                            <div className="bg-[#11243F] text-amber-400 p-3 rounded-xl border border-amber-500/20 flex items-center justify-between shadow-sm">
                              <div className="flex items-center gap-2">
                                <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                                <div className="flex flex-col">
                                  <span className="text-[7px] text-slate-300 font-bold uppercase tracking-wider font-mono">Universal Harmony State</span>
                                  <span className="text-[10px] font-extrabold tracking-wide">Divine Spacetime Axis</span>
                                </div>
                              </div>
                              <div className="text-right font-mono">
                                <span className="text-xs font-bold bg-[#1A365D] text-slate-100 px-2 py-0.5 rounded border border-white/5">0.0.0.0 HOST</span>
                              </div>
                            </div>

                            <p className="text-[10.5px] text-slate-600 leading-relaxed font-medium text-center px-2">
                              MCF is built on the belief that integrating the Creator’s blueprint with observable scientific principles unlocks physical, spiritual, and societal transformation.
                            </p>

                            {/* Core Teachings Bento Grid */}
                            <div className="grid grid-cols-2 gap-3">
                              <div 
                                onClick={() => navigateSim('https://mcfglobal.org/blueprint')}
                                className="bg-white p-3 rounded-xl border border-slate-200/60 hover:border-blue-300 hover:shadow-xs transition cursor-pointer flex flex-col items-center text-center group"
                              >
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-2 group-hover:scale-110 transition">
                                  <Compass className="w-4 h-4" />
                                </div>
                                <span className="text-[10px] font-extrabold text-slate-800">Creator's Blueprint</span>
                                <span className="text-[8px] text-slate-400 mt-0.5">Physical & Metaphysical</span>
                              </div>

                              <div 
                                onClick={() => navigateSim('https://mcfglobal.org/paradigm')}
                                className="bg-white p-3 rounded-xl border border-slate-200/60 hover:border-purple-300 hover:shadow-xs transition cursor-pointer flex flex-col items-center text-center group"
                              >
                                <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 mb-2 group-hover:scale-110 transition">
                                  <Sliders className="w-4 h-4" />
                                </div>
                                <span className="text-[10px] font-extrabold text-slate-800">Paradigm Shift</span>
                                <span className="text-[8px] text-slate-400 mt-0.5">The Unified Axis</span>
                              </div>

                              <div 
                                onClick={() => navigateSim('https://mcfglobal.org/divinitan')}
                                className="bg-white p-3 rounded-xl border border-slate-200/60 hover:border-amber-300 hover:shadow-xs transition cursor-pointer flex flex-col items-center text-center group col-span-2"
                              >
                                <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-1.5 group-hover:scale-110 transition">
                                  <Award className="w-4 h-4" />
                                </div>
                                <span className="text-[10px] font-extrabold text-slate-800">Become a Divinitan</span>
                                <span className="text-[8px] text-slate-400 mt-0.5">Voluntary Membership by invitation only</span>
                              </div>
                            </div>

                            {/* Standard of Living Quick Link */}
                            <div 
                              onClick={() => navigateSim('https://mcfglobal.org/faqs')}
                              className="bg-white p-3 rounded-xl border border-slate-200/60 hover:border-slate-300 cursor-pointer transition flex items-center justify-between"
                            >
                              <div className="flex items-center gap-2.5">
                                <HelpCircle className="w-4 h-4 text-[#3182CE]" />
                                <div className="flex flex-col">
                                  <span className="text-[10px] font-bold text-slate-800">Search MCF Teachings</span>
                                  <span className="text-[8px] text-slate-400">Find answers to FAQs instantly</span>
                                </div>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                            </div>

                            {/* Device Intents Section */}
                            <div className="border-t border-slate-200/60 pt-4 space-y-2">
                              <span className="text-[9px] font-black tracking-wider text-slate-400 uppercase">Contact & Communication</span>
                              <div className="grid grid-cols-2 gap-2">
                                <button 
                                  onClick={() => navigateSim('tel:+18005550190')}
                                  className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-100 bg-white hover:bg-slate-50 text-[9px] text-slate-700 font-bold transition text-left cursor-pointer"
                                >
                                  <Phone className="w-3 h-3 text-[#3182CE]" />
                                  <span>Call MCF Office</span>
                                </button>
                                <button 
                                  onClick={() => navigateSim('mailto:info@mcfglobal.org')}
                                  className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-100 bg-white hover:bg-slate-50 text-[9px] text-slate-700 font-bold transition text-left cursor-pointer"
                                >
                                  <Mail className="w-3 h-3 text-[#3182CE]" />
                                  <span>Email Seekers</span>
                                </button>
                                <button 
                                  onClick={() => navigateSim('whatsapp://send?phone=18005550190')}
                                  className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-100 bg-white hover:bg-slate-50 text-[9px] text-slate-700 font-bold transition text-left col-span-2 justify-center cursor-pointer"
                                >
                                  <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                                  <span className="text-emerald-700">Chat via WhatsApp Direct</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 2. THE CREATOR'S BLUEPRINT PAGE */}
                      {currentSimUrl.endsWith('/blueprint') && (
                        <div className="p-4 flex-1 flex flex-col bg-white overflow-y-auto">
                          <div className="flex items-center gap-2 mb-2 shrink-0">
                            <Compass className="w-4 h-4 text-blue-600" />
                            <h3 className="text-xs font-black text-[#1A365D] uppercase tracking-wider">The Creator's Blueprint</h3>
                          </div>
                          
                          <p className="text-[10px] text-slate-500 leading-relaxed mb-4 shrink-0">
                            Every aspect of physical creation aligns precisely to a metaphysical signature of order. Tune the slider below to see how science and metaphysical principles synchronize!
                          </p>

                          {/* Scientific Alignment Interactive Selector */}
                          <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl mb-4 shrink-0">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[8px] font-black text-slate-400 uppercase font-mono">Consciousness Axis Tuning</span>
                              <span className="text-[9px] font-bold text-blue-600 font-mono">{consciousnessAxis}%</span>
                            </div>
                            
                            <input 
                              type="range"
                              min="0"
                              max="100"
                              value={consciousnessAxis}
                              onChange={(e) => setConsciousnessAxis(Number(e.target.value))}
                              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 mb-2"
                            />

                            <div className="bg-white p-2.5 rounded-lg border border-slate-100 text-center">
                              {consciousnessAxis < 33 ? (
                                <div>
                                  <span className="text-[9px] font-black text-slate-400 uppercase block">Empirical Observation State</span>
                                  <p className="text-[9.5px] text-slate-500 mt-1 leading-relaxed">
                                    Raw sensory observation. Seeing physical chemical lattices and orbit shapes without recognizing the underlying structural source code.
                                  </p>
                                </div>
                              ) : consciousnessAxis < 66 ? (
                                <div>
                                  <span className="text-[9px] font-black text-amber-600 uppercase block">Metaphysical Alignment State</span>
                                  <p className="text-[9.5px] text-slate-600 mt-1 leading-relaxed">
                                    Discerning the underlying geometric symmetries and cosmic design formulas within observable physical matter. Senses begin to synchronize with the source blueprint.
                                  </p>
                                </div>
                              ) : (
                                <div className="animate-pulse">
                                  <span className="text-[9px] font-black text-emerald-600 uppercase block flex items-center justify-center gap-1">
                                    <Sparkles className="w-3 h-3 text-amber-500" /> Universal Christ Resonance
                                  </span>
                                  <p className="text-[9.5px] text-emerald-800 font-medium mt-1 leading-relaxed">
                                    Perfect integration of spiritual law and empirical physics. The Creator's framework is seen as the singular foundational blueprint of life.
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Detail Topic Cards */}
                          <div className="flex border-b border-slate-100 mb-3 text-center shrink-0">
                            {(['order', 'resonance', 'bio'] as const).map((tab) => (
                              <button
                                key={tab}
                                onClick={() => setBlueprintTopic(tab)}
                                className={`flex-1 pb-1.5 text-[9px] font-black uppercase tracking-wider transition cursor-pointer ${
                                  blueprintTopic === tab 
                                    ? 'border-b-2 border-blue-600 text-blue-600' 
                                    : 'text-slate-400'
                                }`}
                              >
                                {tab === 'order' ? '📐 Symmetries' : tab === 'resonance' ? '⚛️ Resonance' : '🧬 Biology'}
                              </button>
                            ))}
                          </div>

                          <div className="flex-1 bg-slate-50/50 p-3 rounded-xl border border-slate-100 mb-4 text-[10px] text-slate-600 leading-relaxed overflow-y-auto">
                            {blueprintTopic === 'order' && (
                              <div>
                                <h4 className="font-bold text-slate-800 text-[11px] mb-1">Geometric Ordering & Orbits</h4>
                                <p>
                                  Orbits of celestial bodies, atomic layouts, and crystal lattice structure are not random assemblies. They correspond directly to sacred geometric constants, proving that design precedes creation.
                                </p>
                              </div>
                            )}
                            {blueprintTopic === 'resonance' && (
                              <div>
                                <h4 className="font-bold text-slate-800 text-[11px] mb-1">Quantum Resonance & Energy Fields</h4>
                                <p>
                                  Observable quantum fields are the physical boundary lines where non-physical divine energy materializes into particles. Studying quantum forces unlocks the Creator's active sustaining mechanics.
                                </p>
                              </div>
                            )}
                            {blueprintTopic === 'bio' && (
                              <div>
                                <h4 className="font-bold text-slate-800 text-[11px] mb-1">Organic Chemistry Signature</h4>
                                <p>
                                  DNA strings contain a highly intricate structural language. MCF maps how organic chemical compositions follow perfect numeric proportions, spelling out His signature throughout biology.
                                </p>
                              </div>
                            )}
                          </div>

                          <button 
                            onClick={handleSimGoHome}
                            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[9px] py-2 rounded-lg transition shrink-0 cursor-pointer"
                          >
                            ← Return to Home
                          </button>
                        </div>
                      )}

                      {/* 3. PARADIGM SHIFT PAGE */}
                      {currentSimUrl.endsWith('/paradigm') && (
                        <div className="p-4 flex-1 flex flex-col bg-white overflow-y-auto">
                          <div className="flex items-center gap-2 mb-2 shrink-0">
                            <Sliders className="w-4 h-4 text-purple-600" />
                            <h3 className="text-xs font-black text-[#1A365D] uppercase tracking-wider">The Paradigm Shift</h3>
                          </div>

                          <p className="text-[10px] text-slate-500 leading-relaxed mb-4 shrink-0">
                            The Metaphysics Christ Foundation aligns human society to the true **Standard of Living**: a co-existence under His divine blueprint rather than fragmented cultural or denominational models.
                          </p>

                          {/* Toggle Mode */}
                          <div className="bg-slate-100 p-1 rounded-lg grid grid-cols-2 text-center text-[9px] font-black tracking-tight mb-4 shrink-0">
                            <button
                              onClick={() => setParadigmMode('separated')}
                              className={`py-1.5 rounded transition cursor-pointer ${
                                paradigmMode === 'separated' 
                                  ? 'bg-white text-slate-800 shadow-xs' 
                                  : 'text-slate-500 hover:text-slate-800'
                              }`}
                            >
                              Old Segmented View
                            </button>
                            <button
                              onClick={() => setParadigmMode('axis')}
                              className={`py-1.5 rounded transition cursor-pointer ${
                                paradigmMode === 'axis' 
                                  ? 'bg-amber-500 text-slate-950 shadow-xs' 
                                  : 'text-slate-500 hover:text-slate-800'
                              }`}
                            >
                              Converged Unified Axis
                            </button>
                          </div>

                          {/* Mode Visualizer */}
                          <div className="flex-1 border border-slate-100 bg-slate-50/50 rounded-xl p-3 flex flex-col justify-center mb-4 overflow-y-auto">
                            {paradigmMode === 'separated' ? (
                              <div className="space-y-2.5">
                                <span className="text-[8px] font-black text-rose-500 uppercase tracking-widest block text-center">Fragmented Knowledge Streams</span>
                                <div className="grid grid-cols-3 gap-2 text-center text-[8px] font-bold">
                                  <div className="bg-white p-2 rounded-lg border border-slate-200 text-slate-600">
                                    <span className="block text-[14px] mb-1">⛪</span>
                                    <span>Denom. Faiths</span>
                                    <span className="block text-[7px] text-slate-400 font-normal mt-0.5">Isolated Sects</span>
                                  </div>
                                  <div className="bg-white p-2 rounded-lg border border-slate-200 text-slate-600">
                                    <span className="block text-[14px] mb-1">🔬</span>
                                    <span>Pure Science</span>
                                    <span className="block text-[7px] text-slate-400 font-normal mt-0.5">Material Only</span>
                                  </div>
                                  <div className="bg-white p-2 rounded-lg border border-slate-200 text-slate-600">
                                    <span className="block text-[14px] mb-1">💭</span>
                                    <span>Philosophy</span>
                                    <span className="block text-[7px] text-slate-400 font-normal mt-0.5">Abstract Ideas</span>
                                  </div>
                                </div>
                                <p className="text-[9px] text-slate-400 text-center leading-normal">
                                  Before MCF: Human disciplines remain siloed, conflicting, and divorced from a single cosmic benchmark.
                                </p>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center text-center py-2">
                                <span className="text-[8px] font-black text-emerald-600 uppercase tracking-widest block mb-2">The Single Fundamental Axis</span>
                                
                                <div className="relative w-1.5 h-20 bg-gradient-to-b from-blue-600 via-amber-500 to-emerald-500 rounded-full flex items-center justify-center">
                                  <div className="absolute w-5 h-5 bg-amber-400 rounded-full border-2 border-white shadow-md flex items-center justify-center text-[9px] text-slate-950 font-black animate-ping opacity-75"></div>
                                  <div className="absolute w-4 h-4 bg-amber-500 rounded-full border border-white shadow-md flex items-center justify-center text-[9px] text-slate-950 font-black">✨</div>
                                </div>

                                <div className="mt-3 space-y-1 max-w-[200px]">
                                  <span className="text-[10px] font-extrabold text-slate-800 block">The Standard of Living</span>
                                  <p className="text-[8.5px] text-slate-500 leading-relaxed">
                                    Where empirical scientific facts and metaphysical Creator codes converge onto a single axis. Complete societal alignment under His blueprint.
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>

                          <button 
                            onClick={handleSimGoHome}
                            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[9px] py-2 rounded-lg transition shrink-0 cursor-pointer"
                          >
                            ← Return to Home
                          </button>
                        </div>
                      )}

                      {/* 4. DIVINITAN PORTAL PAGE */}
                      {currentSimUrl.endsWith('/divinitan') && (
                        <div className="p-4 flex-1 flex flex-col bg-white overflow-y-auto">
                          <div className="flex items-center gap-2 mb-2 shrink-0">
                            <Award className="w-4 h-4 text-amber-500" />
                            <h3 className="text-xs font-black text-[#1A365D] uppercase tracking-wider">Divinitan Seeker Portal</h3>
                          </div>

                          <p className="text-[10px] text-slate-500 leading-relaxed mb-3 shrink-0">
                            A **Divinitan** is a recognized supporter who promotes divinity and metaphysics within MCF. Membership is strictly voluntary, non-fee-based, and granted by invitation only.
                          </p>

                          {/* SECTION A: Validate Invitation */}
                          <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl mb-4 text-left shrink-0">
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider block mb-1">Verify Invitation Code</span>
                            
                            <div className="flex gap-2">
                              <input 
                                type="text"
                                value={invitationCode}
                                onChange={(e) => {
                                  setInvitationCode(e.target.value);
                                  setInvitationResult('neutral');
                                }}
                                placeholder="e.g. DIVINITAN-777"
                                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs text-slate-700 flex-1 outline-none font-mono focus:border-blue-400"
                              />
                              <button
                                onClick={() => {
                                  const codeClean = invitationCode.trim().toUpperCase();
                                  if (codeClean === 'DIVINITAN-777' || codeClean === 'DIVINITAN-2026' || codeClean === 'MCF-BLUEPRINT') {
                                    setInvitationResult('success');
                                    setNativeAppLog('[Divinitan Verified] Invitation accepted and title conferred!');
                                  } else {
                                    setInvitationResult('invalid');
                                  }
                                }}
                                className="bg-[#3182CE] hover:bg-blue-600 text-white text-[9px] font-black uppercase px-3.5 rounded-lg transition active:scale-95 cursor-pointer"
                              >
                                Check
                              </button>
                            </div>

                            {/* Result Rendering */}
                            {invitationResult === 'success' && (
                              <div className="mt-3 bg-amber-50 border border-amber-200 rounded-lg p-3 text-center text-slate-800 shadow-inner relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-1 text-[8px] font-black text-amber-600 bg-amber-100 rounded-bl-lg font-mono">CONFERRED</div>
                                <Sparkles className="w-5 h-5 text-amber-500 mx-auto mb-1 animate-spin" />
                                <span className="text-[10px] font-extrabold text-slate-900 block">Nomination Confirmed!</span>
                                <p className="text-[8px] text-slate-600 mt-1">
                                  Welcome, Divinitan. The honorary title has been conferred. Your digital seeker identity credentials are fully active.
                                </p>
                                <div className="mt-2.5 bg-white p-1 rounded border border-amber-100 text-[7px] font-mono font-bold text-slate-500">
                                  ID: MCF-DIV-2026-OK
                                </div>
                              </div>
                            )}

                            {invitationResult === 'invalid' && (
                              <p className="text-[8px] text-rose-500 font-semibold mt-1.5">
                                Invalid code. Use DIVINITAN-777 or refer to push console presets.
                              </p>
                            )}
                          </div>

                          {/* SECTION B: Propose Nomination */}
                          <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl mb-4 shrink-0">
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider block mb-1">Propose New Seeker Nomination</span>
                            
                            <div className="flex gap-2">
                              <input 
                                type="text"
                                value={nominatedName}
                                onChange={(e) => setNominatedName(e.target.value)}
                                placeholder="Candidate full name..."
                                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs text-slate-700 flex-1 outline-none focus:border-blue-400"
                              />
                              <button
                                onClick={() => {
                                  if (nominatedName.trim()) {
                                    setNominatedList((prev) => [...prev, nominatedName.trim()]);
                                    setNativeAppLog(`Nominated candidate "${nominatedName.trim()}" successfully.`);
                                    setNominatedName('');
                                  }
                                }}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white text-[9px] font-black uppercase px-3.5 rounded-lg transition active:scale-95 cursor-pointer"
                              >
                                Submit
                              </button>
                            </div>

                            <div className="mt-3">
                              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">Pending Review Candidates</span>
                              <div className="space-y-1.5">
                                {nominatedList.map((name, i) => (
                                  <div key={i} className="bg-white px-2 py-1 rounded border border-slate-100 text-[8px] text-slate-600 flex justify-between font-bold">
                                    <span>{name}</span>
                                    <span className="text-amber-600 uppercase text-[7px] font-mono tracking-wider flex items-center gap-1">
                                      <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse"></span> review
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <button 
                            onClick={handleSimGoHome}
                            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[9px] py-2 rounded-lg transition shrink-0 cursor-pointer"
                          >
                            ← Return to Home
                          </button>
                        </div>
                      )}

                      {/* 5. SEARCHABLE FAQS PAGE */}
                      {currentSimUrl.endsWith('/faqs') && (
                        <div className="p-4 flex-1 flex flex-col bg-white overflow-y-auto">
                          <div className="flex items-center gap-2 mb-2 shrink-0">
                            <HelpCircle className="w-4 h-4 text-[#3182CE]" />
                            <h3 className="text-xs font-black text-[#1A365D] uppercase tracking-wider">Searchable FAQ Desk</h3>
                          </div>

                          {/* Search Input */}
                          <div className="relative mb-3.5 shrink-0">
                            <input 
                              type="text"
                              value={faqSearchQuery}
                              onChange={(e) => setFaqSearchQuery(e.target.value)}
                              placeholder="Search philosophy, fees, roles..."
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-1 text-xs text-slate-700 outline-none focus:border-blue-400 focus:bg-white"
                            />
                            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                            {faqSearchQuery && (
                              <button 
                                onClick={() => setFaqSearchQuery('')}
                                className="absolute right-2.5 top-1 text-[10px] font-black text-slate-400 hover:text-slate-600 px-1 hover:bg-slate-200 rounded cursor-pointer"
                              >
                                Clear
                              </button>
                            )}
                          </div>

                          {/* FAQS Loop */}
                          <div className="flex-1 space-y-2 mb-4 overflow-y-auto pr-1">
                            {[
                              {
                                q: "What is the core philosophy of MCF?",
                                a: "MCF is built on the belief that unveiling the Creator’s metaphysical blueprint that aligns to the empirical (observational) science of every creation leads to personal, societal, and global well-being. It is not about random deities, but full of His systematic framework."
                              },
                              {
                                q: "Does MCF focus on a particular geographic region?",
                                a: "No, MCF’s vision is global. While it may have specific locations or hubs, its teachings and initiatives are meant for individuals worldwide."
                              },
                              {
                                q: "How does MCF define “harmony and transformation”?",
                                a: "Harmony is the alignment of physical, spiritual, and societal elements with the Creator’s blueprint, while transformation refers to the positive change that occurs when metaphysics is applied to life."
                              },
                              {
                                q: "What is the universally accepted Standard of Living?",
                                a: "A co-existence of all elements under the Divine Order, where physical, spiritual, and scientific principles are aligned to achieve perfect social equilibrium."
                              },
                              {
                                q: "What is the meaning of “Divinitan”?",
                                a: "A Divinitan is a recognized follower, supporter, and promoter of divinity within MCF who aligns with and spreads the core teachings."
                              },
                              {
                                q: "Is membership free?",
                                a: "Yes, membership is purely voluntary, not fee-based, and granted by invitation to those passionate about divinity and metaphysics."
                              },
                              {
                                q: "How can one contribute to MCF?",
                                a: "Seekers contribute through education, outreach, advocacy, study group participation, local chapter setup, and sharing the integration of metaphysics with empirical science."
                              },
                              {
                                q: "How does MCF differ from traditional faiths?",
                                a: "Traditional faiths may rely purely on isolated theological doctrines. MCF blends precise metaphysics with observable scientific and physical mechanics for a unified order."
                              },
                              {
                                q: "What is the long-term vision of MCF?",
                                a: "A world where spiritual transformation and enlightenment are attained through conscious alignment with the Creator's layout, achieving universal wellness and peace."
                              }
                            ].filter(item => {
                              const matchText = (item.q + " " + item.a).toLowerCase();
                              return matchText.includes(faqSearchQuery.toLowerCase());
                            }).map((faq, index) => {
                              const isExpanded = faqExpandedIndex === index;
                              return (
                                <div key={index} className="border border-slate-100 rounded-lg overflow-hidden transition-all bg-slate-50/50">
                                  <button
                                    onClick={() => setFaqExpandedIndex(isExpanded ? null : index)}
                                    className="w-full p-2 text-left text-[10px] font-extrabold text-slate-800 hover:bg-slate-100 flex items-center justify-between gap-3 transition cursor-pointer"
                                  >
                                    <span>{faq.q}</span>
                                    <span className="text-slate-400 font-mono text-[8px]">{isExpanded ? '▲' : '▼'}</span>
                                  </button>
                                  {isExpanded && (
                                    <div className="p-2.5 bg-white border-t border-slate-100 text-[9px] text-slate-500 leading-relaxed">
                                      {faq.a}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          <button 
                            onClick={handleSimGoHome}
                            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[9px] py-2 rounded-lg transition shrink-0 cursor-pointer"
                          >
                            ← Return to Home
                          </button>
                        </div>
                      )}

                      {/* 6. CHAPTERS & GROUPS LOCATOR */}
                      {currentSimUrl.endsWith('/chapters') && (
                        <div className="p-4 flex-1 flex flex-col bg-white overflow-y-auto">
                          <div className="flex items-center gap-2 mb-2 shrink-0">
                            <Users className="w-4 h-4 text-emerald-600" />
                            <h3 className="text-xs font-black text-[#1A365D] uppercase tracking-wider">Chapters & Study Groups</h3>
                          </div>

                          <p className="text-[10px] text-slate-500 leading-relaxed mb-4 shrink-0">
                            Form or locate study groups globally. Select a territory to connect with other Divinitans and study the Creator's blueprint:
                          </p>

                          <div className="space-y-3 mb-4 flex-1 overflow-y-auto pr-1">
                            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                              <h4 className="text-[10px] font-black text-slate-800">🇺🇸 North American Group</h4>
                              <p className="text-[8.5px] text-slate-500 mt-1">Topic: Observable Chemistry Symmetries</p>
                              <div className="mt-2 flex gap-1.5">
                                <button 
                                  onClick={() => {
                                    setNativeAppLog('Device Intent: Launched Zoom Client for Chapter Room.');
                                  }}
                                  className="bg-blue-600 hover:bg-blue-700 text-white text-[8px] font-bold px-2 py-1 rounded cursor-pointer"
                                >
                                  Join Zoom Room
                                </button>
                                <button 
                                  onClick={() => navigateSim('mailto:us-chapter@mcf.foundation')}
                                  className="bg-white border border-slate-200 text-slate-700 text-[8px] font-bold px-2 py-1 rounded cursor-pointer"
                                >
                                  Email Leader
                                </button>
                              </div>
                            </div>

                            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                              <h4 className="text-[10px] font-black text-slate-800">🇰🇪 East Africa Circle</h4>
                              <p className="text-[8.5px] text-slate-500 mt-1">Topic: Universal Standard of Living Paradigm</p>
                              <div className="mt-2 flex gap-1.5">
                                <button 
                                  onClick={() => {
                                    setNativeAppLog('Device Intent: Launched WhatsApp Group Invite link.');
                                  }}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-[8px] font-bold px-2 py-1 rounded cursor-pointer"
                                >
                                  WhatsApp Thread
                                </button>
                              </div>
                            </div>
                          </div>

                          <button 
                            onClick={handleSimGoHome}
                            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[9px] py-2 rounded-lg transition shrink-0 cursor-pointer"
                          >
                            ← Return to Home
                          </button>
                        </div>
                      )}
                        </div>
                      )}

                    </div>
                  </>
                )}

                  {/* Native Logs Overlay Toast */}
                  <AnimatePresence>
                    {nativeAppLog && (
                      <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 30 }}
                        className="absolute bottom-4 left-4 right-4 bg-slate-900/95 text-white text-[9px] py-2 px-3 rounded-xl shadow-lg border border-slate-800 flex items-center gap-2 z-50 font-mono"
                      >
                        <span className="text-[#3182CE] font-bold shrink-0">● API Log:</span>
                        <span className="flex-1 text-slate-200 truncate">{nativeAppLog}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <AnimatePresence>
                    {appExitedMessage && (
                      <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 30 }}
                        className="absolute bottom-4 left-4 right-4 bg-rose-600 text-white text-center text-[10px] py-2 px-3 rounded-lg shadow-lg z-50 font-bold"
                      >
                        📱 Hardware back: Exiting simulation...
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* External sandbox iframe browser overlay */}
                  <AnimatePresence>
                    {externalBrowserUrl && (
                      <motion.div 
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        className="absolute inset-0 bg-white z-50 flex flex-col"
                      >
                        <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center justify-between text-[11px] font-bold text-slate-700 shrink-0">
                          <span className="flex items-center gap-1.5 truncate max-w-[170px] text-slate-500">
                            <BookOpen className="w-3 h-3 text-slate-400 shrink-0" />
                            {externalBrowserUrl}
                          </span>
                          <button 
                            onClick={() => setExternalBrowserUrl(null)}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-2.5 py-1 rounded text-[10px] transition"
                          >
                            Close Overlay
                          </button>
                        </div>
                        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[#F8FAFC]">
                          <Globe className="w-10 h-10 text-slate-300 mb-3 animate-pulse" />
                          <h4 className="text-xs font-bold text-slate-800 mb-1">Secure Browser Sandbox</h4>
                          <p className="text-[10px] text-slate-400 max-w-[200px] mb-4">
                            Navigated to external link. Intercepted by expo-web-browser security layer.
                          </p>
                          <div className="bg-white border border-gray-200 p-2.5 rounded-lg text-[9px] text-slate-500 font-mono text-left w-full truncate max-w-[220px]">
                            URL: {externalBrowserUrl}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Simulated native share sheet overlay */}
                  <AnimatePresence>
                    {showShareSheet && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/40 z-50 flex items-end justify-center p-4"
                        onClick={() => setShowShareSheet(false)}
                      >
                        <motion.div 
                          initial={{ y: 100 }}
                          animate={{ y: 0 }}
                          exit={{ y: 100 }}
                          className="bg-white w-full rounded-2xl p-4 shadow-2xl space-y-4"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex justify-between items-center pb-1.5 border-b border-gray-100">
                            <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-wider">Share Native Intent</h4>
                            <button onClick={() => setShowShareSheet(false)} className="text-[10px] text-slate-400 hover:text-slate-600 font-bold">Close</button>
                          </div>
                          
                          <div className="p-2.5 bg-gray-50 rounded-xl flex items-center gap-2">
                            <span className="text-xs">🔗</span>
                            <span className="text-[9px] text-slate-500 font-mono truncate flex-1">{currentSimUrl}</span>
                          </div>

                          <div className="grid grid-cols-4 gap-2 text-center py-1">
                            <div className="space-y-1 cursor-pointer">
                              <div className="w-8 h-8 rounded-full bg-slate-100 mx-auto flex items-center justify-center text-xs">💬</div>
                              <span className="text-[8px] text-slate-500 font-bold uppercase">Messages</span>
                            </div>
                            <div className="space-y-1 cursor-pointer">
                              <div className="w-8 h-8 rounded-full bg-slate-100 mx-auto flex items-center justify-center text-xs">✉️</div>
                              <span className="text-[8px] text-slate-500 font-bold uppercase">Mail</span>
                            </div>
                            <div className="space-y-1 cursor-pointer">
                              <div className="w-8 h-8 rounded-full bg-slate-100 mx-auto flex items-center justify-center text-xs">👥</div>
                              <span className="text-[8px] text-slate-500 font-bold uppercase">Airdrop</span>
                            </div>
                            <div 
                              onClick={() => {
                                navigator.clipboard.writeText(currentSimUrl);
                                setNativeAppLog('URL copied to device clipboard!');
                                setTimeout(() => setNativeAppLog(null), 2500);
                                setShowShareSheet(false);
                              }}
                              className="space-y-1 cursor-pointer"
                            >
                              <div className="w-8 h-8 rounded-full bg-blue-50 mx-auto flex items-center justify-center text-xs text-[#3182CE] font-bold">🔗</div>
                              <span className="text-[8px] text-slate-500 font-bold uppercase">Copy Link</span>
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* Custom Bottom Action Bar (Geometric Balance Theme) */}
                <div className="h-14 bg-white border-t border-gray-100 flex items-center justify-around px-2 shrink-0 z-40">
                  <div 
                    onClick={handleSimGoHome}
                    className={`flex flex-col items-center gap-0.5 cursor-pointer transition ${currentSimUrl === 'https://mcfglobal.org/' ? 'text-[#3182CE]' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <div className={`w-4 h-4 border-2 rounded-sm ${currentSimUrl === 'https://mcfglobal.org/' ? 'border-[#3182CE]' : 'border-gray-400'}`}></div>
                    <span className="text-[8px] font-black uppercase">HOME</span>
                  </div>
                  
                  <div 
                    onClick={handleSimBack}
                    className={`flex flex-col items-center gap-0.5 cursor-pointer transition ${simHistory.length > 1 ? 'text-[#3182CE]' : 'text-gray-300'}`}
                  >
                    <ChevronLeft className="w-4.5 h-4.5" />
                    <span className="text-[8px] font-black uppercase">Back</span>
                  </div>

                  <div 
                    onClick={handleSimPullRefresh}
                    className="flex flex-col items-center gap-0.5 cursor-pointer text-gray-400 hover:text-gray-600 transition"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span className="text-[8px] font-black uppercase">Refresh</span>
                  </div>

                  <div 
                    onClick={() => setShowShareSheet(true)}
                    className="flex flex-col items-center gap-0.5 cursor-pointer text-gray-400 hover:text-gray-600 transition"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="text-[8px] font-black uppercase">Share</span>
                  </div>
                </div>

                {/* iOS Home Indicator */}
                <div className="h-4 flex items-center justify-center shrink-0 z-40 bg-white">
                  <div className="w-20 h-1 bg-black rounded-full"></div>
                </div>

              </div>
            </div>
          </section>

          {/* Right Column: Specs & Project Developer Workspace (lg:col-span-7) */}
          <section className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Companion Widgets Grid (System Architecture & Native Integration) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* System Architecture */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">System Architecture</h3>
                <ul className="space-y-3 flex-1 flex flex-col justify-center">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-blue-100 text-blue-600 rounded flex items-center justify-center text-[10px] font-bold shrink-0">TS</div>
                    <div>
                      <p className="text-xs font-bold">TypeScript Core Engine</p>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Strict compiler type checks guarding general web resource navigation callbacks.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-purple-100 text-purple-600 rounded flex items-center justify-center text-[10px] font-bold shrink-0">Ex</div>
                    <div>
                      <p className="text-xs font-bold">Expo SDK 52.0</p>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Runs native splash controllers, platform storage hooks, and offline state monitors.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-orange-100 text-orange-600 rounded flex items-center justify-center text-[10px] font-bold shrink-0">WV</div>
                    <div>
                      <p className="text-xs font-bold">Advanced WebView wrapper</p>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Injects custom stylesheets, prevents blank navigation loops, and registers protocols.</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Native Integration compliance tracker */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Native Integration Status</h3>
                <div className="space-y-2.5 flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-center py-1 border-b border-gray-100">
                    <span className="text-xs font-bold text-slate-700">Hardware Back Handler</span>
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[9px] rounded font-black uppercase">MAPPED</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-gray-100">
                    <span className="text-xs font-bold text-slate-700">Network Detection</span>
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[9px] rounded font-black uppercase">NETINFO</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-gray-100">
                    <span className="text-xs font-bold text-slate-700">File Intent Handlers</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[9px] rounded font-black uppercase">STANDARDIZED</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-gray-100">
                    <span className="text-xs font-bold text-slate-700">Domain Safety Boundaries</span>
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-[9px] rounded font-black uppercase">WHITELISTED</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-gray-100">
                    <span className="text-xs font-bold text-slate-700">Expo Push Notifications</span>
                    <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-[9px] rounded font-black uppercase">INTEGRATED</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Core Interactive Dev Workspace Tab panel */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col min-h-[580px]">
              
              {/* Tab Selector Headers */}
              <div className="border-b border-gray-100 bg-gray-50/50 px-6 pt-4 flex flex-wrap gap-1">
                <button
                  onClick={() => setActiveTab('explorer')}
                  className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition ${
                    activeTab === 'explorer' 
                      ? 'border-[#3182CE] text-[#1A365D] bg-white rounded-t-xl shadow-xs' 
                      : 'border-transparent text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <FileCode className="w-4 h-4" />
                  <span>📁 File Explorer</span>
                </button>
                
                <button
                  onClick={() => setActiveTab('eas')}
                  className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition ${
                    activeTab === 'eas' 
                      ? 'border-[#3182CE] text-[#1A365D] bg-white rounded-t-xl shadow-xs' 
                      : 'border-transparent text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Terminal className="w-4 h-4" />
                  <span>⚡ EAS Cloud Build</span>
                </button>

                <button
                  onClick={() => setActiveTab('submission')}
                  className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition ${
                    activeTab === 'submission' 
                      ? 'border-[#3182CE] text-[#1A365D] bg-white rounded-t-xl shadow-xs' 
                      : 'border-transparent text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>📌 Play Store Compliance</span>
                </button>
              </div>

              {/* Tab Content 1: 📁 File Explorer */}
              {activeTab === 'explorer' && (
                <div className="flex-1 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-100">
                  
                  {/* Left list tree */}
                  <div className="w-full md:w-52 p-4 bg-gray-50/30 shrink-0 space-y-1">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider font-mono block px-2 mb-2">Project Manifest</span>
                    
                    {EXPO_FILES.map((file) => (
                      <button
                        key={file.name}
                        onClick={() => {
                          setSelectedFile(file);
                          setCopiedFile(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs font-bold transition ${
                          selectedFile.name === file.name 
                            ? 'bg-[#3182CE]/10 text-[#1A365D] border border-[#3182CE]/20 shadow-xs' 
                            : 'text-slate-600 hover:bg-slate-100/50 hover:text-slate-900 border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <FileText className={`w-3.5 h-3.5 ${selectedFile.name === file.name ? 'text-[#3182CE]' : 'text-gray-400'}`} />
                          <span className="truncate">{file.name}</span>
                        </span>
                        {file.name === 'App.tsx' && (
                          <span className="text-[8px] bg-blue-50 text-[#3182CE] font-mono px-1.5 py-0.5 rounded font-bold uppercase shrink-0">CORE</span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Right side Code Panel (Styled like Project Manifest template dark terminal layout) */}
                  <div className="flex-1 flex flex-col bg-[#1E293B] text-slate-100 relative min-h-[420px]">
                    
                    {/* Header */}
                    <div className="bg-[#111c30] border-b border-slate-800 px-5 py-3.5 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-slate-300 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#3182CE]"></span>
                        expo-app/{selectedFile.path}
                      </span>
                      <button
                        onClick={handleCopyCode}
                        className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold py-1 px-3 rounded-lg flex items-center gap-1.5 transition active:scale-95"
                      >
                        {copiedFile ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy File</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Code screen */}
                    <div className="flex-1 p-5 overflow-auto font-mono text-xs leading-relaxed max-h-[460px]">
                      <pre className="text-blue-100 whitespace-pre">
                        <code>{selectedFile.content}</code>
                      </pre>
                    </div>

                  </div>

                </div>
              )}

              {/* Tab Content 2: ⚡ EAS Cloud Build */}
              {activeTab === 'eas' && (
                <div className="p-6 space-y-6">
                  
                  {/* Banner callout */}
                  <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-[#3182CE] shrink-0">
                      <Terminal className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-blue-900 mb-0.5">EAS (Expo Application Services) Cloud Pipeline</h4>
                      <p className="text-xs text-blue-800 leading-relaxed">
                        This workspace is fully prepared for EAS Build. Compilation tasks occur securely in the cloud, removing local machine architecture limitations.
                      </p>
                    </div>
                  </div>

                  {/* Build Guide walkthrough */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-100 pb-2">Compile and Ship Pipeline</h3>
                    
                    <div className="space-y-4 text-xs font-sans">
                      
                      {/* Step 1 */}
                      <div className="flex gap-3">
                        <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-mono font-bold flex items-center justify-center shrink-0">1</span>
                        <div className="flex-1 space-y-1.5">
                          <h4 className="font-bold text-slate-800">Authenticate Client</h4>
                          <p className="text-slate-500 leading-relaxed">Install the global EAS build command interface and connect to your developer credentials.</p>
                          <div className="bg-[#1E293B] text-[#3182CE] p-3 rounded-xl font-mono text-[11px] flex justify-between items-center group">
                            <code>npm install -g eas-cli && eas login</code>
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText('npm install -g eas-cli && eas login');
                                setNativeAppLog('Copied installation command!');
                                setTimeout(() => setNativeAppLog(null), 2000);
                              }}
                              className="opacity-40 group-hover:opacity-100 text-white p-1 hover:bg-slate-800 rounded transition"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Step 2 */}
                      <div className="flex gap-3">
                        <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-mono font-bold flex items-center justify-center shrink-0">2</span>
                        <div className="flex-1 space-y-1.5">
                          <h4 className="font-bold text-slate-800">Initialize Cloud Workspace</h4>
                          <p className="text-slate-500 leading-relaxed">Associate the local configurations with your Expo dev dashboard database project registration.</p>
                          <div className="bg-[#1E293B] text-[#3182CE] p-3 rounded-xl font-mono text-[11px] flex justify-between items-center group">
                            <code>eas project:init</code>
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText('eas project:init');
                                setNativeAppLog('Copied initialization command!');
                                setTimeout(() => setNativeAppLog(null), 2000);
                              }}
                              className="opacity-40 group-hover:opacity-100 text-white p-1 hover:bg-slate-800 rounded transition"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Step 3 */}
                      <div className="flex gap-3">
                        <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-mono font-bold flex items-center justify-center shrink-0">3</span>
                        <div className="flex-1 space-y-1.5">
                          <h4 className="font-bold text-slate-800">Launch Compilation Builds</h4>
                          <p className="text-slate-500 leading-relaxed">Run the production target compile profile directly on the cloud server machines.</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                            <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl space-y-1.5">
                              <span className="font-mono text-[10px] font-black text-emerald-600 block">🤖 ANDROID GOOGLE PLAY (AAB)</span>
                              <div className="bg-[#1E293B] text-[#3182CE] p-2 rounded-lg font-mono text-[10px] flex justify-between items-center">
                                <code className="truncate">eas build --platform android --profile production</code>
                              </div>
                              <span className="text-[10px] text-slate-400 block">Generates highly optimized, compliant Android App Bundle distribution.</span>
                            </div>

                            <div className="bg-gray-50 border border-gray-100 p-3.5 rounded-xl space-y-1.5">
                              <span className="font-mono text-[10px] font-black text-[#1A365D] block">🍎 APPLE APP STORE (IPA)</span>
                              <div className="bg-[#1E293B] text-[#3182CE] p-2 rounded-lg font-mono text-[10px] flex justify-between items-center">
                                <code className="truncate">eas build --platform ios --profile production</code>
                              </div>
                              <span className="text-[10px] text-slate-400 block">Generates profile-signed binary with certificate provisions.</span>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              )}

              {/* Tab Content 3: Play Store Compliance */}
              {activeTab === 'submission' && (
                <div className="p-6 space-y-6">
                  <h3 className="text-xs font-black text-[#1A365D] uppercase tracking-[0.2em] border-b border-gray-100 pb-2">
                    Store Compliant Architecture Indicators
                  </h3>
                  
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Apple App Store guidelines (Sec 4.2) and Google Play rules forbid simple iframe wrappers without device utility. The provided codebase satisfies all guidelines by including these active integration layers:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                        <span>✓</span>
                        <span>Offline Event Catch Handler</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Checks network connectivity via NetInfo. Drops WebView when offline, preventing browser fallback errors.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                        <span>✓</span>
                        <span>Android Back Handler Hooks</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Maps hardware key traversal back within the browser context, rather than crashing or quitting immediately.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                        <span>✓</span>
                        <span>Phone / WhatsApp Protocol Routing</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Intercepts deep links (such as tel:, mailto:, whatsapp:) and passes execution to the target device's operating system.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                        <span>✓</span>
                        <span>Expo WebBrowser Sandboxing</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Prevents random browsing. Opens foreign domains in an isolated native Safari/Chrome modal frame.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                        <span>✓</span>
                        <span>Top Loading Indicator</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Renders progressive load states as values instead of static loaders, enhancing performance feel.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                        <span>✓</span>
                        <span>Native Sharing Intent</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Accesses native system dialog modules so users can easily copy URL coordinates or share links to chats.
                      </p>
                    </div>

                  </div>
                </div>
              )}

            </div>

            {/* Build Summary Banner (Geometric Balance style) */}
            <div className="bg-white p-5 border border-gray-200 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#3182CE] rounded-xl flex items-center justify-center text-white font-black shadow-md shrink-0">
                   <span>✓</span>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-800">Production-Ready Status</p>
                  <p className="text-[11px] text-gray-500 underline decoration-[#3182CE]">Android AAB & iOS Build configuration complete</p>
                </div>
              </div>
              <div className="text-right hidden sm:block shrink-0">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">LAST SYNC</p>
                <p className="text-xs font-bold text-[#1A365D]">Today, 11:20 AM</p>
              </div>
            </div>

          </section>

        </div>

        {/* Workspace Instructions Section */}
        <section className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm text-slate-600" id="instructions">
          <h2 className="text-base sm:text-lg font-black text-[#1A365D] uppercase tracking-wider mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-[#3182CE]" />
            <span>Workspace Setup & Exporting Manual</span>
          </h2>
          
          <div className="space-y-4 text-xs leading-relaxed">
            <p>
              The complete, multi-file Expo React Native wrapper setup resides at the workspace directory path <strong>/expo-app/</strong>. You can export this project as a compiled bundle, download it as a ZIP, or push it straight to GitHub using your AI Studio workspace utilities.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#3182CE]"></span>
                  Local Host Launch
                </h4>
                <p className="text-slate-500">
                  Open terminal inside the export directory, run <code>npm install</code> to download the React Native core package dependencies, and run <code>npx expo start</code> to launch Metro.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  Physical Device Testing
                </h4>
                <p className="text-slate-500">
                  Install the free <strong>Expo Go</strong> app on your smartphone, and scan the QR code generated in your computer terminal to stream and debug instantly.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Production Release
                </h4>
                <p className="text-slate-500">
                  Trigger <code>eas build</code> to yield signed binaries. Expo handles keystores and provisioning files in its encrypted cloud vault safely.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Bottom Status Bar (Geometric Balance footer) */}
      <footer className="bg-white h-12 px-8 flex items-center justify-between border-t border-gray-200 text-[10px] font-bold text-gray-500 shrink-0 select-none">
        <div className="flex gap-4 sm:gap-6 uppercase tracking-wider">
          <span>PLATFORM: ALL</span>
          <span className="hidden sm:inline opacity-60">|</span>
          <span>ENV: PRODUCTION</span>
          <span className="hidden sm:inline opacity-60">|</span>
          <span>VERSION: 1.0.4-BETA</span>
        </div>
        <div className="flex gap-6 uppercase tracking-wider items-center">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> 
            GIT REMOTE: ORIGIN
          </span>
          <span className="text-[#3182CE] font-black hidden xs:inline">BUILD SUCCESSFUL</span>
        </div>
      </footer>

    </div>
  );
}
