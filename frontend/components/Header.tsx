
import React from 'react';
import { KebabIcon, MobileLogo, ChevronDownIcon, PlusIcon } from './icons';

interface HeaderProps {
  boardName: string;
  onAddTask: () => void;
  isAddTaskDisabled: boolean;
  onMobileMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ boardName, onAddTask, isAddTaskDisabled, onMobileMenuClick }) => {
  return (
    <header className="h-16 md:h-24 bg-white dark:bg-dark-grey flex items-center justify-between p-4 md:p-6 border-b border-lines-light dark:border-lines-dark flex-shrink-0">
      <div className="flex items-center">
        <div className="md:hidden mr-4">
          <MobileLogo />
        </div>
        <div className="md:hidden border-r border-lines-light dark:border-lines-dark h-16 -ml-2 mr-4"></div>
        <h1 className="hidden md:block text-2xl font-bold text-black dark:text-white">{boardName}</h1>
        <button onClick={onMobileMenuClick} className="md:hidden flex items-center space-x-2">
            <h1 className="text-lg font-bold text-black dark:text-white">{boardName}</h1>
            <ChevronDownIcon />
        </button>
      </div>
      <div className="flex items-center space-x-2 md:space-x-4">
        <button 
          onClick={onAddTask}
          disabled={isAddTaskDisabled}
          className="bg-main-purple hover:bg-main-purple-hover text-white font-bold py-2 px-4 md:py-3 md:px-6 rounded-full transition duration-200 disabled:bg-main-purple-hover disabled:cursor-not-allowed flex items-center"
        >
          <PlusIcon />
          <span className="hidden md:inline ml-2">Add New Task</span>
        </button>
        <button>
            <KebabIcon />
        </button>
      </div>
    </header>
  );
};

export default Header;
