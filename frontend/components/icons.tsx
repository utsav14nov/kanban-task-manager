
import React from 'react';

export const Logo: React.FC = () => (
  <svg width="120" height="26" viewBox="0 0 120 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="bold" fill="currentColor">KANBAN</text>
  </svg>
);

export const MobileLogo: React.FC = () => (
    <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.75 24.25V0.25H9.75V24.25H3.75Z" fill="#635FC7"/>
        <path d="M15.75 24.25V0.25H21.75V24.25H15.75Z" fill="url(#paint0_linear_3_301)"/>
        <path d="M9.75 24.25V0.25H15.75V24.25H9.75Z" fill="url(#paint1_linear_3_301)"/>
        <defs>
        <linearGradient id="paint0_linear_3_301" x1="18.75" y1="0.25" x2="18.75" y2="24.25" gradientUnits="userSpaceOnUse">
        <stop stopColor="#635FC7"/>
        <stop offset="1" stopColor="#635FC7" stopOpacity="0.5"/>
        </linearGradient>
        <linearGradient id="paint1_linear_3_301" x1="12.75" y1="0.25" x2="12.75" y2="24.25" gradientUnits="userSpaceOnUse">
        <stop stopColor="#635FC7"/>
        <stop offset="1" stopColor="#635FC7" stopOpacity="0.75"/>
        </linearGradient>
        </defs>
    </svg>
);

export const BoardIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M0 2.66667C0 1.19391 1.19391 0 2.66667 0H13.3333C14.8061 0 16 1.19391 16 2.66667V13.3333C16 14.8061 14.8061 16 13.3333 16H2.66667C1.19391 16 0 14.8061 0 13.3333V2.66667Z" fill="currentColor"/>
    <rect x="3" y="3" width="4" height="10" rx="2" fill="white"/>
    <rect x="9" y="3" width="4" height="10" rx="2" fill="white" fillOpacity="0.5"/>
  </svg>
);

export const SunIcon: React.FC = () => (
    <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M8.71493 0.333008C9.14539 0.333008 9.49993 0.687552 9.49993 1.11801V2.9649C9.49993 3.39536 9.14539 3.7499 8.71493 3.7499C8.28447 3.7499 7.92993 3.39536 7.92993 2.9649V1.11801C7.92993 0.687552 8.28447 0.333008 8.71493 0.333008Z" fill="#828FA3"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M8.71493 14.687C9.14539 14.687 9.49993 15.0416 9.49993 15.472V17.3189C9.49993 17.7494 9.14539 18.1039 8.71493 18.1039C8.28447 18.1039 7.92993 17.7494 7.92993 17.3189V15.472C7.92993 15.0416 8.28447 14.687 8.71493 14.687Z" fill="#828FA3"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M12.9242 3.8631C13.2501 3.53723 13.7828 3.53723 14.1087 3.8631L15.3941 5.14853C15.72 5.4744 15.72 6.00713 15.3941 6.333C15.0683 6.65887 14.5355 6.65887 14.2097 6.333L12.9242 5.14758C12.5984 4.82171 12.5984 4.28897 12.9242 3.9631V3.8631Z" fill="#828FA3"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M3.03603 12.1039C3.3619 11.778 3.89463 11.778 4.2205 12.1039L5.50593 13.3893C5.8318 13.7152 5.8318 14.2479 5.50593 14.5738C5.18006 14.8996 4.64733 14.8996 4.32146 14.5738L3.03603 13.2883C2.71016 12.9625 2.71016 12.4297 3.03603 12.1039Z" fill="#828FA3"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M15.472 8.71493C15.472 8.28447 15.0416 7.92993 14.687 7.92993H12.8391C12.4086 7.92993 12.0541 8.28447 12.0541 8.71493C12.0541 9.14539 12.4086 9.49993 12.8391 9.49993H14.687C15.0416 9.49993 15.472 9.14539 15.472 8.71493Z" fill="#828FA3"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M2.9649 8.71493C2.9649 8.28447 3.39536 7.92993 3.7499 7.92993H5.59679C6.02725 7.92993 6.38179 8.28447 6.38179 8.71493C6.38179 9.14539 6.02725 9.49993 5.59679 9.49993H3.7499C3.39536 9.49993 2.9649 9.14539 2.9649 8.71493Z" fill="#828FA3"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M12.9242 13.2883C12.5984 13.6142 12.5984 14.1469 12.9242 14.4728L14.2097 15.7582C14.5355 16.0841 15.0683 16.0841 15.3941 15.7582C15.72 15.4323 15.72 14.8996 15.3941 14.5738L14.1087 13.2883C13.7828 12.9625 13.2501 12.9625 12.9242 13.2883Z" fill="#828FA3"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M3.03603 5.14758C2.71016 4.82171 2.71016 4.28897 3.03603 3.9631L4.32146 2.67767C4.64733 2.3518 5.18006 2.3518 5.50593 2.67767C5.8318 3.00354 5.8318 3.53628 5.50593 3.86215L4.2205 5.14758C3.89463 5.47345 3.3619 5.47345 3.03603 5.14758Z" fill="#828FA3"/>
        <path d="M8.71493 12.8391C11.0012 12.8391 12.8391 11.0012 12.8391 8.71493C12.8391 6.42869 11.0012 4.59082 8.71493 4.59082C6.42869 4.59082 4.59082 6.42869 4.59082 8.71493C4.59082 11.0012 6.42869 12.8391 8.71493 12.8391Z" fill="#828FA3"/>
    </svg>
);

export const MoonIcon: React.FC = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M15.3132 11.211C15.1112 11.315 14.8902 11.367 14.6672 11.367C13.9742 11.367 13.3492 11.077 12.8832 10.59C10.7492 8.35801 11.2332 4.79301 14.1032 3.51801C14.3992 3.38801 14.7232 3.53801 14.8392 3.82201C14.9542 4.10601 14.8342 4.43601 14.5462 4.57201C12.3162 5.56001 11.9692 8.24301 13.6262 9.96701C14.0042 10.36 14.4752 10.59 14.9812 10.59C15.1012 10.59 15.2212 10.575 15.3372 10.546C15.6292 10.473 15.9122 10.66 15.9682 10.952C16.0242 11.244 15.8382 11.527 15.5462 11.583L15.3132 11.211Z" stroke="#828FA3" strokeWidth="2"/>
    </svg>
);

export const KebabIcon: React.FC = () => (
    <svg width="5" height="20" viewBox="0 0 5 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="2.30769" cy="2.30769" r="2.30769" fill="#828FA3"/>
        <circle cx="2.30769" cy="10" r="2.30769" fill="#828FA3"/>
        <circle cx="2.30769" cy="17.6923" r="2.30769" fill="#828FA3"/>
    </svg>
);

export const CrossIcon: React.FC = () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.728 2.27202L2.27208 12.728" stroke="#828FA3" strokeWidth="2" strokeLinecap="round"/>
      <path d="M2.27208 2.27202L12.728 12.728" stroke="#828FA3" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

export const ChevronDownIcon: React.FC = () => (
    <svg width="10" height="7" viewBox="0 0 10 7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L5 5L9 1" stroke="#635FC7" strokeWidth="2"/>
    </svg>
);

export const PlusIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.33333 0.666992V5.33366H12V7.33366H7.33333V12.0003H5.33333V7.33366H0.666667V5.33366H5.33333V0.666992H7.33333Z" fill="white"/>
  </svg>
);
