
import React from 'react';
import { Column } from '../types';
import TaskCard from './TaskCard';

interface ColumnProps {
  column: Column;
  color: string;
  onTaskClick?: (taskId: number) => void;
}

const ColumnComponent: React.FC<ColumnProps> = ({ column, color, onTaskClick }) => {
  return (
    <div className="flex-shrink-0 w-72">
      <div className="flex items-center mb-6">
        <span className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: color }}></span>
        <h3 className="text-xs font-bold text-medium-grey tracking-widest uppercase">
          {column.name} ({column.tasks.length})
        </h3>
      </div>
      <div className="space-y-5">
        {column.tasks.map((task, index) => (
          <TaskCard key={index} task={task} onClick={(t) => t.id && onTaskClick?.(t.id)} />
        ))}
      </div>
    </div>
  );
};

export default ColumnComponent;
