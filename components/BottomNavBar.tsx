import React from 'react';
import { Screen } from '../types';
import { GroupIcon, ClubIcon, HomeIcon, TransferIcon, StoreIcon } from './icons/NavIcons';

interface BottomNavBarProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
  isCenter?: boolean;
  notifications?: number;
}> = ({ icon, label, isActive, onClick, isCenter = false, notifications }) => {
  if (isCenter) {
    return (
      <button
        onClick={onClick}
        className="group flex flex-col items-center justify-center -mt-8 transform hover:-translate-y-1 transition-transform duration-300"
      >
        <div className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300
          ${isActive 
            ? 'bg-cyan-500 shadow-[0_0_20px_rgba(77,192,253,0.8)]' 
            : 'dark:bg-slate-700 bg-slate-300 group-hover:dark:bg-slate-600 group-hover:bg-slate-400'
          }`
        }>
          <div className="w-14 h-14 dark:bg-[#0A102E] bg-slate-50 rounded-full flex items-center justify-center">
             {icon}
          </div>
        </div>
        <span className={`mt-2 text-xs font-bold ${isActive ? 'text-cyan-400' : 'dark:text-slate-400 text-slate-500 group-hover:dark:text-white group-hover:text-slate-800'}`}>{label}</span>
      </button>
    );
  }
  return (
    <button
      onClick={onClick}
      className={`group flex flex-col items-center space-y-1 transition-colors duration-300 ${
        isActive ? 'text-cyan-400' : 'dark:text-slate-400 text-slate-500 hover:dark:text-white hover:text-slate-800'
      }`}
    >
      <div className="w-8 h-8 flex items-center justify-center relative">
        {isActive && <div className="absolute inset-0 bg-cyan-400 blur-md opacity-50 rounded-full"></div>}
        
        {notifications && notifications > 0 && (
          <span className="absolute -top-1 -right-2 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 dark:border-slate-900 border-white/80 animate-pop-in">
            {notifications}
          </span>
        )}

        <div className="relative group-hover:scale-110 transition-transform duration-200">{icon}</div>
      </div>
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeScreen, setActiveScreen }) => {
  return (
    <footer className="absolute bottom-0 left-0 right-0 h-24 dark:bg-slate-900/50 bg-white/50 backdrop-blur-lg border-t-2 dark:border-slate-700 border-slate-200/50 rounded-b-[38px] transition-colors duration-500">
      <div className="flex justify-around items-center h-full px-2">
        <NavItem
          icon={<GroupIcon className="w-6 h-6" />}
          label="GROUP"
          isActive={activeScreen === Screen.Group}
          onClick={() => setActiveScreen(Screen.Group)}
          notifications={3}
        />
        <NavItem
          icon={<ClubIcon className="w-6 h-6" />}
          label="CLUB"
          isActive={activeScreen === Screen.Schedule}
          onClick={() => setActiveScreen(Screen.Schedule)}
        />
        <NavItem
          icon={<HomeIcon className="w-8 h-8 dark:text-white text-slate-800" />}
          label="HOME"
          isActive={activeScreen === Screen.Home}
          onClick={() => setActiveScreen(Screen.Home)}
          isCenter
        />
        <NavItem
          icon={<TransferIcon className="w-6 h-6" />}
          label="TRANSFER"
          isActive={activeScreen === Screen.Transfer}
          onClick={() => setActiveScreen(Screen.Transfer)}
        />
        <NavItem
          icon={<StoreIcon className="w-6 h-6" />}
          label="STORE"
          isActive={activeScreen === Screen.Store}
          onClick={() => setActiveScreen(Screen.Store)}
          notifications={1}
        />
      </div>
    </footer>
  );
};

export default BottomNavBar;
