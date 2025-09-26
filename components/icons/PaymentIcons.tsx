import React from 'react';

// Note: These are simplified logo representations for demonstration purposes.

export const DanaLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="8" fill="#108EE9"/>
        <path d="M21.5 22.5L32 33L42.5 22.5L32 41.5L21.5 22.5Z" fill="white"/>
    </svg>
);

export const OvoLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="8" fill="#4D2A86"/>
        <circle cx="32" cy="32" r="14" stroke="white" strokeWidth="4"/>
        <circle cx="32" cy="32" r="6" fill="white"/>
    </svg>
);

export const GoPayLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="8" fill="#00AED6"/>
        <path d="M22 26C22 22.6863 24.6863 20 28 20H36C39.3137 20 42 22.6863 42 26V38C42 41.3137 39.3137 44 36 44H28C24.6863 44 22 41.3137 22 38V26Z" fill="white"/>
        <path d="M32 37C34.7614 37 37 34.7614 37 32C37 29.2386 34.7614 27 32 27C29.2386 27 27 29.2386 27 32C27 34.7614 29.2386 37 32 37Z" fill="#00AED6"/>
    </svg>
);

export const ShopeePayLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="8" fill="#EE4D2D"/>
        <path d="M32 20C25.3726 20 20 25.3726 20 32C20 38.6274 25.3726 44 32 44C38.6274 44 44 38.6274 44 32C44 28.9379 42.6121 26.1533 40.4853 24.2426" stroke="white" strokeWidth="4" strokeLinecap="round"/>
        <path d="M32 26V32H38" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);