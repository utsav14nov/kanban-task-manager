
import React from 'react';
import ReactDOM from 'react-dom';
import SidebarContent from './SidebarContent';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
  onAddBoard: () => void;
}

const MobileSidebar: React.FC<MobileSidebarProps> = ({ isOpen, onClose, isDarkMode, setIsDarkMode, onAddBoard }) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start pt-24 md:hidden"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="bg-white dark:bg-dark-grey rounded-lg shadow-lg w-64"
        onClick={e => e.stopPropagation()}
      >
        <SidebarContent 
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
            onAddBoard={onAddBoard}
            isMobile={true}
        />
      </div>
    </div>,
    document.body
  );
};

export default MobileSidebar;
