import React, { useState } from 'react';
import { CoinIcon, GemIcon, ThreeDotsIcon } from './icons/MiscIcons';
import { Screen } from '../types';
import MoreMenu from './MoreMenu';

const LevelProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
    <div className="w-full dark:bg-slate-800/70 bg-slate-300/70 rounded-full h-1.5 relative overflow-hidden dark:border border-slate-600/50 mt-1">
        <div 
            className="bg-gradient-to-r from-lime-500 to-green-400 h-full rounded-full shadow-[0_0_8px_rgba(168,250,56,0.7)]" 
            style={{ width: `${progress}%` }}
        ></div>
    </div>
);

interface HeaderProps {
  onSettingsClick: () => void;
  setActiveScreen: (screen: Screen) => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSettingsClick, setActiveScreen, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-20 px-4 pt-4">
        {/* Notch placeholder */}
        <div className="h-8 w-40 mx-auto bg-black rounded-b-2xl mb-2 border-x border-b border-slate-700"></div>

        <div className="flex justify-between items-center dark:text-white text-slate-800 px-2">
          {/* Left Side: Gems */}
          <div className="w-1/3 flex justify-start">
              <div className="relative flex items-center dark:bg-black/30 bg-white/50 backdrop-blur-sm dark:border border-slate-700 rounded-full px-3 py-1.5 shadow-md">
                  <GemIcon className="w-5 h-5 text-orange-400" />
                  <span className="ml-1.5 font-bold text-sm">65</span>
                  <button className="ml-2 w-5 h-5 bg-orange-400 rounded-full text-black font-bold flex items-center justify-center text-sm shadow-[0_0_5px_rgba(251,146,60,0.7)] hover:bg-orange-300 transform hover:scale-110 transition-all duration-200">+</button>
              </div>
          </div>

          {/* Center: Level */}
          <div className="w-1/3 flex flex-col items-center">
              <span className="text-xs font-semibold dark:text-slate-400 text-slate-500 tracking-widest">LEVEL</span>
              <span className="text-2xl font-bold text-lime-400 text-shadow-neon-lime">28</span>
              <LevelProgressBar progress={75} />
          </div>

          {/* Right Side: Coins & Menu */}
          <div className="w-1/3 flex justify-end items-center space-x-2">
              <div className="relative flex items-center dark:bg-black/30 bg-white/50 backdrop-blur-sm dark:border border-slate-700 rounded-full px-3 py-1.5 shadow-md">
                  <CoinIcon className="w-5 h-5 text-lime-400" />
                  <span className="ml-1.5 font-bold text-sm">149.1K</span>
              </div>
              <div className="relative">
                <button 
                    onClick={() => setIsMenuOpen(prev => !prev)}
                    className="p-2 dark:bg-black/30 bg-white/50 backdrop-blur-sm dark:border border-slate-700 rounded-full shadow-md hover:dark:bg-black/50 hover:bg-white/70 hover:dark:border-slate-500 transform hover:scale-110 transition-all duration-200"
                >
                    <ThreeDotsIcon className="w-5 h-5" />
                </button>
                <MoreMenu 
                  isOpen={isMenuOpen}
                  onClose={() => setIsMenuOpen(false)}
                  onSettingsClick={onSettingsClick}
                  setActiveScreen={setActiveScreen}
                  onLogout={onLogout}
                />
              </div>
          </div>
        </div>
      </header>
    </>
  );
};

// Custom CSS for text shadow
const style = document.createElement('style');
style.textContent = `
  .text-shadow-neon-lime {
    text-shadow: 0 0 5px rgba(168, 250, 56, 0.7), 0 0 10px rgba(168, 250, 56, 0.5);
  }
`;
document.head.append(style);

export default Header;
