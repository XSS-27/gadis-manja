import React, { useState, useRef, useEffect } from 'react';

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'dev';
}

const FloatingChat: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Hello! How can I help you today?", sender: 'dev' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (inputValue.trim() === '') return;

        const userMessage: Message = {
            id: Date.now(),
            text: inputValue,
            sender: 'user',
        };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');

        setTimeout(() => {
            const devResponse: Message = {
                id: Date.now() + 1,
                text: "Thanks for your message! Our team will get back to you shortly.",
                sender: 'dev'
            };
            setMessages(prev => [...prev, devResponse]);
        }, 1500);
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };


    return (
        <>
            {isOpen && (
                <div
                    className="absolute inset-0 z-40" // Use absolute to cover only the parent container
                    onClick={() => setIsOpen(false)}
                ></div>
            )}
            <div className="absolute bottom-24 right-4 z-50">
                {isOpen && (
                    <div className="absolute bottom-[calc(100%_+_1rem)] right-0 w-80 max-h-[420px] dark:bg-slate-900/80 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl dark:border border-slate-700 flex flex-col transform origin-bottom-right animate-pop-in">
                        <header className="dark:bg-slate-800/70 bg-slate-200/70 p-3 rounded-t-2xl flex-shrink-0">
                            <h3 className="font-bold text-center dark:text-white text-slate-800">Chat with Developer</h3>
                        </header>
                        <div className="flex-1 p-3 space-y-3 overflow-y-auto scrollbar-hide">
                            {messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[75%] p-2.5 rounded-lg text-sm ${msg.sender === 'user' ? 'bg-cyan-500 text-black' : 'dark:bg-slate-700 bg-slate-200 dark:text-white text-slate-800'}`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                             <div ref={messagesEndRef} />
                        </div>
                        <div className="p-2 border-t dark:border-slate-700 border-slate-200 flex gap-2 flex-shrink-0">
                             <input
                                type="text"
                                placeholder="Type a message..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="flex-1 dark:bg-slate-800 bg-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            />
                            <button onClick={handleSend} className="bg-cyan-500 text-black rounded-lg p-2 hover:bg-cyan-400 transition-colors">
                                <svg className="w-5 h-5 transform rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                            </button>
                        </div>
                    </div>
                )}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(77,192,253,0.8)] transform hover:scale-110 transition-all duration-300"
                >
                    <svg className="w-8 h-8 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                </button>
            </div>
        </>
    );
};

export default FloatingChat;