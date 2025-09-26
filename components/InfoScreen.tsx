import React from 'react';
import { Screen } from '../types';
import { ArrowLeftIcon } from './icons/MiscIcons';

interface InfoScreenProps {
  setActiveScreen: (screen: Screen) => void;
}

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-4">
        <h2 className="text-lg font-bold text-cyan-400 mb-2 border-b-2 border-cyan-400/20 pb-2">{title}</h2>
        <div className="dark:text-slate-300 text-slate-600 space-y-2 text-sm">
            {children}
        </div>
    </div>
);

const InfoScreen: React.FC<InfoScreenProps> = ({ setActiveScreen }) => {
  return (
    <div className="pt-28 px-4 space-y-6 dark:text-white text-slate-800">
        <div className="flex items-center justify-center relative">
            <button 
                onClick={() => setActiveScreen(Screen.Home)} 
                className="absolute left-0 flex items-center gap-2 dark:text-slate-300 text-slate-600 hover:dark:text-cyan-400 hover:text-cyan-500 font-semibold transition-colors duration-200"
            >
                <ArrowLeftIcon className="w-5 h-5" />
                Back
            </button>
            <h1 className="text-2xl font-bold text-center">App Info</h1>
        </div>

        <div className="space-y-4">
            <InfoCard title="About The Game">
                <p>
                    Welcome to Neon Fantasy League! This is a next-generation fantasy sports experience where you manage your team, compete in leagues, and rise to the top.
                </p>
                <p>
                    Our platform combines deep statistical analysis with an engaging, hi-tech interface to bring you the best mobile gaming has to offer.
                </p>
            </InfoCard>

            <InfoCard title="How to Play">
                <ul className="list-disc list-inside space-y-1">
                    <li>Build your team on the 'Club' screen.</li>
                    <li>View upcoming matches in the 'Schedule' tab.</li>
                    <li>Track league standings and stats on the 'Transfer' screen.</li>
                    <li>Visit the 'Store' to purchase boosts and items.</li>
                    <li>Connect with friends in the 'Group' section.</li>
                </ul>
            </InfoCard>

            <InfoCard title="FAQ">
                <div className="space-y-2">
                    <p><strong>Q: How do I get more coins?</strong></p>
                    <p>A: You can earn coins by winning matches, completing daily goals, or purchasing them from the Store.</p>
                </div>
                 <div className="mt-4 space-y-2">
                    <p><strong>Q: What are gems used for?</strong></p>
                    <p>A: Gems are a premium currency used to buy exclusive items, speed up timers, and gain special advantages.</p>
                </div>
            </InfoCard>
        </div>
    </div>
  );
};

export default InfoScreen;
