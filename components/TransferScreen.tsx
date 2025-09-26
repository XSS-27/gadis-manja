import React, { useState } from 'react';
import { CoinIcon } from './icons/MiscIcons';

type PlayerPosition = 'GK' | 'DEF' | 'MID' | 'FWD';

interface Player {
    id: number;
    name: string;
    avatar: string;
    position: PlayerPosition;
    skill: number;
    potential: number;
    age: number;
    buyNowPrice: number;
    currentBid: number;
}

const mockPlayers: Player[] = [
    { id: 1, name: 'Alex Hunter', avatar: 'https://i.pravatar.cc/150?img=11', position: 'FWD', skill: 92, potential: 95, age: 24, buyNowPrice: 150000, currentBid: 85000 },
    { id: 2, name: 'Ben Carter', avatar: 'https://i.pravatar.cc/150?img=12', position: 'MID', skill: 88, potential: 93, age: 22, buyNowPrice: 120000, currentBid: 72000 },
    { id: 3, name: 'Leo Martinez', avatar: 'https://i.pravatar.cc/150?img=13', position: 'DEF', skill: 85, potential: 88, age: 28, buyNowPrice: 90000, currentBid: 55000 },
    { id: 4, name: 'Sam Jones', avatar: 'https://i.pravatar.cc/150?img=14', position: 'GK', skill: 89, potential: 91, age: 26, buyNowPrice: 110000, currentBid: 68000 },
    { id: 5, name: 'Chris Rogers', avatar: 'https://i.pravatar.cc/150?img=15', position: 'FWD', skill: 84, potential: 90, age: 21, buyNowPrice: 95000, currentBid: 61000 },
    { id: 6, name: 'Nico Williams', avatar: 'https://i.pravatar.cc/150?img=16', position: 'MID', skill: 90, potential: 94, age: 23, buyNowPrice: 140000, currentBid: 82000 },
];

const positionColors: Record<PlayerPosition, string> = {
    GK: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    DEF: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    MID: 'bg-green-500/20 text-green-400 border-green-500/30',
    FWD: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const Stat: React.FC<{ label: string, value: number | string, colorClass: string }> = ({ label, value, colorClass }) => (
    <div className="text-center">
        <p className="text-xs dark:text-slate-400 text-slate-500">{label}</p>
        <p className={`font-bold text-lg ${colorClass}`}>{value}</p>
    </div>
);

const PlayerCard: React.FC<{ player: Player; onBuy: (player: Player) => void; onBid: (player: Player) => void; }> = ({ player, onBuy, onBid }) => {
    return (
        <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-2xl p-3 space-y-3 shadow-lg">
            <div className="flex items-center gap-3">
                <div className="relative">
                    <img src={player.avatar} alt={player.name} className="w-16 h-16 rounded-full object-cover border-2 dark:border-slate-600 border-slate-300" />
                    <div className={`absolute -bottom-1 -right-1 px-1.5 py-0.5 text-xs font-bold rounded-md border ${positionColors[player.position]}`}>{player.position}</div>
                </div>
                <div className="flex-1">
                    <p className="font-bold text-lg dark:text-white text-slate-800">{player.name}</p>
                    <div className="flex justify-around items-center dark:bg-slate-900/50 bg-slate-200/50 rounded-lg p-1 mt-1">
                        <Stat label="SKL" value={player.skill} colorClass="text-cyan-400" />
                        <Stat label="POT" value={player.potential} colorClass="text-lime-400" />
                        <Stat label="AGE" value={player.age} colorClass="dark:text-slate-300 text-slate-600" />
                    </div>
                </div>
            </div>
             <div className="flex justify-between items-center text-sm">
                <div className="text-center">
                    <p className="text-xs dark:text-slate-400 text-slate-500">Current Bid</p>
                    <p className="font-semibold text-orange-400">{player.currentBid.toLocaleString()}</p>
                </div>
                <div className="text-center">
                    <p className="text-xs dark:text-slate-400 text-slate-500">Buy Now</p>
                    <p className="font-semibold text-lime-400">{player.buyNowPrice.toLocaleString()}</p>
                </div>
            </div>
            <div className="flex gap-3">
                <button onClick={() => onBid(player)} className="flex-1 dark:bg-slate-700/80 bg-slate-300/80 font-bold py-2 rounded-lg hover:dark:bg-slate-600 hover:bg-slate-400 transition-colors duration-200">Bid</button>
                <button onClick={() => onBuy(player)} className="flex-1 bg-cyan-500 text-black font-bold py-2 rounded-lg shadow-[0_0_10px_rgba(77,192,253,0.6)] hover:bg-cyan-400 transition-colors duration-200">Buy Now</button>
            </div>
        </div>
    );
}

const TransferScreen: React.FC = () => {
    const [players, setPlayers] = useState<Player[]>(mockPlayers);
    const [userCoins, setUserCoins] = useState(500000);
    const [searchTerm, setSearchTerm] = useState('');

    const handleBuyPlayer = (player: Player) => {
        if (userCoins >= player.buyNowPrice) {
            setUserCoins(prevCoins => prevCoins - player.buyNowPrice);
            setPlayers(prevPlayers => prevPlayers.filter(p => p.id !== player.id));
            alert(`Congratulations! You have signed ${player.name} for ${player.buyNowPrice.toLocaleString()} coins.`);
        } else {
            alert("Insufficient coins! You cannot afford this player.");
        }
    };

    const handleBidOnPlayer = (player: Player) => {
        const bidAmount = player.currentBid + 5000;
        if (userCoins >= bidAmount) {
             alert(`You have placed a bid of ${bidAmount.toLocaleString()} coins on ${player.name}.`);
             // In a real app, this would involve more complex logic.
        } else {
             alert("Insufficient coins to place a bid!");
        }
    };

    const filteredPlayers = players.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="pt-28 px-4 space-y-6 dark:text-white text-slate-800">
            <h1 className="text-2xl font-bold text-center text-gradient-neon">Transfer Market</h1>

            <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-2 flex justify-center items-center gap-2">
                 <CoinIcon className="w-6 h-6 text-lime-400" />
                 <span className="font-bold text-lg">{userCoins.toLocaleString()}</span>
            </div>

             <div className="relative">
                <input
                    type="text"
                    placeholder="Search players..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-colors duration-300"
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 dark:text-slate-400 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            {filteredPlayers.length > 0 ? (
                <div className="space-y-4">
                    {filteredPlayers.map(player => <PlayerCard key={player.id} player={player} onBuy={handleBuyPlayer} onBid={handleBidOnPlayer} />)}
                </div>
            ) : (
                 <p className="text-center dark:text-slate-400 text-slate-500 py-8">No players found or all players have been purchased.</p>
            )}
        </div>
    );
};

export default TransferScreen;