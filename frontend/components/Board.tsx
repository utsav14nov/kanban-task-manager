
import React from 'react';
import { Board } from '../types';
import Column from './Column';

interface BoardProps {
  board: Board;
  onAddColumn: () => void;
  onTaskClick?: (taskId: number) => void;
}

const BoardComponent: React.FC<BoardProps> = ({ board, onAddColumn, onTaskClick }) => {
  const columnColors = ['#49C4E5', '#8471F2', '#67E2AE', '#E5A449', '#2a9d8f'];

  return (
    <div className="flex space-x-6 h-full px-4 md:px-0">
      {board.columns.map((column, index) => (
        <Column 
          key={index} 
          column={column} 
          color={columnColors[index % columnColors.length]} 
          onTaskClick={onTaskClick}
        />
      ))}
       <div className="flex-shrink-0 w-72 mt-10">
         <button 
            onClick={onAddColumn}
            className="w-full h-full bg-[#E9EFFA] dark:bg-dark-grey rounded-lg flex items-center justify-center text-2xl font-bold text-medium-grey hover:text-main-purple transition-colors">
            + New Column
        </button>
       </div>
    </div>
  );
};

export default BoardComponent;
