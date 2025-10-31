
import React, { useState } from 'react';
import Modal from './Modal';

interface AddColumnModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddColumn: (columnName: string) => void;
}

const AddColumnModal: React.FC<AddColumnModalProps> = ({ isOpen, onClose, onAddColumn }) => {
  const [columnName, setColumnName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!columnName.trim()) {
        setError("Can't be empty");
        return;
    }
    onAddColumn(columnName);
    setColumnName('');
    setError('');
  };

  const handleClose = () => {
    setColumnName('');
    setError('');
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <h2 className="text-lg font-bold text-black dark:text-white mb-4">Add New Column</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="columnName" className="block text-xs font-bold text-medium-grey dark:text-white mb-2">
            Column Name
          </label>
          <div className="relative">
            <input
              id="columnName"
              type="text"
              value={columnName}
              onChange={(e) => {
                setColumnName(e.target.value)
                setError('')
              }}
              placeholder="e.g. In Review"
              className={`w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple ${error ? 'border-red' : 'border-medium-grey border-opacity-25'}`}
            />
             {error && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red text-xs">{error}</span>}
          </div>
        </div>
        <button
          type="submit"
          className="w-full bg-main-purple text-white font-bold py-2 px-4 rounded-full hover:bg-main-purple-hover transition duration-200"
        >
          Create New Column
        </button>
      </form>
    </Modal>
  );
};

export default AddColumnModal;
