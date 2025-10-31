
import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { Task } from '../types';
import { apiGet } from '../config/api';
import { useAppContext } from '../context/AppContext';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: Task, columnId: number) => void;
}

const AddTaskModal: React.FC<AddTaskModalProps> = ({ isOpen, onClose, onAddTask }) => {
  const { state } = useAppContext();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignee, setAssignee] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState('');
  const [columnId, setColumnId] = useState<number | null>(null);
  const [remoteColumns, setRemoteColumns] = useState<Array<{ id: number; name: string }>>([]);
  const [errors, setErrors] = useState<{ title?: string; endDate?: string }>({});

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    (async () => {
      try {
        const boards = await apiGet<any[]>('/api/boards');
        const active = boards[state.activeBoardIndex];
        const cols = (active?.columns ?? []) as Array<{ id: number; name: string }>;
        if (!cancelled) {
          setRemoteColumns(cols);
          if (cols.length > 0) {
            setStatus(cols[0].name);
            setColumnId(cols[0].id);
          } else {
            setStatus('');
            setColumnId(null);
          }
        }
      } catch {
        if (!cancelled) {
          setRemoteColumns([]);
          setStatus('');
          setColumnId(null);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isOpen, state.activeBoardIndex]);

  const validate = () => {
    const newErrors: { title?: string; endDate?: string } = {};
    if (!title.trim()) {
      newErrors.title = "Can't be empty";
    }
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
      newErrors.endDate = "Can't be before start";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }
    const newTask: Task = {
      title,
      description,
      status,
      assignee: assignee.trim() || undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    };
    if (columnId == null) return;
    onAddTask(newTask, columnId);
    handleClose();
  };

  const handleClose = () => {
    setTitle('');
    setDescription('');
    setAssignee('');
    setStartDate('');
    setEndDate('');
    if (remoteColumns.length > 0) {
      setStatus(remoteColumns[0].name);
      setColumnId(remoteColumns[0].id);
    } else {
      setStatus('');
      setColumnId(null);
    }
    setErrors({});
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <h2 className="text-lg font-bold text-black dark:text-white mb-6">Add New Task</h2>
      <form onSubmit={handleSubmit} noValidate>
        {/* Title */}
        <div className="mb-6">
          <label htmlFor="title" className="block text-xs font-bold text-medium-grey dark:text-white mb-2">
            Title
          </label>
          <div className="relative">
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors({ ...errors, title: undefined });
              }}
              placeholder="e.g. Take coffee break"
              className={`w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple ${errors.title ? 'border-red' : 'border-medium-grey border-opacity-25'}`}
            />
            {errors.title && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red text-xs">{errors.title}</span>}
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <label htmlFor="description" className="block text-xs font-bold text-medium-grey dark:text-white mb-2">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little."
            className="w-full h-28 px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple resize-none border-medium-grey border-opacity-25"
          />
        </div>
        
        {/* Assignee */}
        <div className="mb-6">
          <label htmlFor="assignee" className="block text-xs font-bold text-medium-grey dark:text-white mb-2">
            Assignee Name
          </label>
          <input
            id="assignee"
            type="text"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            placeholder="e.g. John Doe"
            className="w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple border-medium-grey border-opacity-25"
          />
        </div>

        {/* Dates */}
        <div className="mb-6 flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            <div className="flex-1">
                <label htmlFor="startDate" className="block text-xs font-bold text-medium-grey dark:text-white mb-2">
                Start Date
                </label>
                <input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple border-medium-grey border-opacity-25 dark:[color-scheme:dark]"
                />
            </div>
            <div className="flex-1">
                <label htmlFor="endDate" className="block text-xs font-bold text-medium-grey dark:text-white mb-2">
                End Date
                </label>
                <div className="relative">
                    <input
                        id="endDate"
                        type="date"
                        value={endDate}
                        onChange={(e) => {
                            setEndDate(e.target.value);
                            if (errors.endDate) setErrors({ ...errors, endDate: undefined });
                        }}
                        className={`w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple dark:[color-scheme:dark] ${errors.endDate ? 'border-red' : 'border-medium-grey border-opacity-25'}`}
                    />
                    {errors.endDate && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red text-xs whitespace-nowrap">{errors.endDate}</span>}
                </div>
            </div>
        </div>

        {/* Status */}
        <div className="mb-6">
          <label htmlFor="status" className="block text-xs font-bold text-medium-grey dark:text-white mb-2">
            Status
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => {
              const val = e.target.value;
              setStatus(val);
              const found = remoteColumns.find(c => c.name === val);
              setColumnId(found ? found.id : null);
            }}
            className="w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:bg-dark-grey dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple border-medium-grey border-opacity-25 appearance-none bg-no-repeat bg-right-4"
            style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23635FC7' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 1rem center' }}
            >
            {remoteColumns.map(column => (
              <option key={column.id} value={column.name}>
                {column.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-main-purple text-white font-bold py-2 px-4 rounded-full hover:bg-main-purple-hover transition duration-200"
        >
          Create Task
        </button>
      </form>
    </Modal>
  );
};

export default AddTaskModal;
