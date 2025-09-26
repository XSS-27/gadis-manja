import React from 'react';
import { Screen, Theme } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
  setActiveScreen: (screen: Screen) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, currentTheme, setTheme, setActiveScreen }) => {
  if (!isOpen) return null;

  const toggleTheme = () => {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  };

  const handleDeveloperClick = () => {
    setActiveScreen(Screen.Developer);
    onClose();
  };

  return (
    <div 
      className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-sm dark:bg-slate-900/80 bg-slate-100/90 backdrop-blur-xl rounded-2xl p-6 dark:border border-slate-700 shadow-2xl dark:shadow-cyan-500/20 transition-colors duration-500 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-cyan-400 transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <h2 className="text-2xl font-bold dark:text-white text-slate-800">Settings</h2>
        
        <div className="flex items-center justify-between">
          <span className="font-semibold dark:text-slate-300 text-slate-700">Theme</span>
          <div className="flex items-center gap-3">
            <span className={`text-sm font-medium ${currentTheme === 'light' ? 'text-cyan-500 font-bold' : 'dark:text-slate-400 text-slate-500'}`}>Light</span>
            <button
              onClick={toggleTheme}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${currentTheme === 'dark' ? 'bg-cyan-500' : 'bg-slate-400'}`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${currentTheme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
            <span className={`text-sm font-medium ${currentTheme === 'dark' ? 'text-cyan-400 font-bold' : 'dark:text-slate-400 text-slate-500'}`}>Dark</span>
          </div>
        </div>

        <div className="border-t dark:border-slate-700 border-slate-200"></div>

        <button 
          onClick={handleDeveloperClick}
          className="w-full text-left dark:text-slate-300 text-slate-700 font-semibold hover:dark:text-cyan-400 hover:text-cyan-500 transition-colors duration-200 flex justify-between items-center"
        >
          <span>Developer Info</span>
          <span>&gt;</span>
        </button>

      </div>
    </div>
  );
};

export default SettingsModal;