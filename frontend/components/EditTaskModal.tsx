import React, { useEffect, useState } from 'react';
import Modal from './Modal';
import { apiGet, apiPut } from '../config/api';
import { apiPost } from '../config/api';
import { useAppContext } from '../context/AppContext';
import { fetchInitialBoards } from '../data/initialData';

interface EditTaskModalProps {
  isOpen: boolean;
  taskId: number | null;
  onClose: () => void;
}

const EditTaskModal: React.FC<EditTaskModalProps> = ({ isOpen, taskId, onClose }) => {
  const { dispatch, state } = useAppContext();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignee, setAssignee] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState('');
  const [columnId, setColumnId] = useState<number | null>(null);
  const [columns, setColumns] = useState<Array<{ id: number; name: string }>>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || taskId == null) return;
    let cancelled = false;
    (async () => {
      try {
        const boards = await apiGet<any[]>('/api/boards');
        const active = boards[state.activeBoardIndex];
        const cols = (active?.columns ?? []) as Array<{ id: number; name: string }>;
        if (!cancelled) {
          setColumns(cols);
        }
      } catch {
        if (!cancelled) setColumns([]);
      }
      try {
        const task = await apiGet<any>(`/api/tasks/${taskId}`);
        if (cancelled) return;
        setTitle(task.name || '');
        setDescription(task.description || '');
        setAssignee(task.assignee_name || '');
        // Format dates for HTML date input (YYYY-MM-DD format)
        const formatDateForInput = (dateStr: string | null | undefined): string => {
          if (!dateStr) return '';
          // If date is already in YYYY-MM-DD format, return as is
          if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
          // If date has time component, extract just the date part
          const date = new Date(dateStr);
          if (isNaN(date.getTime())) return '';
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          return `${year}-${month}-${day}`;
        };
        setStartDate(formatDateForInput(task.start_date));
        setEndDate(formatDateForInput(task.end_date));
        setStatus(task.status || '');
        setColumnId(task.column_id ?? null);
      } catch (e: any) {
        if (!cancelled) setError('Failed to load task');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isOpen, taskId, state.activeBoardIndex]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (taskId == null) return;
    try {
      await apiPut(`/api/tasks/${taskId}`, {
        name: title,
        description: description || null,
        assignee_name: assignee || null,
        start_date: startDate || null,
        end_date: endDate || null,
        status,
        column_id: columnId,
      });
      // refresh boards after edit
      const boards = await fetchInitialBoards();
      dispatch({ type: 'SET_BOARDS', payload: boards });
      onClose();
    } catch (e: any) {
      setError('Failed to update task');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="text-lg font-bold text-black dark:text-white mb-6">Edit Task</h2>
      {error && <p className="text-red text-sm mb-2">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-xs font-bold text-medium-grey dark:text-white mb-2">Title</label>
          <input className="w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple border-medium-grey border-opacity-25" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="mb-6">
          <label className="block text-xs font-bold text-medium-grey dark:text-white mb-2">Description</label>
          <textarea className="w-full h-28 px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple resize-none border-medium-grey border-opacity-25" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="mb-6">
          <label className="block text-xs font-bold text-medium-grey dark:text-white mb-2">Assignee</label>
          <input className="w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple border-medium-grey border-opacity-25" value={assignee} onChange={(e) => setAssignee(e.target.value)} />
        </div>
        <div className="mb-6 flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          <div className="flex-1">
            <label className="block text-xs font-bold text-medium-grey dark:text-white mb-2">Start Date</label>
            <input type="date" className="w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple border-medium-grey border-opacity-25 dark:[color-scheme:dark]" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div className="flex-1">
            <label className="block text-xs font-bold text-medium-grey dark:text-white mb-2">End Date</label>
            <input type="date" className="w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple border-medium-grey border-opacity-25 dark:[color-scheme:dark]" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
        </div>
        <div className="mb-6">
          <label className="block text-xs font-bold text-medium-grey dark:text-white mb-2">Status</label>
          <select
            className="w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:bg-dark-grey dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple border-medium-grey border-opacity-25"
            value={status}
            onChange={(e) => {
              const val = e.target.value;
              setStatus(val);
              const found = columns.find(c => c.name === val);
              setColumnId(found ? found.id : null);
            }}
          >
            {columns.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="w-full bg-main-purple text-white font-bold py-2 px-4 rounded-full hover:bg-main-purple-hover transition duration-200">Save Changes</button>
      </form>
    </Modal>
  );
};

export default EditTaskModal;


