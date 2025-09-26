import React, { useState, useEffect } from 'react';
import { GemIcon, CoinIcon } from './icons/MiscIcons';
import PaymentModal from './PaymentModal';

interface StoreItem {
    icon: React.ReactNode;
    title: string;
    amount: string;
    price: string;
    bgColor: string;
    shadowColor: string;
}

interface Purchase {
    name: string;
    price: string;
    date: string;
}

const gemPacks: StoreItem[] = [
    { icon: <GemIcon className="w-full h-full text-orange-400" />, title: "Gem Pouch", amount: "100 Gems", price: "$0.99", bgColor: "bg-orange-400", shadowColor: "rgba(251,146,60,0.6)" },
    { icon: <GemIcon className="w-full h-full text-orange-400" />, title: "Gem Sack", amount: "550 Gems", price: "$4.99", bgColor: "bg-orange-400", shadowColor: "rgba(251,146,60,0.6)" },
    { icon: <GemIcon className="w-full h-full text-orange-400" />, title: "Gem Chest", amount: "1200 Gems", price: "$9.99", bgColor: "bg-orange-400", shadowColor: "rgba(251,146,60,0.6)" },
];

const coinBundles: StoreItem[] = [
    { icon: <CoinIcon className="w-full h-full text-lime-400" />, title: "Coin Stack", amount: "10,000", price: "$0.99", bgColor: "bg-lime-400", shadowColor: "rgba(168,250,56,0.6)" },
    { icon: <CoinIcon className="w-full h-full text-lime-400" />, title: "Coin Pile", amount: "60,000", price: "$4.99", bgColor: "bg-lime-400", shadowColor: "rgba(168,250,56,0.6)" },
    { icon: <CoinIcon className="w-full h-full text-lime-400" />, title: "Coin Mountain", amount: "150,000", price: "$9.99", bgColor: "bg-lime-400", shadowColor: "rgba(168,250,56,0.6)" },
];

const StoreCard: React.FC<{
    item: StoreItem;
    onPurchase: () => void;
}> = ({ item, onPurchase }) => (
    <div className={`relative flex-1 min-w-[140px] dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-2xl p-4 flex flex-col items-center justify-center text-center space-y-2 overflow-hidden transform hover:scale-105 transition-transform duration-300`}>
        <div className={`absolute -top-8 -left-8 w-24 h-24 ${item.bgColor} rounded-full blur-2xl opacity-40`}></div>
        <div className="relative w-12 h-12">{item.icon}</div>
        <div>
            <p className="font-bold dark:text-white text-slate-800">{item.title}</p>
            <p className="text-sm dark:text-slate-300 text-slate-600 font-semibold">{item.amount}</p>
        </div>
        <button 
            onClick={onPurchase}
            className={`w-full ${item.bgColor} text-black font-bold py-2 rounded-lg text-sm shadow-[0_0_15px_${item.shadowColor}] hover:opacity-90 transition-opacity duration-200`}
        >
            {item.price}
        </button>
    </div>
);

const StoreScreen: React.FC = () => {
    const [purchaseHistory, setPurchaseHistory] = useState<Purchase[]>([]);
    const [showHistory, setShowHistory] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<{ name: string; price: string } | null>(null);


    useEffect(() => {
        const savedHistory = localStorage.getItem('purchaseHistory');
        if (savedHistory) {
            setPurchaseHistory(JSON.parse(savedHistory));
        }
    }, []);

    const handlePurchaseClick = (item: { title: string, price: string }) => {
        setSelectedItem({ name: item.title, price: item.price });
        setIsPaymentModalOpen(true);
    };

    const confirmPurchase = (paymentMethod: string) => {
        if (!selectedItem) return;

        const newPurchase: Purchase = {
            name: selectedItem.name,
            price: selectedItem.price,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        };

        const updatedHistory = [newPurchase, ...purchaseHistory];
        setPurchaseHistory(updatedHistory);
        localStorage.setItem('purchaseHistory', JSON.stringify(updatedHistory));
        
        alert(`Purchase of ${selectedItem.name} for ${selectedItem.price} with ${paymentMethod} confirmed! It has been added to your history.`);
        setIsPaymentModalOpen(false);
        setSelectedItem(null);
    };

    return (
        <>
            <div className="pt-28 px-4 space-y-8 dark:text-white text-slate-800">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gradient-neon">Store</h1>
                    <button 
                        onClick={() => setShowHistory(!showHistory)}
                        className="flex items-center gap-2 dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg px-3 py-1.5 text-sm font-semibold hover:dark:bg-slate-700/70 hover:bg-white transition-colors duration-200"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.092 1.21-.138 2.43-.138 3.662v.513a5.25 5.25 0 002.219 4.219l2.122 1.589a1.06 1.06 0 001.26 0l2.122-1.589a5.25 5.25 0 002.219-4.219v-.513z" /></svg>
                        <span>History</span>
                    </button>
                </div>
                
                {showHistory && (
                    <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-2xl p-4 space-y-3 animate-slide-in-down">
                        <h2 className="font-bold text-lg text-cyan-400">Purchase History</h2>
                        {purchaseHistory.length > 0 ? (
                            <ul className="space-y-2 max-h-48 overflow-y-auto pr-2">
                                {purchaseHistory.map((item, index) => (
                                    <li key={index} className="flex justify-between items-center text-sm dark:bg-slate-900/50 bg-slate-200/50 p-2 rounded-md">
                                        <div>
                                            <p className="font-semibold">{item.name}</p>
                                            <p className="text-xs dark:text-slate-400 text-slate-500">{item.date}</p>
                                        </div>
                                        <p className="font-bold text-lime-400">{item.price}</p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm dark:text-slate-400 text-slate-500 text-center py-4">You have no recent purchases.</p>
                        )}
                    </div>
                )}


                {/* Special Offer */}
                <div className="relative dark:bg-gradient-to-br dark:from-cyan-500/30 dark:to-blue-600/30 bg-gradient-to-br from-cyan-200 to-blue-300 p-4 rounded-2xl flex items-center gap-4 dark:border border-cyan-400/50 shadow-lg dark:shadow-cyan-500/20">
                     <div className="relative w-20 h-20 flex-shrink-0">
                        <GemIcon className="w-full h-full text-orange-400 drop-shadow-lg" />
                        <div className="absolute inset-0 bg-orange-400/50 rounded-full blur-xl"></div>
                     </div>
                     <div>
                        <h2 className="font-extrabold text-lg">STARTER PACK</h2>
                        <p className="text-sm dark:text-slate-200 text-slate-700 mb-2">Get a head start with this exclusive one-time offer!</p>
                        <button 
                            onClick={() => handlePurchaseClick({ title: 'STARTER PACK', price: '$4.99' })}
                            className="bg-orange-400 text-black font-bold px-4 py-1.5 rounded-md text-sm shadow-[0_0_15px_rgba(251,146,60,0.6)] hover:bg-orange-300 transition-colors duration-200"
                        >
                            $4.99
                        </button>
                     </div>
                </div>

                {/* Gem Packs */}
                <div className="space-y-4">
                    <h2 className="font-bold text-lg">Gem Packs</h2>
                    <div className="flex gap-4 overflow-x-auto scrollbar-hide -mx-4 px-4 pb-2">
                        {gemPacks.map(item => (
                            <StoreCard 
                                key={item.title}
                                item={item}
                                onPurchase={() => handlePurchaseClick(item)}
                            />
                        ))}
                    </div>
                </div>

                {/* Coin Bundles */}
                <div className="space-y-4">
                    <h2 className="font-bold text-lg">Coin Bundles</h2>
                     <div className="flex gap-4 overflow-x-auto scrollbar-hide -mx-4 px-4 pb-2">
                        {coinBundles.map(item => (
                            <StoreCard 
                                key={item.title}
                                item={item}
                                onPurchase={() => handlePurchaseClick(item)}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <PaymentModal 
                isOpen={isPaymentModalOpen}
                onClose={() => setIsPaymentModalOpen(false)}
                item={selectedItem}
                onConfirm={confirmPurchase}
            />
        </>
    );
};

export default StoreScreen;