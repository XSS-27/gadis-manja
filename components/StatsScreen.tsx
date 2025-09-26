import React, { useState } from 'react';
import { ChevronDownIcon } from './icons/MiscIcons';
import { EagleLogo } from './icons/TeamIcons';

const TabButton: React.FC<{ label: string; isActive: boolean; onClick: () => void }> = ({ label, isActive, onClick }) => (
    <button onClick={onClick} className={`pb-2 text-sm font-bold transition-colors duration-300 ${isActive ? 'text-cyan-400 border-b-2 border-cyan-400' : 'dark:text-slate-400 text-slate-500 hover:dark:text-white hover:text-slate-800'}`}>
        {label}
    </button>
);

const StatsCard: React.FC<{ value: number; label: string; color: 'green' | 'red' }> = ({ value, label, color }) => {
    const colorClasses = {
        green: 'border-green-400/50 shadow-green-500/30 text-green-400',
        red: 'border-red-400/50 shadow-red-500/30 text-red-400',
    };
    return (
        <div className={`flex-1 dark:bg-slate-800/50 bg-white/70 border ${colorClasses[color]} rounded-xl p-3 text-center`}>
            <p className="text-xs dark:text-slate-300 text-slate-600">{label}</p>
            <p className={`text-3xl font-bold`}>{value}</p>
        </div>
    );
};

const StandingsRow: React.FC<{ team: string; p: number; k: number; d: number; s: string; glas: string; pos: number; isHighlighted?: boolean }> = 
({ team, p, k, d, s, glas, pos, isHighlighted }) => (
    <tr className={`border-b dark:border-slate-700 border-slate-200 ${isHighlighted ? 'bg-cyan-500/10' : ''}`}>
        <td className="py-2.5 px-2 text-left flex items-center gap-2">
            <span className="font-bold">{pos}</span>
            <div className={`w-4 h-4 rounded-full ${isHighlighted ? 'bg-green-400' : 'dark:bg-slate-600 bg-slate-300'}`}></div>
            <span>{team}</span>
        </td>
        <td className="py-2.5 px-2 text-center">{p}</td>
        <td className="py-2.5 px-2 text-center">{k}</td>
        <td className="py-2.5 px-2 text-center">{d}</td>
        <td className="py-2.5 px-2 text-center">{s}</td>
        <td className="py-2.5 px-2 text-center">{glas}</td>
    </tr>
);

const StatsScreen: React.FC = () => {
    const [activeTab, setActiveTab] = useState('TOURNAMENTS');
    return (
        <div className="pt-28 px-4 space-y-5 dark:text-white text-slate-800">
            <h1 className="text-2xl font-bold text-gradient-neon">League level 15</h1>
            <nav className="flex items-center justify-between border-b dark:border-slate-700 border-slate-200">
                <TabButton label="CALENDAR" isActive={activeTab === 'CALENDAR'} onClick={() => setActiveTab('CALENDAR')} />
                <TabButton label="TOURNAMENTS" isActive={activeTab === 'TOURNAMENTS'} onClick={() => setActiveTab('TOURNAMENTS')} />
                <TabButton label="PLAYOFFS" isActive={activeTab === 'PLAYOFFS'} onClick={() => setActiveTab('PLAYOFFS')} />
                <TabButton label="STATISTICS" isActive={activeTab === 'STATISTICS'} onClick={() => setActiveTab('STATISTICS')} />
            </nav>
            
            <p className="text-center text-xs dark:text-slate-400 text-slate-500 -mt-3">
                Displaying content for: <span className="font-bold text-cyan-400">{activeTab}</span>
            </p>

            <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12"><EagleLogo /></div>
                        <div>
                            <h2 className="font-bold text-lg">Fast Eagle Wings</h2>
                            <p className="text-xs dark:text-slate-400 text-slate-500">The NHL Draft Lottery is a weighted lottery...</p>
                        </div>
                    </div>
                    <button className="flex items-center gap-1 text-sm dark:text-slate-300 text-slate-600 p-1 -m-1 rounded-md hover:dark:bg-slate-700/50 hover:bg-slate-200/50 hover:dark:text-white hover:text-slate-900 transition-all duration-200">
                        22 <ChevronDownIcon className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-between gap-4">
                <StatsCard value={21} label="Victories" color="green" />
                <div className="flex flex-col items-center">
                    <span className="text-xs dark:text-slate-400 text-slate-500">Games</span>
                    <span className="text-5xl font-extrabold text-shadow-neon-cyan">24</span>
                </div>
                <StatsCard value={3} label="Defeats" color="red" />
            </div>

             <div className="space-y-2">
                <span className="text-sm font-semibold dark:text-slate-300 text-slate-600">Team Position</span>
                <div className="w-full dark:bg-slate-700 bg-slate-300 rounded-full h-2.5 relative dark:border border-slate-600">
                    <div className="bg-green-500 h-full rounded-full shadow-[0_0_8px_rgba(34,197,94,0.7)]" style={{ width: `70%` }}></div>
                    <div className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-2 border-green-400 flex items-center justify-center text-black text-xs font-bold">28</div>
                </div>
            </div>

            <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-2xl overflow-hidden">
                <table className="w-full text-xs dark:text-slate-300 text-slate-700">
                    <thead className="dark:bg-slate-900/50 bg-slate-200/50">
                        <tr>
                            <th className="py-2 px-2 text-left font-semibold">Team</th>
                            <th className="py-2 px-2 text-center font-semibold">P</th>
                            <th className="py-2 px-2 text-center font-semibold">K</th>
                            <th className="py-2 px-2 text-center font-semibold">D</th>
                            <th className="py-2 px-2 text-center font-semibold">S</th>
                            <th className="py-2 px-2 text-center font-semibold">GLAS</th>
                        </tr>
                    </thead>
                    <tbody>
                        <StandingsRow team="Eagle" p={21} k={14} d={7} s="52/39" glas="28" pos={1} isHighlighted />
                        <StandingsRow team="Alliga" p={21} k={13} d={8} s="40/28" glas="26" pos={2} />
                        <StandingsRow team="Falcon" p={20} k={15} d={5} s="37/23" glas="30" pos={3} />
                        <StandingsRow team="Dragon" p={20} k={15} d={5} s="37/23" glas="30" pos={4} />
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default StatsScreen;