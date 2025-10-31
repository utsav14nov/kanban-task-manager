

import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Board, Task } from '../types';
import { fetchInitialBoards } from '../data/initialData';
import { apiGet, apiPost } from '../config/api';

interface AppState {
  boards: Board[];
  activeBoardIndex: number;
}

type Action = 
  | { type: 'SET_ACTIVE_BOARD'; payload: number }
  | { type: 'SET_BOARDS'; payload: Board[] }
  | { type: 'ADD_BOARD'; payload: Board }
  | { type: 'ADD_COLUMN'; payload: string }
  | { type: 'ADD_TASK'; payload: Task };

const initialState: AppState = {
  boards: [],
  activeBoardIndex: 0,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
  setActiveBoardIndex: (index: number) => void;
  addBoard: (board: Board) => Promise<void>;
  addColumn: (columnName: string) => Promise<void>;
  addTask: (task: Task, columnId: number) => Promise<void>;
}>({
  state: initialState,
  dispatch: () => null,
  setActiveBoardIndex: () => {},
  addBoard: async () => {},
  addColumn: async () => {},
  addTask: async () => {},
});

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'SET_ACTIVE_BOARD':
      return {
        ...state,
        activeBoardIndex: action.payload,
      };
    case 'SET_BOARDS':
      // Preserve active board index if still valid, otherwise reset to 0
      const preservedIndex = state.activeBoardIndex < action.payload.length 
        ? state.activeBoardIndex 
        : 0;
      return {
        ...state,
        boards: action.payload,
        activeBoardIndex: preservedIndex,
      };
    case 'ADD_BOARD':
        const newBoards = [...state.boards, action.payload];
        return {
          ...state,
          boards: newBoards,
          activeBoardIndex: newBoards.length - 1,
        };
    case 'ADD_COLUMN': {
        if (state.activeBoardIndex < 0 || state.activeBoardIndex >= state.boards.length) {
            return state;
        }
        const newBoardsWithColumn = JSON.parse(JSON.stringify(state.boards));
        newBoardsWithColumn[state.activeBoardIndex].columns.push({ name: action.payload, tasks: [] });
        return {
            ...state,
            boards: newBoardsWithColumn,
        };
    }
    case 'ADD_TASK': {
        const { status } = action.payload;
        const newBoardsWithTask = JSON.parse(JSON.stringify(state.boards));
        const activeBoard = newBoardsWithTask[state.activeBoardIndex];
        const column = activeBoard.columns.find((c: { name: string; }) => c.name === status);
        if (column) {
            column.tasks.push(action.payload);
        }
        return {
            ...state,
            boards: newBoardsWithTask,
        };
    }
    default:
      return state;
  }
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const boards = await fetchInitialBoards();
      if (!cancelled) {
        dispatch({ type: 'SET_BOARDS', payload: boards });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const setActiveBoardIndex = (index: number) => {
    dispatch({ type: 'SET_ACTIVE_BOARD', payload: index });
  };

  const addBoard = async (board: Board) => {
    await apiPost('/api/boards', { name: board.name });
    // Refresh boards from backend to get updated data
    const refreshedBoards = await fetchInitialBoards();
    // Find the newly created board and set it as active
    const newBoardIndex = refreshedBoards.findIndex(b => b.name === board.name);
    dispatch({ type: 'SET_BOARDS', payload: refreshedBoards });
    if (newBoardIndex >= 0) {
      dispatch({ type: 'SET_ACTIVE_BOARD', payload: newBoardIndex });
    }
  };
  
  const addColumn = async (columnName: string) => {
    // Retrieve boards from backend to get the active board's id without altering UI types
    const fullBoards = await apiGet<any[]>('/api/boards');
    const active = fullBoards[state.activeBoardIndex];
    const boardId = active?.id;
    if (!boardId) return;
    await apiPost('/api/columns', { name: columnName, board_id: boardId });
    // Refresh boards from backend to get updated data
    const refreshedBoards = await fetchInitialBoards();
    dispatch({ type: 'SET_BOARDS', payload: refreshedBoards });
  };

  const addTask = async (task: Task, columnId: number) => {
    // Use provided columnId; still look up active board id
    const fullBoards = await apiGet<any[]>('/api/boards');
    const active = fullBoards[state.activeBoardIndex];
    const boardId = active?.id;
    if (!boardId) return;

    await apiPost('/api/tasks', {
      name: task.title,
      description: task.description ?? null,
      assignee_name: task.assignee ?? null,
      start_date: task.startDate ?? null,
      end_date: task.endDate ?? null,
      status: task.status,
      board_id: boardId,
      column_id: columnId,
    });

    // Refresh boards from backend to get updated data
    const refreshedBoards = await fetchInitialBoards();
    dispatch({ type: 'SET_BOARDS', payload: refreshedBoards });
  };

  return (
    <AppContext.Provider value={{ state, dispatch, setActiveBoardIndex, addBoard, addColumn, addTask }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);