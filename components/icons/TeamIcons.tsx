
import React from 'react';

export const SharkLogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="50" fill="url(#shark_gradient_bg)"/>
        <path d="M50 8C62.9 8 75.3 14.9 83 26L78 29C71.7 19.4 61.4 14 50 14C38.6 14 28.3 19.4 22 29L17 26C24.7 14.9 37.1 8 50 8Z" fill="#252A3D"/>
        <path d="M50 25C65 25 75 40 75 55C75 70 65 85 50 85C35 85 25 70 25 55C25 40 35 25 50 25Z" fill="#1C2030"/>
        <path d="M50 28C63.2 28 73 40.8 73 55C73 69.2 63.2 82 50 82C36.8 82 27 69.2 27 55C27 40.8 36.8 28 50 28Z" fill="url(#shark_gradient_shield)"/>
        <path d="M69.43 45.43L63.5 42.5L50 51.5L36.5 42.5L30.57 45.43L50 57L69.43 45.43Z" fill="white" fillOpacity="0.1"/>
        <path d="M50 36.5C48.66 36.5 46.5 37.5 45 38.5L43.5 42.5C45.5 41 47.5 40 50 40C52.5 40 54.5 41 56.5 42.5L55 38.5C53.5 37.5 51.34 36.5 50 36.5Z" fill="#1C2030"/>
        <path d="M69 58C69 63 61 68 50 68C39 68 31 63 31 58L50 47L69 58Z" fill="#252A3D"/>
        <path d="M67 58C67 62 59.5 66 50 66C40.5 66 33 62 33 58L50 49L67 58Z" fill="#E0E0E0"/>
        <path d="M50 48L34 57.5L50 65L66 57.5L50 48Z" fill="white"/>
        <path d="M50 51L41 57L50 62L59 57L50 51Z" fill="#BDBDBD"/>
        <path d="M42 47.5L39.5 46.5L36.5 50L38.5 52.5L42 47.5Z" fill="#1C2030" stroke="#4DC0FD" strokeWidth="1.5"/>
        <path d="M58 47.5L60.5 46.5L63.5 50L61.5 52.5L58 47.5Z" fill="#1C2030" stroke="#4DC0FD" strokeWidth="1.5"/>
        <defs>
            <linearGradient id="shark_gradient_bg" x1="50" y1="0" x2="50" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0F172A"/>
                <stop offset="1" stopColor="#020617"/>
            </linearGradient>
            <linearGradient id="shark_gradient_shield" x1="50" y1="28" x2="50" y2="82" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4DC0FD"/>
                <stop offset="1" stopColor="#3B82F6"/>
            </linearGradient>
        </defs>
    </svg>
);

export const CrazyTigerLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="10" fill="#F9A825"/>
        <path d="M25 10C16.71 10 10 16.71 10 25C10 33.29 16.71 40 25 40C33.29 40 40 33.29 40 25C40 16.71 33.29 10 25 10ZM25 12C32.19 12 38 17.81 38 25C38 32.19 32.19 38 25 38C17.81 38 12 32.19 12 25C12 17.81 17.81 12 25 12Z" fill="#212121"/>
        <path d="M30 20L28 22L26 20L28 18L30 20Z" fill="white"/>
        <path d="M20 20L22 22L24 20L22 18L20 20Z" fill="white"/>
        <path d="M25 28C27.76 28 30 25.76 30 23H20C20 25.76 22.24 28 25 28Z" fill="#EF6C00"/>
        <path d="M15 15L12 12" stroke="#212121" strokeWidth="2" strokeLinecap="round"/>
        <path d="M35 15L38 12" stroke="#212121" strokeWidth="2" strokeLinecap="round"/>
        <path d="M15 35L12 38" stroke="#212121" strokeWidth="2" strokeLinecap="round"/>
        <path d="M35 35L38 38" stroke="#212121" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export const ArizonaDragonsLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="10" fill="#B71C1C"/>
        <path d="M25 10C30 15 35 18 40 20L38 25C30 25 28 20 25 18C22 20 20 25 12 25L10 20C15 18 20 15 25 10Z" fill="#FFC107"/>
        <path d="M25 18C28 22 30 30 28 35C26 40 20 38 22 32C24 26 22 20 25 18Z" fill="#FFC107"/>
    </svg>
);

export const BuffaloMilitaryLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="10" fill="#0D47A1"/>
        <path d="M25 10L15 20V35H35V20L25 10Z" fill="#E0E0E0"/>
        <path d="M25 10L20 20H30L25 10Z" fill="#BDBDBD"/>
        <path d="M25 22L18 25V32L25 35L32 32V25L25 22Z" fill="#0D47A1"/>
    </svg>
);

export const BuffaloJackalsLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="10" fill="#212121"/>
        <path d="M25 15L15 25L25 35L35 25L25 15Z" fill="#FDD835"/>
        <path d="M25 20L20 25L25 30L30 25L25 20Z" fill="#212121"/>
    </svg>
);

export const FighterLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="6" fill="#4A5568"/>
        <path d="M12 4L14 8H10L12 4Z" fill="#FBBF24"/>
        <path d="M12 14C14.2091 14 16 12.2091 16 10H8C8 12.2091 9.79086 14 12 14Z" fill="#A0AEC0"/>
        <path d="M10 14H14V20H10V14Z" fill="#718096"/>
    </svg>
);

export const FalconTeamLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="10" fill="#004D40"/>
        <path d="M25 10L40 25L25 40L10 25L25 10Z" fill="#B2DFDB"/>
        <path d="M25 15L35 25L25 35L15 25L25 15Z" fill="#00796B"/>
        <path d="M25 18L32 25L25 32L18 25L25 18Z" fill="#FFFFFF"/>
    </svg>
);

export const AlligatorLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="10" fill="#2E7D32"/>
        <path d="M10 25H40V30H10V25Z" fill="#A5D6A7"/>
        <path d="M15 20L20 25L15 30V20Z" fill="#A5D6A7"/>
        <path d="M35 20L30 25L35 30V20Z" fill="#A5D6A7"/>
        <circle cx="18" cy="22" r="2" fill="white"/>
        <circle cx="32" cy="22" r="2" fill="white"/>
    </svg>
);


export const EagleLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="10" fill="#1B5E20"/>
        <path d="M25 10L10 20L25 35L40 20L25 10Z" fill="#A5D6A7"/>
        <path d="M25 25L15 20L25 10L35 20L25 25Z" fill="#E8F5E9"/>
        <path d="M25 35V25L35 20L40 22.5L25 35Z" fill="#66BB6A" />
        <path d="M25 35V25L15 20L10 22.5L25 35Z" fill="#4CAF50" />
    </svg>
);
