import React from 'react';
import { Screen } from '../types';
import { ArrowLeftIcon } from './icons/MiscIcons';

interface DeveloperScreenProps {
  setActiveScreen: (screen: Screen) => void;
}

const developers = [
    {
        name: 'GADIS MANJA',
        title: 'Lead Mobile Developer',
        email: 'contact@gadismanja.dev',
        github: 'gadismanja',
        website: 'gadismanja.dev',
    },
    {
        name: 'muh aslim',
        title: 'Backend Developer',
        email: 'contact@muhaslim.dev',
        github: 'muhaslim',
        website: 'muhaslim.dev',
    },
    {
        name: 'xss-27',
        title: 'UI/UX Designer',
        email: 'contact@xss-27.design',
        github: 'xss-27',
        website: 'xss-27.design',
    },
];

const DeveloperCard: React.FC<{ dev: typeof developers[0] }> = ({ dev }) => (
    <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-4 space-y-3 text-left w-full">
        <div>
            <h2 className="text-xl font-bold text-cyan-400">{dev.name}</h2>
            <p className="dark:text-slate-400 text-slate-500 text-sm">{dev.title}</p>
        </div>
        <div className="space-y-2">
            <a href={`mailto:${dev.email}`} className="flex items-center gap-3 text-sm hover:text-cyan-400 transition-colors"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>{dev.email}</a>
            <a href={`https://github.com/${dev.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm hover:text-cyan-400 transition-colors"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>github.com/{dev.github}</a>
            <a href={`https://${dev.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm hover:text-cyan-400 transition-colors"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m-9 9a9 9 0 019-9" /></svg>{dev.website}</a>
        </div>
    </div>
);


const DeveloperScreen: React.FC<DeveloperScreenProps> = ({ setActiveScreen }) => {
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
            <h1 className="text-2xl font-bold text-center">Our Team</h1>
        </div>

        <div className="space-y-4">
            {developers.map(dev => <DeveloperCard key={dev.name} dev={dev} />)}
        </div>

    </div>
  );
};

export default DeveloperScreen;
