
import React, { useState } from 'react';
import Modal from './Modal';

interface AddBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBoard: (boardName: string) => void;
}

const AddBoardModal: React.FC<AddBoardModalProps> = ({ isOpen, onClose, onAddBoard }) => {
  const [boardName, setBoardName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!boardName.trim()) {
        setError("Can't be empty");
        return;
    }
    onAddBoard(boardName);
    setBoardName('');
    setError('');
  };

  const handleClose = () => {
    setBoardName('');
    setError('');
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <h2 className="text-lg font-bold text-black dark:text-white mb-4">Add New Board</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="boardName" className="block text-xs font-bold text-medium-grey dark:text-white mb-2">
            Board Name
          </label>
          <div className="relative">
            <input
              id="boardName"
              type="text"
              value={boardName}
              onChange={(e) => {
                setBoardName(e.target.value)
                setError('')
              }}
              placeholder="e.g. Web Design"
              className={`w-full px-4 py-2 border rounded-md bg-transparent text-black dark:text-white dark:border-lines-dark focus:outline-none focus:ring-2 focus:ring-main-purple ${error ? 'border-red' : 'border-medium-grey border-opacity-25'}`}
            />
             {error && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red text-xs">{error}</span>}
          </div>
        </div>
        <button
          type="submit"
          className="w-full bg-main-purple text-white font-bold py-2 px-4 rounded-full hover:bg-main-purple-hover transition duration-200"
        >
          Create New Board
        </button>
      </form>
    </Modal>
  );
};

export default AddBoardModal;