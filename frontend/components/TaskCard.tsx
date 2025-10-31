
import React from 'react';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onClick?: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const hasInfo = task.assignee || task.endDate;

  return (
    <div className="bg-white dark:bg-dark-grey p-4 rounded-lg shadow-md cursor-pointer group" onClick={() => onClick?.(task)}>
      <h4 className="font-bold text-black dark:text-white group-hover:text-main-purple transition-colors">{task.title}</h4>
      {hasInfo && (
        <p className="text-xs font-bold text-medium-grey mt-2 truncate">
          {task.assignee && `👤 ${task.assignee}`}
          {task.assignee && task.endDate && ' • '}
          {task.endDate && `🗓️ Due: ${task.endDate}`}
        </p>
      )}
    </div>
  );
};

export default TaskCard;