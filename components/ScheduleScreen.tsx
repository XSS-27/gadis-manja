import React, { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, CalendarIcon, ChevronDownIcon } from './icons/MiscIcons';
import { CrazyTigerLogo, ArizonaDragonsLogo, BuffaloMilitaryLogo, BuffaloJackalsLogo } from './icons/TeamIcons';
import WatchModal from './WatchModal';

const DatePill: React.FC<{ day: string, date: number, active?: boolean }> = ({ day, date, active }) => (
    <div className={`flex-shrink-0 flex flex-col items-center justify-center w-16 h-20 rounded-xl transition-all duration-300 ${active ? 'bg-cyan-500 shadow-[0_0_15px_rgba(77,192,253,0.7)] text-black' : 'dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 dark:text-white text-slate-700 hover:dark:bg-slate-700/60 hover:bg-white hover:dark:border-slate-500 transform hover:scale-105'}`}>
        <span className="text-sm font-semibold">{day}</span>
        <span className="font-bold text-2xl">{date}</span>
    </div>
)

const InfoModal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode; }> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="relative w-full max-w-sm dark:bg-slate-900/80 bg-slate-100/90 rounded-2xl p-6 dark:border border-slate-700 animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-cyan-400"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
        <h2 className="text-xl font-bold text-cyan-400">{title}</h2>
        <div className="dark:text-slate-300 text-slate-700 text-sm mt-4">{children}</div>
      </div>
    </div>
  );
};

const MatchCard: React.FC<{
    teamA: { name: string; logo: React.ReactNode };
    teamB: { name: string; logo: React.ReactNode };
    score: string;
    stage: string;
    sportIcon: React.ReactNode;
    onWatchClick: () => void;
    onStatsClick: () => void;
}> = ({ teamA, teamB, score, stage, sportIcon, onWatchClick, onStatsClick }) => (
    <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-2xl p-4 space-y-4 shadow-lg relative overflow-hidden">
        <div className="absolute top-2 right-2 opacity-50">{sportIcon}</div>
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10">{teamA.logo}</div>
                <span className="font-bold text-sm dark:text-white text-slate-800">{teamA.name}</span>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-xs dark:text-slate-400 text-slate-500 mb-1">{stage}</span>
                <div className="dark:bg-slate-900/70 bg-slate-200/70 dark:border border-slate-600 rounded-md px-4 py-1.5">
                    <span className="text-2xl font-bold dark:text-white text-slate-800 tracking-widest">{score}</span>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <span className="font-bold text-sm dark:text-white text-slate-800">{teamB.name}</span>
                <div className="w-10 h-10">{teamB.logo}</div>
            </div>
        </div>
        <div className="flex justify-center items-center gap-3">
            <button
              onClick={onWatchClick}
              className="flex-1 dark:bg-slate-700/80 bg-slate-300/80 dark:text-white text-slate-800 font-semibold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 hover:dark:bg-slate-600 hover:bg-slate-400 transition-all duration-200 transform hover:scale-105">
                Watch <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>
            <button 
              onClick={onStatsClick}
              className="flex-1 bg-cyan-500 text-black font-bold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 shadow-[0_0_10px_rgba(77,192,253,0.6)] hover:bg-cyan-400 transition-all duration-200 transform hover:scale-105">
                <div className="w-5 h-5 bg-black/10 rounded-full flex items-center justify-center">📊</div>
                Statistics
            </button>
        </div>
    </div>
);

const FlamingFootballIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4C14.0589 4 6 12.0589 6 22C6 31.9411 14.0589 40 24 40C33.9411 40 42 31.9411 42 22" stroke="url(#paint0_linear_1_2)" strokeWidth="2"/>
        <path d="M24 4C29.5228 4 34 12.0589 34 22C34 31.9411 29.5228 40 24 40" stroke="url(#paint1_linear_1_2)" strokeWidth="2"/>
        <path d="M6 22H42" stroke="url(#paint2_linear_1_2)" strokeWidth="2"/>
        <path d="M25.4375 42.6875C24.8125 43.125 24.5 44.0625 24.5 45C24.5 46.375 25.5625 47 26.6875 47C27.8125 47 28.8125 46.375 29.125 45.4375C30.625 41 29.6875 36.5 32.125 33.125C34.5625 29.75 39.5625 29.5 42.125 32.125C43.125 33.125 44.4375 33.5 45.5625 33.125C46.875 32.6875 47.5 31.625 47.1875 30.5C46.125 26.4375 42.25 25.375 38.6875 26.9375C35.125 28.5 33.0625 32.125 30.3125 34.6875C27.5625 37.25 25.875 40.5 25.4375 42.6875Z" fill="url(#paint3_linear_1_2)"/>
        <defs>
            <linearGradient id="paint0_linear_1_2" x1="24" y1="4" x2="24" y2="40" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBBF24"/>
                <stop offset="1" stopColor="#F59E0B"/>
            </linearGradient>
            <linearGradient id="paint1_linear_1_2" x1="29" y1="4" x2="29" y2="40" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBBF24"/>
                <stop offset="1" stopColor="#F59E0B"/>
            </linearGradient>
            <linearGradient id="paint2_linear_1_2" x1="24" y1="22" x2="24" y2="23" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBBF24"/>
                <stop offset="1" stopColor="#F59E0B"/>
            </linearGradient>
             <linearGradient id="paint3_linear_1_2" x1="36" y1="25" x2="29" y2="47" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FEC849"/>
                <stop offset="1" stopColor="#F13728"/>
            </linearGradient>
        </defs>
    </svg>
)

const ScheduleScreen: React.FC = () => {
    const [isWatchModalOpen, setIsWatchModalOpen] = useState(false);
    const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);
    const [selectedMatch, setSelectedMatch] = useState<string | null>(null);

    const handleWatchClick = (teamAName: string, teamBName: string) => {
        setSelectedMatch(`${teamAName} vs ${teamBName}`);
        setIsWatchModalOpen(true);
    };

     const handleStatsClick = () => {
        setIsStatsModalOpen(true);
    };

    return (
        <>
            <div className="pt-28 px-4 space-y-6">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <h1 className="text-3xl font-bold text-gradient-neon">12 May, 2023</h1>
                    </div>
                    <button className="p-2 dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg hover:dark:bg-slate-700/70 hover:bg-white transition-colors duration-200">
                        <CalendarIcon className="w-5 h-5 dark:text-white text-slate-800" />
                    </button>
                </div>

                <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4 pb-2">
                    <button className="flex-shrink-0 w-8 h-8 flex items-center justify-center dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-full transform hover:scale-110 hover:dark:bg-slate-700/80 hover:bg-white transition-all duration-200"><ArrowLeftIcon className="w-5 h-5 dark:text-white text-slate-800" /></button>
                    <DatePill day="Mon" date={11} />
                    <DatePill day="Tue" date={12} active />
                    <DatePill day="Wed" date={13} />
                    <DatePill day="Thu" date={14} />
                    <DatePill day="Fri" date={15} />
                    <button className="flex-shrink-0 w-8 h-8 flex items-center justify-center dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-full transform hover:scale-110 hover:dark:bg-slate-700/80 hover:bg-white transition-all duration-200"><ArrowRightIcon className="w-5 h-5 dark:text-white text-slate-800" /></button>
                </div>
                
                <div className="flex items-center justify-between dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg px-4 py-2">
                    <span className="font-semibold dark:text-white text-slate-800">Hockey</span>
                    <ChevronDownIcon className="w-5 h-5 dark:text-slate-400 text-slate-500" />
                </div>

                <div className="space-y-4">
                     <MatchCard 
                        teamA={{ name: "Crazy Tiger", logo: <CrazyTigerLogo /> }}
                        teamB={{ name: "Arizona's Dragons", logo: <ArizonaDragonsLogo /> }}
                        score="0 : 2"
                        stage="1/2 Finals"
                        sportIcon={<FlamingFootballIcon className="w-8 h-8" />}
                        onWatchClick={() => handleWatchClick("Crazy Tiger", "Arizona's Dragons")}
                        onStatsClick={handleStatsClick}
                     />
                     <MatchCard 
                        teamA={{ name: "Boston Military", logo: <BuffaloMilitaryLogo /> }}
                        teamB={{ name: "Buffalo Jackals", logo: <BuffaloJackalsLogo /> }}
                        score="2 : 3"
                        stage="1/2 Finals"
                        sportIcon={<FlamingFootballIcon className="w-8 h-8" />}
                        onWatchClick={() => handleWatchClick("Boston Military", "Buffalo Jackals")}
                        onStatsClick={handleStatsClick}
                     />
                </div>
                
                <div className="grid grid-cols-3 gap-3 dark:text-white text-slate-800 text-center text-xs">
                    <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-2 font-semibold">12.6</div>
                    <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-2 font-semibold">24.2</div>
                    <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-2 font-semibold">18.2</div>
                </div>

            </div>
            <WatchModal 
                isOpen={isWatchModalOpen}
                onClose={() => setIsWatchModalOpen(false)}
                matchTitle={selectedMatch}
            />
            <InfoModal
                isOpen={isStatsModalOpen}
                onClose={() => setIsStatsModalOpen(false)}
                title="Match Statistics"
            >
                Detailed match statistics, including player performance and team analytics, will be available here after the match has concluded.
            </InfoModal>
        </>
    );
};

export default ScheduleScreen;