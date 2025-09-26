import React from 'react';
import { Screen } from '../types';
import { ArrowLeftIcon } from './icons/MiscIcons';
import { InstagramIcon, WhatsAppIcon, TikTokIcon, TwitterIcon } from './icons/SocialIcons';

interface BusinessScreenProps {
  setActiveScreen: (screen: Screen) => void;
}

const SocialLink: React.FC<{ icon: React.ReactNode; label: string; href: string }> = ({ icon, label, href }) => (
    <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-4 dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-4 hover:dark:bg-slate-700/70 hover:bg-white hover:dark:border-cyan-400 transition-all duration-300 transform hover:scale-105"
    >
        <div className="w-8 h-8 text-cyan-400">{icon}</div>
        <span className="font-semibold text-lg dark:text-white text-slate-800">{label}</span>
        <span className="ml-auto text-slate-500">&gt;</span>
    </a>
);


const BusinessScreen: React.FC<BusinessScreenProps> = ({ setActiveScreen }) => {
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
            <h1 className="text-2xl font-bold text-center">Business & Socials</h1>
        </div>
        <p className="text-center dark:text-slate-400 text-slate-500">
            Follow us on our social platforms to stay updated with the latest news, events, and announcements.
        </p>

        <div className="space-y-4">
            <SocialLink 
                icon={<InstagramIcon />}
                label="Instagram"
                href="#"
            />
            <SocialLink 
                icon={<WhatsAppIcon />}
                label="WhatsApp"
                href="#"
            />
            <SocialLink 
                icon={<TikTokIcon />}
                label="TikTok"
                href="#"
            />
            <SocialLink 
                icon={<TwitterIcon />}
                label="Twitter"
                href="#"
            />
        </div>
    </div>
  );
};

export default BusinessScreen;
