import React from 'react';
import { Screen } from '../types';
import { SettingsIcon } from './icons/MiscIcons';

interface MoreMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSettingsClick: () => void;
  setActiveScreen: (screen: Screen) => void;
  onLogout: () => void;
}

const MenuItem: React.FC<{ onClick: () => void; children: React.ReactNode; icon: React.ReactNode }> = ({ onClick, children, icon }) => (
    <button
        onClick={onClick}
        className="w-full flex items-center gap-3 text-left px-4 py-2.5 text-sm dark:text-slate-300 text-slate-700 hover:dark:bg-slate-700/50 hover:bg-slate-200/50 hover:dark:text-cyan-400 hover:text-cyan-500 transition-colors duration-200 rounded-md"
    >
        <div className="w-5 h-5">{icon}</div>
        <span>{children}</span>
    </button>
);

const MoreMenu: React.FC<MoreMenuProps> = ({ isOpen, onClose, onSettingsClick, setActiveScreen, onLogout }) => {
  if (!isOpen) return null;

  const handleNavigate = (screen: Screen) => {
    setActiveScreen(screen);
    onClose();
  };

  const handleSettings = () => {
    onSettingsClick();
    onClose();
  };

  const handleLogout = () => {
    onLogout();
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-20" onClick={onClose}></div>
      <div 
        className="absolute top-12 right-0 w-48 dark:bg-slate-800/90 bg-white/90 backdrop-blur-lg rounded-lg shadow-2xl dark:border border-slate-700 z-30 p-2 animate-slide-in-down"
      >
        <MenuItem onClick={() => handleNavigate(Screen.Info)} icon={<svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg>}>
            App Info
        </MenuItem>
        <MenuItem onClick={() => handleNavigate(Screen.Developer)} icon={<svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>}>
            Developer
        </MenuItem>
         <MenuItem onClick={() => handleNavigate(Screen.Business)} icon={<svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.75A.75.75 0 013 4.5h.75m0 0a.75.75 0 01.75.75v.75m0 0h.75a.75.75 0 01.75-.75v-.75a.75.75 0 01-.75-.75h-.75a.75.75 0 01-.75.75zM9 4.5h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v-.75A.75.75 0 019 4.5zm5.25 0h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75a.75.75 0 01.75-.75z" /></svg>}>
            Business
        </MenuItem>
        <div className="my-1 h-px dark:bg-slate-700 bg-slate-200"></div>
        <MenuItem onClick={handleSettings} icon={<SettingsIcon />}>
            Settings
        </MenuItem>
        <MenuItem onClick={handleLogout} icon={<svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" /></svg>}>
            Log Out
        </MenuItem>
      </div>
    </>
  );
};

export default MoreMenu;
