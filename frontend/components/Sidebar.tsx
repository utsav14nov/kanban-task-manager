
import React from 'react';
import { Logo } from './icons';
import SidebarContent from './SidebarContent';

interface SidebarProps {
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
  onAddBoard: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isDarkMode, setIsDarkMode, onAddBoard }) => {
  return (
    <aside className="hidden md:flex w-64 bg-white dark:bg-dark-grey p-0 flex-col border-r border-lines-light dark:border-lines-dark flex-shrink-0">
       <div className="p-6 h-24 flex items-center">
        <Logo />
      </div>
      <SidebarContent 
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onAddBoard={onAddBoard}
      />
    </aside>
  );
};

export default Sidebar;
