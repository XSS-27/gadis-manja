import React from 'react';
import { DanaLogo, OvoLogo, GoPayLogo, ShopeePayLogo } from './icons/PaymentIcons';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: { name: string; price: string } | null;
  onConfirm: (paymentMethod: string) => void;
}

const PaymentOption: React.FC<{
    name: string;
    icon: React.ReactNode;
    onClick: () => void;
}> = ({ name, icon, onClick }) => (
    <button 
        onClick={onClick}
        className="w-full flex items-center gap-4 dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-3 hover:dark:bg-slate-700/70 hover:bg-white hover:dark:border-cyan-400 transition-all duration-300 transform hover:scale-105"
    >
        <div className="w-10 h-10 flex-shrink-0">{icon}</div>
        <span className="font-semibold dark:text-white text-slate-800">Pay with {name}</span>
        <span className="ml-auto text-slate-500 text-lg">&gt;</span>
    </button>
);

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, item, onConfirm }) => {
  if (!isOpen || !item) return null;

  const handlePayment = (method: string) => {
    onConfirm(method);
  };

  return (
    <div
      className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm dark:bg-slate-900/90 bg-slate-100/95 backdrop-blur-xl rounded-2xl p-6 dark:border border-slate-700 shadow-2xl dark:shadow-cyan-500/20 transition-colors duration-500 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-cyan-400 transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        <div>
            <h2 className="text-2xl font-bold dark:text-white text-slate-800">Confirm Purchase</h2>
            <p className="dark:text-slate-400 text-slate-500">You are about to purchase:</p>
        </div>
        
        <div className="dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-4 text-center">
            <p className="text-xl font-bold text-cyan-400">{item.name}</p>
            <p className="text-2xl font-black dark:text-white text-slate-800">{item.price}</p>
        </div>

        <div className="space-y-3">
             <PaymentOption name="DANA" icon={<DanaLogo />} onClick={() => handlePayment('DANA')} />
             <PaymentOption name="OVO" icon={<OvoLogo />} onClick={() => handlePayment('OVO')} />
             <PaymentOption name="GoPay" icon={<GoPayLogo />} onClick={() => handlePayment('GoPay')} />
             <PaymentOption name="ShopeePay" icon={<ShopeePayLogo />} onClick={() => handlePayment('ShopeePay')} />
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;