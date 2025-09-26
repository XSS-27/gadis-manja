import React, { useState, useRef } from 'react';
import ChatModal from './ChatModal';

interface FriendRequest {
    id: number;
    name: string;
    mutual: number;
    avatar: string;
}

interface Friend {
    id: number;
    name: string;
    status: 'Online' | 'Offline';
    avatar: string;
}

export interface Message {
    id: number;
    text: string;
    sender: 'user' | 'friend';
}

const indonesianFemaleNames = [
    'Aulia', 'Bunga', 'Citra', 'Dewi', 'Eka', 'Fitri', 'Gita', 'Hesti', 'Indah', 'Jasmine', 
    'Kartika', 'Lestari', 'Maya', 'Nova', 'Putri', 'Ratih', 'Sari', 'Tika', 'Utami', 'Wulan'
];

const initialRequests: FriendRequest[] = [
    { id: 101, name: "Yulia", mutual: 3, avatar: "https://i.pravatar.cc/150?img=21" },
    { id: 102, name: "Zara", mutual: 1, avatar: "https://i.pravatar.cc/150?img=22" },
    { id: 103, name: "Annisa", mutual: 8, avatar: "https://i.pravatar.cc/150?img=23" },
];

const initialFriends: Friend[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: indonesianFemaleNames[i % indonesianFemaleNames.length],
    status: Math.random() > 0.5 ? 'Online' : 'Offline',
    avatar: `https://i.pravatar.cc/150?img=${i + 25}`
}));

const FriendRequestCard: React.FC<{ request: FriendRequest; onConfirm: (req: FriendRequest) => void; onDelete: (id: number) => void; }> = ({ request, onConfirm, onDelete }) => (
    <div className="flex items-center justify-between dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-3">
        <div className="flex items-center gap-3">
            <img src={request.avatar} alt={request.name} className="w-10 h-10 rounded-full object-cover" />
            <div>
                <p className="font-bold text-sm dark:text-white text-slate-800">{request.name}</p>
                <p className="text-xs dark:text-slate-400 text-slate-500">{request.mutual} mutual friends</p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <button onClick={() => onConfirm(request)} className="px-3 py-1 bg-cyan-500 text-black text-xs font-bold rounded-md hover:bg-cyan-400 transition-colors duration-200">Confirm</button>
            <button onClick={() => onDelete(request.id)} className="px-3 py-1 dark:bg-slate-700 bg-slate-300 text-xs font-bold rounded-md hover:dark:bg-slate-600 hover:bg-slate-400 transition-colors duration-200">Delete</button>
        </div>
    </div>
);

const FriendCard: React.FC<{ friend: Friend; onChat: (friend: Friend) => void; }> = ({ friend, onChat }) => (
    <div className="flex items-center justify-between p-2 rounded-lg hover:dark:bg-slate-800/50 hover:bg-white/70 transition-colors duration-200">
        <div className="flex items-center gap-4">
            <div className="relative">
                <img src={friend.avatar} alt={friend.name} className="w-12 h-12 rounded-full object-cover border-2 dark:border-slate-600 border-slate-300" />
                <span className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ${friend.status === 'Online' ? 'bg-green-400' : 'bg-slate-500'} border-2 dark:border-slate-800 border-white`}></span>
            </div>
            <div>
                <p className="font-semibold dark:text-white text-slate-800">{friend.name}</p>
                <p className={`text-sm ${friend.status === 'Online' ? 'text-green-400' : 'dark:text-slate-400 text-slate-500'}`}>{friend.status}</p>
            </div>
        </div>
        <button onClick={() => onChat(friend)} className="p-2 dark:bg-slate-700/50 bg-slate-300/50 rounded-full hover:dark:bg-slate-600 hover:bg-slate-400 transition-colors duration-200">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        </button>
    </div>
);

const GroupScreen: React.FC = () => {
    const [requests, setRequests] = useState(initialRequests);
    const [friends, setFriends] = useState(initialFriends);
    const [searchTerm, setSearchTerm] = useState('');
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [activeChatFriend, setActiveChatFriend] = useState<Friend | null>(null);
    const [allMessages, setAllMessages] = useState<Record<number, Message[]>>({});
    const messageIdCounter = useRef(200);

    const handleConfirmRequest = (request: FriendRequest) => {
        const newFriend: Friend = {
            id: request.id,
            name: request.name,
            status: 'Online',
            avatar: request.avatar,
        };
        setFriends(prev => [newFriend, ...prev]);
        setRequests(prev => prev.filter(r => r.id !== request.id));
    };
    
    const handleDeleteRequest = (id: number) => {
        setRequests(prev => prev.filter(r => r.id !== id));
    };

    const handleChat = (friend: Friend) => {
        setActiveChatFriend(friend);
        if (!allMessages[friend.id]) {
            setAllMessages(prev => ({ ...prev, [friend.id]: [{ id: 1, text: `You are now connected with ${friend.name}. Say hi!`, sender: 'friend' }] }));
        }
        setIsChatOpen(true);
    };

    const handleSendMessage = (friendId: number, text: string) => {
        const newMessage: Message = { id: messageIdCounter.current++, text, sender: 'user' };

        setAllMessages(prev => ({
            ...prev,
            [friendId]: [...(prev[friendId] || []), newMessage],
        }));

        setTimeout(() => {
            const replyMessage: Message = { id: messageIdCounter.current++, text: "Hey! Nice to hear from you. What's up?", sender: 'friend' };
            setAllMessages(prev => ({
                ...prev,
                [friendId]: [...(prev[friendId] || []), replyMessage],
            }));
        }, 1200);
    };


    const filteredFriends = friends.filter(friend => friend.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <>
            <div className="pt-28 px-4 space-y-6 dark:text-white text-slate-800">
                <h1 className="text-2xl font-bold text-gradient-neon">Groups & Friends</h1>

                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search friends..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-colors duration-300"
                    />
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 dark:text-slate-400 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>

                {requests.length > 0 && (
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <h2 className="font-semibold">Friend Requests</h2>
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{requests.length}</span>
                        </div>
                        {requests.map(req => (
                            <FriendRequestCard 
                                key={req.id}
                                request={req} 
                                onConfirm={handleConfirmRequest}
                                onDelete={handleDeleteRequest}
                            />
                        ))}
                    </div>
                )}

                <div className="space-y-2">
                    <h2 className="font-semibold">Friends ({filteredFriends.length})</h2>
                    <div className="space-y-1 max-h-[400px] overflow-y-auto scrollbar-hide pr-2">
                        {filteredFriends.map(friend => (
                            <FriendCard 
                                key={friend.id}
                                friend={friend}
                                onChat={handleChat}
                            />
                        ))}
                    </div>
                </div>
            </div>
            {activeChatFriend && (
                 <ChatModal
                    isOpen={isChatOpen}
                    onClose={() => setIsChatOpen(false)}
                    friend={activeChatFriend}
                    messages={allMessages[activeChatFriend.id] || []}
                    onSendMessage={handleSendMessage}
                />
            )}
        </>
    );
};

export default GroupScreen;