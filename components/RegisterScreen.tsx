import React, { useState } from 'react';
import { SharkLogoIcon } from './icons/TeamIcons';

interface RegisterScreenProps {
  onRegister: () => void;
  onShowLogin: () => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onRegister, onShowLogin }) => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = () => {
        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }
        setError('');
        // If validation passes
        alert("Registration successful!");
        onRegister();
    };

  return (
    <div className="flex justify-center items-center min-h-screen dark:bg-gradient-to-br dark:from-[#0a102e] dark:to-[#000000] bg-slate-200 transition-colors duration-500">
      <div className="dark relative w-full max-w-[390px] h-[844px] dark:bg-[#0A102E] bg-slate-50 rounded-[40px] shadow-2xl dark:shadow-blue-500/20 shadow-slate-400/40 overflow-hidden flex flex-col items-center justify-center p-8 dark:border-2 dark:border-slate-700 border border-slate-300 dark:text-white text-slate-800 transition-colors duration-500">
        <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-5"></div>
        
        <div className="relative z-10 flex flex-col items-center w-full">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-cyan-400 blur-2xl opacity-50 rounded-full"></div>
                <div className="relative w-24 h-24">
                    <SharkLogoIcon />
                </div>
            </div>

            <h1 className="text-3xl font-bold mb-2 text-gradient-neon">CREATE ACCOUNT</h1>
            <p className="dark:text-slate-400 text-slate-500 mb-8 font-semibold tracking-widest">GET STARTED WITH YOUR TEAM</p>

            <div className="w-full space-y-4">
                <input
                    type="text"
                    placeholder="Username"
                    className="w-full dark:bg-slate-900/50 bg-slate-200/50 dark:border-2 border dark:border-slate-700 border-slate-300 rounded-lg px-4 py-3 dark:text-white text-slate-900 dark:placeholder-slate-500 placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300"
                />
                 <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full dark:bg-slate-900/50 bg-slate-200/50 dark:border-2 border dark:border-slate-700 border-slate-300 rounded-lg px-4 py-3 dark:text-white text-slate-900 dark:placeholder-slate-500 placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full dark:bg-slate-900/50 bg-slate-200/50 dark:border-2 border dark:border-slate-700 border-slate-300 rounded-lg px-4 py-3 dark:text-white text-slate-900 dark:placeholder-slate-500 placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300"
                />
                 <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full dark:bg-slate-900/50 bg-slate-200/50 dark:border-2 border rounded-lg px-4 py-3 dark:text-white text-slate-900 dark:placeholder-slate-500 placeholder-slate-400 focus:outline-none transition-all duration-300 ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50' : 'dark:border-slate-700 border-slate-300 focus:border-cyan-400 focus:ring-cyan-400/50'}`}
                />
            </div>
            
            {error && <p className="mt-4 text-sm text-red-400 text-center">{error}</p>}

            <button
                onClick={handleRegister}
                className="w-full mt-8 bg-cyan-500 text-black font-bold py-3 rounded-lg shadow-[0_0_15px_rgba(77,192,253,0.7)] hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(77,192,253,0.9)] transition-all duration-300 transform hover:scale-105"
            >
                SIGN UP
            </button>

            <p className="mt-8 text-sm dark:text-slate-500 text-slate-600">
                Already have an account? <button onClick={onShowLogin} className="font-semibold text-cyan-400 hover:underline focus:outline-none">Sign In</button>
            </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;