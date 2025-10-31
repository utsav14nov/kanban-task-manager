
import React from 'react';
import { BoardIcon } from './icons';
import ThemeToggle from './ThemeToggle';
import { useAppContext } from '../context/AppContext';

interface SidebarContentProps {
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
  onAddBoard: () => void;
  isMobile?: boolean;
}

const SidebarContent: React.FC<SidebarContentProps> = ({ isDarkMode, setIsDarkMode, onAddBoard, isMobile }) => {
  const { state, setActiveBoardIndex } = useAppContext();
  const { boards, activeBoardIndex } = state;

  return (
    <div className="flex flex-col h-full">
      <nav className="flex-grow pr-6 py-4">
        <h2 className="text-xs font-bold text-medium-grey tracking-widest uppercase px-6 mb-4">
          All Boards ({boards.length})
        </h2>
        <ul>
          {boards.map((board, index) => (
            <li key={index}>
              <button
                onClick={() => setActiveBoardIndex(index)}
                className={`flex items-center w-full text-left py-3 px-6 rounded-r-full font-bold transition-colors duration-200 ${
                  activeBoardIndex === index
                    ? 'bg-main-purple text-white'
                    : 'text-medium-grey hover:bg-main-purple-hover hover:text-main-purple dark:hover:bg-white'
                }`}
              >
                <BoardIcon className="mr-3" />
                {board.name}
              </button>
            </li>
          ))}
          <li>
            <button 
              onClick={onAddBoard}
              className="flex items-center w-full text-left py-3 px-6 rounded-r-full font-bold text-main-purple"
            >
              <BoardIcon className="mr-3" />+ Create New Board
            </button>
          </li>
        </ul>
      </nav>
      <div className={`p-4 px-6 ${!isMobile && 'mt-auto'}`}>
        <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      </div>
    </div>
  );
};

export default SidebarContent;
