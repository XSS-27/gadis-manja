import React from 'react';
import { SharkLogoIcon } from './icons/TeamIcons';
import { GoogleIcon, AppleIcon, FacebookIcon } from './icons/SocialIcons';

interface LoginScreenProps {
  onLogin: () => void;
  onShowRegister: () => void;
}

const SocialButton: React.FC<{ icon: React.ReactNode, onClick: () => void }> = ({ icon, onClick }) => (
    <button onClick={onClick} className="flex-1 flex justify-center items-center dark:bg-slate-800/50 bg-white/70 dark:border border-slate-700 rounded-lg p-3 transform hover:scale-105 transition-transform duration-200">
        {icon}
    </button>
);

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onShowRegister }) => {
  return (
    <div className="flex justify-center items-center min-h-screen dark:bg-gradient-to-br dark:from-[#0a102e] dark:to-[#000000] bg-slate-200 transition-colors duration-500">
      <div className="dark relative w-full max-w-[390px] h-[844px] dark:bg-[#0A102E] bg-slate-50 rounded-[40px] shadow-2xl dark:shadow-blue-500/20 shadow-slate-400/40 overflow-hidden flex flex-col items-center justify-center p-8 dark:border-2 dark:border-slate-700 border border-slate-300 dark:text-white text-slate-800 transition-colors duration-500">
        <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-5"></div>
        
        <div className="relative z-10 flex flex-col items-center w-full">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-cyan-400 blur-2xl opacity-50 rounded-full"></div>
                <div className="relative w-40 h-40">
                    <SharkLogoIcon />
                </div>
            </div>

            <h1 className="text-4xl font-bold mb-2 text-gradient-neon">FANTASY LEAGUE</h1>
            <p className="dark:text-slate-400 text-slate-500 mb-8 font-semibold tracking-widest">SIGN IN TO CONTINUE</p>

            <div className="w-full space-y-4">
                <input
                    type="text"
                    placeholder="Username or Email"
                    className="w-full dark:bg-slate-900/50 bg-slate-200/50 dark:border-2 border dark:border-slate-700 border-slate-300 rounded-lg px-4 py-3 dark:text-white text-slate-900 dark:placeholder-slate-500 placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300"
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full dark:bg-slate-900/50 bg-slate-200/50 dark:border-2 border dark:border-slate-700 border-slate-300 rounded-lg px-4 py-3 dark:text-white text-slate-900 dark:placeholder-slate-500 placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300"
                />
            </div>

            <button
                onClick={onLogin}
                className="w-full mt-8 bg-cyan-500 text-black font-bold py-3 rounded-lg shadow-[0_0_15px_rgba(77,192,253,0.7)] hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(77,192,253,0.9)] transition-all duration-300 transform hover:scale-105"
            >
                LOGIN
            </button>
            
            <div className="flex items-center w-full my-6">
                <div className="flex-grow h-px dark:bg-slate-700 bg-slate-300"></div>
                <span className="mx-4 text-xs font-semibold dark:text-slate-500 text-slate-600">OR SIGN IN WITH</span>
                <div className="flex-grow h-px dark:bg-slate-700 bg-slate-300"></div>
            </div>

            <div className="flex w-full gap-4">
                <SocialButton icon={<GoogleIcon className="w-6 h-6" />} onClick={onLogin} />
                <SocialButton icon={<AppleIcon className="w-6 h-6" />} onClick={onLogin} />
                <SocialButton icon={<FacebookIcon className="w-6 h-6" />} onClick={onLogin} />
            </div>

            <p className="mt-8 text-sm dark:text-slate-500 text-slate-600">
                Don't have an account? <button onClick={onShowRegister} className="font-semibold text-cyan-400 hover:underline focus:outline-none">Sign Up</button>
            </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;