import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import ScheduleScreen from './components/ScheduleScreen';
import HomeScreen from './components/HomeScreen';
import StatsScreen from './components/StatsScreen';
import GroupScreen from './components/GroupScreen';
import StoreScreen from './components/StoreScreen';
import DeveloperScreen from './components/DeveloperScreen';
import InfoScreen from './components/InfoScreen';
import BottomNavBar from './components/BottomNavBar';
import Header from './components/Header';
import { Screen, Theme } from './types';
import SettingsModal from './components/SettingsModal';
import TransferScreen from './components/TransferScreen';
import BusinessScreen from './components/BusinessScreen';
import RegisterScreen from './components/RegisterScreen';
import FloatingChat from './components/FloatingChat';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);
  const [theme, setTheme] = useState<Theme>('dark');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [authScreen, setAuthScreen] = useState<'login' | 'register'>('login');

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveScreen(Screen.Home); // Reset to home screen on logout
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case Screen.Schedule:
        return <ScheduleScreen />;
      case Screen.Home:
        return <HomeScreen />;
      case Screen.Stats:
        return <StatsScreen />;
      case Screen.Group:
        return <GroupScreen />;
      case Screen.Store:
        return <StoreScreen />;
       case Screen.Transfer:
        return <TransferScreen />;
      case Screen.Developer:
        return <DeveloperScreen setActiveScreen={setActiveScreen} />;
      case Screen.Info:
        return <InfoScreen setActiveScreen={setActiveScreen} />;
      case Screen.Business:
        return <BusinessScreen setActiveScreen={setActiveScreen} />;
      default:
        return <HomeScreen />;
    }
  };

  if (!isLoggedIn) {
    if (authScreen === 'login') {
      return <LoginScreen onLogin={() => setIsLoggedIn(true)} onShowRegister={() => setAuthScreen('register')} />;
    }
    return <RegisterScreen onRegister={() => setIsLoggedIn(true)} onShowLogin={() => setAuthScreen('login')} />;
  }

  return (
    <div className={`relative flex justify-center items-center min-h-screen p-4 overflow-hidden transition-colors duration-500 ${theme === 'dark' ? 'dark bg-gradient-to-br from-slate-950 via-[#0a102e] to-slate-900' : 'bg-slate-200'}`}>
      
      {/* Professional Background Glows */}
      {theme === 'dark' && (
        <>
          <div className="absolute z-0 top-[-20%] left-[-25%] w-96 h-96 bg-red-500/80 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute z-0 bottom-[-25%] right-[-20%] w-[400px] h-[400px] bg-blue-700/80 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
          <div className="absolute z-0 bottom-[5%] left-[-10%] w-[300px] h-[300px] bg-lime-500/80 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </>
      )}

      <div className="relative z-10 w-full max-w-[390px] h-[844px] dark:bg-[#0A102E]/70 bg-slate-50 backdrop-blur-xl rounded-[40px] shadow-2xl dark:shadow-blue-500/20 shadow-slate-400/40 overflow-hidden flex flex-col dark:border dark:border-slate-700/50 border border-slate-300 transition-colors duration-500">
        <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-5"></div>
        <Header 
          onSettingsClick={() => setIsSettingsOpen(true)}
          setActiveScreen={setActiveScreen}
          onLogout={handleLogout}
        />
        <main className="flex-grow overflow-y-auto scrollbar-hide pb-24">
          {renderScreen()}
        </main>
        <BottomNavBar activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          currentTheme={theme}
          setTheme={setTheme}
          setActiveScreen={setActiveScreen}
        />
        <FloatingChat />
      </div>
    </div>
  );
};

// Custom CSS for scrollbar and grid pattern
const style = document.createElement('style');
style.textContent = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;  
    scrollbar-width: none;  
  }
  .bg-grid-pattern {
    background-image: linear-gradient(rgba(100, 116, 139, 0.1) 1px, transparent 1px), linear-gradient(to right, rgba(100, 116, 139, 0.1) 1px, transparent 1px);
    background-size: 20px 20px;
  }
  @keyframes pop-in {
    0% { transform: scale(0); opacity: 0; }
    80% { transform: scale(1.2); opacity: 1; }
    100% { transform: scale(1); opacity: 1; }
  }
  .animate-pop-in {
    animation: pop-in 0.3s ease-out forwards;
  }
  @keyframes slide-in-down {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-slide-in-down {
    animation: slide-in-down 0.2s ease-out forwards;
  }
  @keyframes pulse-slow {
    0%, 100% {
      transform: scale(1);
      opacity: 0.1;
    }
    50% {
      transform: scale(1.3);
      opacity: 0.25;
    }
  }
  .animate-pulse-slow {
    animation: pulse-slow 12s cubic-bezier(0.5, 0, 0.5, 1) infinite;
  }
  .text-gradient-neon {
    background: linear-gradient(to right, #22d3ee, #a3e635);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-fill-color: transparent;
  }
`;
document.head.append(style);

export default App;