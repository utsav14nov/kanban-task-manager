
import React, { useState, useEffect } from 'react';
import { Board, Task } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import BoardComponent from './components/Board';
import { AppProvider, useAppContext } from './context/AppContext';
import AddBoardModal from './components/AddBoardModal';
import AddColumnModal from './components/AddColumnModal';
import AddTaskModal from './components/AddTaskModal';
import EditTaskModal from './components/EditTaskModal.tsx';
import MobileSidebar from './components/MobileSideBar';

const AppContent: React.FC = () => {
  const { state, addBoard, addColumn, addTask } = useAppContext();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isAddBoardModalOpen, setIsAddBoardModalOpen] = useState(false);
  const [isAddColumnModalOpen, setIsAddColumnModalOpen] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [editTaskId, setEditTaskId] = useState<number | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const activeBoard = state.boards[state.activeBoardIndex];

  const handleAddBoard = async (boardName: string) => {
    const newBoard: Board = {
      name: boardName,
      columns: [],
    };
    await addBoard(newBoard);
    setIsAddBoardModalOpen(false);
  };

  const handleAddColumn = (columnName: string) => {
    addColumn(columnName);
    setIsAddColumnModalOpen(false);
  };

  const handleAddTask = (task: Task, columnId: number) => {
    addTask(task, columnId);
    setIsAddTaskModalOpen(false);
  };

  return (
    <div className="flex h-screen w-screen font-sans bg-light-grey dark:bg-very-dark-grey text-black dark:text-white">
      <Sidebar
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onAddBoard={() => setIsAddBoardModalOpen(true)}
      />
      <div className="flex flex-col flex-grow">
        <Header 
          boardName={activeBoard?.name || ''} 
          onAddTask={() => setIsAddTaskModalOpen(true)}
          isAddTaskDisabled={!activeBoard || activeBoard.columns.length === 0}
          onMobileMenuClick={() => setIsMobileSidebarOpen(true)}
        />
        <main className="flex-grow overflow-x-auto p-4 md:p-6 bg-light-grey dark:bg-very-dark-grey">
          {activeBoard ? (
            <BoardComponent 
              board={activeBoard} 
              onAddColumn={() => setIsAddColumnModalOpen(true)}
              onTaskClick={(taskId) => setEditTaskId(taskId)}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-center">
              <p className="text-medium-grey text-lg font-bold">
                No boards available. Create a new board to get started.
              </p>
            </div>
          )}
        </main>
      </div>
       <MobileSidebar 
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onAddBoard={() => {
          setIsMobileSidebarOpen(false);
          setIsAddBoardModalOpen(true);
        }}
      />
      <AddBoardModal
        isOpen={isAddBoardModalOpen}
        onClose={() => setIsAddBoardModalOpen(false)}
        onAddBoard={handleAddBoard}
      />
      <AddColumnModal
        isOpen={isAddColumnModalOpen}
        onClose={() => setIsAddColumnModalOpen(false)}
        onAddColumn={handleAddColumn}
      />
      <AddTaskModal
        isOpen={isAddTaskModalOpen}
        onClose={() => setIsAddTaskModalOpen(false)}
        onAddTask={handleAddTask}
      />
      <EditTaskModal
        isOpen={editTaskId != null}
        taskId={editTaskId}
        onClose={() => setEditTaskId(null)}
      />
    </div>
  );
};


const App: React.FC = () => (
  <AppProvider>
    <AppContent />
  </AppProvider>
);

export default App;
