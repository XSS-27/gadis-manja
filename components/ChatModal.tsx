import React, { useState, useRef, useEffect } from 'react';
import type { Message } from './GroupScreen';

interface ChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    friend: {
        id: number;
        name: string;
        status: 'Online' | 'Offline';
        avatar: string;
    };
    messages: Message[];
    onSendMessage: (friendId: number, text: string) => void;
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, friend, messages, onSendMessage }) => {
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    if (!isOpen) return null;

    const handleSend = () => {
        if (inputValue.trim()) {
            onSendMessage(friend.id, inputValue.trim());
            setInputValue('');
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end justify-center"
            onClick={onClose}
        >
            <div 
                className="w-full max-w-[390px] h-[700px] dark:bg-slate-900/90 bg-slate-100/95 rounded-t-3xl flex flex-col animate-slide-up"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex items-center gap-4 p-4 border-b dark:border-slate-700 border-slate-200 flex-shrink-0">
                    <button onClick={onClose} className="dark:text-slate-300 text-slate-600">&lt; Back</button>
                    <img src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full" />
                    <div>
                        <h3 className="font-bold dark:text-white text-slate-800">{friend.name}</h3>
                        <p className={`text-xs ${friend.status === 'Online' ? 'text-green-400' : 'dark:text-slate-400 text-slate-500'}`}>{friend.status}</p>
                    </div>
                </header>

                <div className="flex-1 p-4 space-y-4 overflow-y-auto scrollbar-hide">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'friend' && <img src={friend.avatar} className="w-6 h-6 rounded-full" />}
                            <div className={`max-w-[70%] p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-cyan-500 text-black rounded-br-none' : 'dark:bg-slate-800 bg-slate-200 dark:text-white text-slate-800 rounded-bl-none'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <div className="p-3 border-t dark:border-slate-700 border-slate-200 flex gap-2 flex-shrink-0">
                    <input
                        type="text"
                        placeholder="Type a message..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 dark:bg-slate-800 bg-slate-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                    <button onClick={handleSend} className="bg-cyan-500 text-black rounded-lg p-3 hover:bg-cyan-400 transition-colors">
                        <svg className="w-5 h-5 transform rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                    </button>
                </div>
            </div>
             <style>{`
                @keyframes slide-up {
                    from { transform: translateY(100%); }
                    to { transform: translateY(0); }
                }
                .animate-slide-up {
                    animation: slide-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default ChatModal;
