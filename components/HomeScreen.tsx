import React, { useState, useRef, useEffect } from 'react';
import { GoalsIcon, LeagueIcon, FriendsIcon, GiftIcon } from './icons/MiscIcons';
import { SharkLogoIcon, FighterLogo, FalconTeamLogo, AlligatorLogo } from './icons/TeamIcons';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-sm dark:bg-slate-900/80 bg-slate-100/90 backdrop-blur-xl rounded-2xl p-6 dark:border border-slate-700 shadow-2xl dark:shadow-cyan-500/20 transition-colors duration-500 space-y-4 animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-cyan-400 transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <h2 className="text-xl font-bold text-cyan-400">{title}</h2>
        <div className="dark:text-slate-300 text-slate-700 text-sm">
            {children}
        </div>
      </div>
    </div>
  );
};

const InfoButton: React.FC<{ icon: React.ReactNode, label: string, onClick: () => void }> = ({ icon, label, onClick }) => (
    <button onClick={onClick} className="flex items-center justify-center gap-2 flex-1 dark:bg-slate-800/50 bg-white/70 dark:border-2 border dark:border-slate-700 border-slate-200 rounded-xl py-2.5 font-semibold dark:text-white text-slate-800 hover:dark:bg-slate-700/70 hover:bg-white transform hover:scale-105 transition-all duration-200">
        {icon}
        <span>{label}</span>
    </button>
);

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
    <div className="w-full dark:bg-slate-700 bg-slate-300 rounded-full h-2.5 relative overflow-hidden dark:border border-slate-600">
        <div 
            className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full shadow-[0_0_8px_rgba(77,192,253,0.7)]" 
            style={{ width: `${progress}%` }}
        ></div>
    </div>
);

const DailyRewardCard: React.FC<{day: string, icon: React.ReactNode, claimed?: boolean, active?: boolean, onClick: () => void}> = ({ day, icon, claimed = false, active = false, onClick }) => (
    <button onClick={onClick} className={`relative flex-1 flex flex-col items-center justify-center gap-1 dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-2 transition-transform duration-200 transform hover:scale-110 ${claimed ? 'opacity-50' : ''} ${active ? 'border-2 border-cyan-400 shadow-[0_0_10px_rgba(77,192,253,0.5)]' : ''}`}>
        <p className="text-xs font-bold dark:text-slate-400 text-slate-500">{day}</p>
        <div className="w-8 h-8">{icon}</div>
        {claimed && <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center text-white font-bold text-xs">✓</div>}
    </button>
);

const QuickStat: React.FC<{ label: string, value: string, icon: React.ReactNode, onClick: () => void }> = ({ label, value, icon, onClick }) => (
    <button onClick={onClick} className="flex-1 flex flex-col items-center dark:bg-slate-900/50 bg-slate-200/50 p-2 rounded-lg transition-transform duration-200 transform hover:scale-105 hover:dark:bg-slate-800/80">
        <div className="w-6 h-6 dark:text-cyan-400 text-cyan-500 mb-1">{icon}</div>
        <p className="text-xl font-bold">{value}</p>
        <p className="text-xs dark:text-slate-400 text-slate-500">{label}</p>
    </button>
);

const HomeScreen: React.FC = () => {
    const [playerName, setPlayerName] = useState('PLAYER 18649809');
    const [isEditingName, setIsEditingName] = useState(false);
    const [inputName, setInputName] = useState(playerName);
    const inputRef = useRef<HTMLInputElement>(null);
    const [modalContent, setModalContent] = useState<{ title: string; content: React.ReactNode } | null>(null);

    useEffect(() => {
        if (isEditingName && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditingName]);

    const handleSaveName = () => {
        setPlayerName(inputName);
        setIsEditingName(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSaveName();
        }
    };

    const handleRewardClick = (day: string, claimed: boolean, active: boolean) => {
        let title = `Reward for ${day}`;
        let content;
        if (claimed) {
            content = "You have already claimed this reward for today. Come back tomorrow for more!";
        } else if (active) {
            content = "Congratulations! You've received 100 Coins! This has been added to your balance.";
            // In a real app, you would update the user's coin balance here.
        } else {
            content = "This reward is not yet available. Please check back on the correct day.";
        }
        setModalContent({ title, content });
    };

    return (
        <>
            <div className="pt-28 px-4 space-y-6 dark:text-white text-slate-800">
                <div className="flex flex-col items-center text-center">
                    <div className="relative w-32 h-32 mb-3">
                        <div className="absolute inset-0 rounded-full bg-cyan-400 blur-2xl opacity-60"></div>
                        <div className="absolute inset-0 rounded-full border-4 border-cyan-400 animate-pulse opacity-50"></div>
                        <div className="absolute inset-2 rounded-full border-2 border-cyan-400/50"></div>
                        <div className="relative w-full h-full p-2">
                            <SharkLogoIcon />
                        </div>
                        <div className="absolute -bottom-1 -left-1 w-10 h-10 bg-gradient-to-br dark:from-slate-700 from-slate-200 dark:to-slate-900 to-slate-400 rounded-full flex items-center justify-center border-2 dark:border-slate-600 border-slate-300">
                            <span className="font-bold text-lime-400 text-lg shadow-[0_0_8px_rgba(168,250,56,0.7)]">28</span>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-10 h-10 bg-gradient-to-br dark:from-slate-700 from-slate-200 dark:to-slate-900 to-slate-400 rounded-full flex items-center justify-center border-2 dark:border-slate-600 border-slate-300">
                            <GiftIcon className="w-6 h-6 text-yellow-400"/>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {isEditingName ? (
                            <div className="flex items-center gap-2">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={inputName}
                                    onChange={(e) => setInputName(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    onBlur={handleSaveName}
                                    className="dark:bg-slate-900/80 bg-slate-200/80 text-lg font-bold text-center rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                                />
                            </div>
                        ) : (
                            <h2 className="font-bold text-lg">{playerName}</h2>
                        )}
                        <button onClick={() => setIsEditingName(!isEditingName)} className="p-1 rounded-full hover:dark:bg-slate-700/50 hover:bg-slate-200/50">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>
                        </button>
                    </div>
                    <p className="text-sm dark:text-slate-400 text-slate-500">TEAM STATUS</p>
                </div>


                <div className="flex items-center gap-3">
                    <InfoButton icon={<GoalsIcon className="w-5 h-5"/>} label="GOALS" onClick={() => setModalContent({ title: 'Daily Goals', content: 'Complete daily goals to earn coins, gems, and other exclusive rewards. Check back every day for new challenges!' })} />
                    <InfoButton icon={<LeagueIcon className="w-5 h-5"/>} label="LEAGUE" onClick={() => setModalContent({ title: 'League Info', content: 'The League is where you compete against other players to climb the ranks. Win matches to earn points and get promoted to higher divisions for better prizes.' })}/>
                    <InfoButton icon={<FriendsIcon className="w-5 h-5"/>} label="FRIENDS" onClick={() => setModalContent({ title: 'Friends', content: 'Connect with friends to challenge them to friendly matches, exchange gifts, and see their progress. Find your friends in the Group tab.' })}/>
                </div>

                <div className="dark:bg-slate-800/50 bg-white/70 dark:border-2 border dark:border-slate-700 border-slate-200 rounded-2xl p-4 backdrop-blur-sm">
                    <h3 className="font-bold text-cyan-400 mb-3">Daily Rewards</h3>
                    <div className="flex gap-2">
                        <DailyRewardCard day="MON" icon={<GoalsIcon />} claimed onClick={() => handleRewardClick('Monday', true, false)} />
                        <DailyRewardCard day="TUE" icon={<LeagueIcon />} claimed onClick={() => handleRewardClick('Tuesday', true, false)} />
                        <DailyRewardCard day="WED" icon={<FriendsIcon />} active onClick={() => handleRewardClick('Wednesday', false, true)} />
                        <DailyRewardCard day="THU" icon={<GoalsIcon />} onClick={() => handleRewardClick('Thursday', false, false)} />
                        <DailyRewardCard day="FRI" icon={<LeagueIcon />} onClick={() => handleRewardClick('Friday', false, false)} />
                    </div>
                </div>
                
                <div className="dark:bg-slate-800/50 bg-white/70 dark:border-2 border dark:border-slate-700 border-slate-200 rounded-2xl p-4 backdrop-blur-sm">
                    <h3 className="font-bold text-cyan-400 mb-3">Quick Stats</h3>
                    <div className="flex gap-3">
                        <QuickStat label="Win Rate" value="68%" icon={<svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>} onClick={() => setModalContent({ title: 'Win Rate', content: 'This is the percentage of matches you have won out of the total matches played. Keep it high to intimidate your opponents!' })} />
                        <QuickStat label="Matches" value="152" icon={<svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} onClick={() => setModalContent({ title: 'Matches Played', content: 'This is the total number of league and friendly matches you have completed. More matches mean more experience!' })} />
                        <QuickStat label="Top Rank" value="#42" icon={<svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a9.75 9.75 0 100-13.5h9a9.75 9.75 0 100 13.5zM15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} onClick={() => setModalContent({ title: 'Top Rank', content: 'This is the highest rank you have achieved in the competitive league. Aim for #1!' })} />
                    </div>
                </div>

                <div className="space-y-4">
                    <button onClick={() => setModalContent({ title: 'Past Match Details', content: 'You were defeated in a close match (2:3). Check the full statistics in the Schedule screen to analyze your performance and improve your strategy for next time.' })} className="w-full text-left dark:bg-slate-800/50 bg-white/70 dark:border-2 border dark:border-slate-700 border-slate-200 rounded-2xl p-4 backdrop-blur-sm transition-transform duration-200 transform hover:scale-105 hover:dark:border-cyan-400">
                        <h3 className="text-center font-bold text-cyan-400 dark:bg-slate-900/50 bg-slate-200/50 rounded-lg py-2 mb-4">Past match</h3>
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col items-center w-1/3">
                                <div className="w-10 h-10 mb-1"><FighterLogo /></div>
                                <span className="text-xs font-semibold">Player</span>
                                <span className="text-xs dark:text-slate-400 text-slate-500">18649809</span>
                            </div>
                            <div className="text-4xl font-black">2:3</div>
                            <div className="flex flex-col items-center w-1/3">
                                 <div className="w-10 h-10 mb-1"><FighterLogo /></div>
                                <span className="text-xs font-semibold">Player</span>
                                <span className="text-xs dark:text-slate-400 text-slate-500">18359787</span>
                            </div>
                        </div>
                    </button>

                    <button onClick={() => setModalContent({ title: 'Upcoming League Game', content: 'Your next league game is against a tough opponent. The readiness meter shows your team\'s preparation level. Improve it by training your players and setting your best tactics!' })} className="w-full text-left dark:bg-slate-800/50 bg-white/70 dark:border-2 border dark:border-slate-700 border-slate-200 rounded-2xl p-4 backdrop-blur-sm transition-transform duration-200 transform hover:scale-105 hover:dark:border-cyan-400">
                        <h3 className="text-center font-bold text-cyan-400 dark:bg-slate-900/50 bg-slate-200/50 rounded-lg py-2 mb-4">Upcoming league game</h3>
                         <div className="flex items-center justify-between mb-4">
                            <div className="flex flex-col items-center w-1/3">
                                 <div className="w-16 h-16"><FalconTeamLogo /></div>
                                <span className="text-xs font-semibold">Player</span>
                                <span className="text-xs dark:text-slate-400 text-slate-500">18649809</span>
                                 <span className="mt-1 text-xs font-bold text-green-400">(22/82)</span>
                            </div>
                            <div className="text-2xl font-black dark:text-slate-500 text-slate-400">VS</div>
                            <div className="flex flex-col items-center w-1/3">
                                 <div className="w-16 h-16"><AlligatorLogo /></div>
                                <span className="text-xs font-semibold">Player</span>
                                <span className="text-xs dark:text-slate-400 text-slate-500">18359787</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-xs dark:text-slate-300 text-slate-600 whitespace-nowrap">Readiness for the match</span>
                            <ProgressBar progress={46} />
                            <span className="text-sm font-bold">46%</span>
                        </div>
                    </button>
                </div>
            </div>
            <InfoModal 
                isOpen={!!modalContent}
                onClose={() => setModalContent(null)}
                title={modalContent?.title || ''}
            >
                {modalContent?.content}
            </InfoModal>
        </>
    );
};

export default HomeScreen;