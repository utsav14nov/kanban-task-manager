
import React from 'react';
import { SunIcon, MoonIcon } from './icons';

interface ThemeToggleProps {
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDarkMode, setIsDarkMode }) => {
  return (
    <div className="bg-light-grey dark:bg-very-dark-grey flex items-center justify-center p-3 rounded-md">
      <SunIcon />
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="w-10 h-5 bg-main-purple rounded-full mx-4 flex items-center p-1 transition-all duration-300"
      >
        <span
          className={`w-3.5 h-3.5 bg-white rounded-full transition-transform duration-300 ${
            isDarkMode ? 'transform translate-x-5' : ''
          }`}
        ></span>
      </button>
      <MoonIcon />
    </div>
  );
};

export default ThemeToggle;
