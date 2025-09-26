import React from 'react';

interface WatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  matchTitle: string | null;
}

const WatchModal: React.FC<WatchModalProps> = ({ isOpen, onClose, matchTitle }) => {
  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[374px] dark:bg-slate-900/90 bg-slate-100/95 backdrop-blur-xl rounded-2xl p-4 dark:border border-slate-700 shadow-2xl dark:shadow-red-500/20 transition-colors duration-500 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold dark:text-white text-slate-800">{matchTitle}</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-red-500 transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        {/* Placeholder Video Player */}
        <div className="aspect-video w-full bg-black rounded-lg flex flex-col items-center justify-center dark:text-slate-400 text-slate-500 relative overflow-hidden">
            <div className="absolute top-2 left-3 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></span>
                <span className="text-xs font-bold text-red-500 uppercase tracking-wider">LIVE</span>
            </div>
          
            {/* Play Button Overlay */}
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <button className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transform hover:scale-110 transition-all duration-300">
                    <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" /></svg>
                </button>
            </div>

            <p className="text-sm">Video stream placeholder</p>
            <div className="absolute bottom-2 left-0 right-0 px-3 flex items-center justify-between text-xs text-slate-300">
                <span>01:17:34</span>
                <div className="flex items-center gap-2">
                    <span>HD</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 0h-4m4 0l-5-5" /></svg>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WatchModal;
