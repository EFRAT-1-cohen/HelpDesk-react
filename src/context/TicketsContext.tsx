import { createContext, useReducer, type ReactNode } from 'react';
import { ticketsService } from '../services/ticketsService';
import type { Ticket, Status, Priority } from '../types';

// טיפוסים עבור ה-State
interface TicketsState {
  tickets: Ticket[];
  statuses: Status[];
  priorities: Priority[];
  isLoading: boolean;
  error: string | null;
}

// טיפוסים עבור ה-Actions
type TicketsAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: { tickets: Ticket[]; statuses: Status[]; priorities: Priority[] } }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'ADD_TICKET'; payload: Ticket }
  | { type: 'UPDATE_TICKET'; payload: Ticket }
  | { type: 'DELETE_TICKET'; payload: number }
  | { type: 'ADD_STATUS'; payload: Status }
  | { type: 'ADD_PRIORITY'; payload: Priority }
  | { type: 'CLEAR_TICKETS' };

// המצב ההתחלתי
const initialState: TicketsState = {
  tickets: [],
  statuses: [],
  priorities: [],
  isLoading: false,
  error: null,
};

// ה-Reducer - מנהל את כל השינויים ב-state
function ticketsReducer(state: TicketsState, action: TicketsAction): TicketsState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, isLoading: true, error: null };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        isLoading: false,
        tickets: action.payload.tickets,
        statuses: action.payload.statuses,
        priorities: action.payload.priorities,
      };
    case 'FETCH_ERROR':
      return { ...state, isLoading: false, error: action.payload };
    case 'ADD_TICKET':
      return { ...state, tickets: [...state.tickets, action.payload] };
    case 'UPDATE_TICKET':
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TICKET':
      return {
        ...state,
        tickets: state.tickets.filter((t) => t.id !== action.payload),
      };
    case 'ADD_STATUS':
      return { ...state, statuses: [...state.statuses, action.payload] };
    case 'ADD_PRIORITY':
      return { ...state, priorities: [...state.priorities, action.payload] };
    case 'CLEAR_TICKETS':
      return initialState;
    default:
      return state;
  }
}

// טיפוס ה-Context
interface TicketsContextType {
  tickets: Ticket[];
  statuses: Status[];
  priorities: Priority[];
  isLoading: boolean;
  error: string | null;
  fetchTickets: () => Promise<void>;
  addTicket: (data: { subject: string; description: string; priority_id?: number }) => Promise<Ticket>;
  updateTicket: (id: number, data: { status_id?: number; priority_id?: number; assigned_to?: number | null }) => Promise<void>;
  deleteTicket: (id: number) => Promise<void>;
  addStatus: (name: string) => Promise<void>;
  addPriority: (name: string) => Promise<void>;
  clearTickets: () => void;
}

const TicketsContext = createContext<TicketsContextType | undefined>(undefined);

interface TicketsProviderProps {
  children: ReactNode;
}

export function TicketsProvider({ children }: TicketsProviderProps) {
  const [state, dispatch] = useReducer(ticketsReducer, initialState);

  // טעינת כל הטיקטים, סטטוסים ועדיפויות
  const fetchTickets = async () => {
    try {
      dispatch({ type: 'FETCH_START' });
      const [tickets, statuses, priorities] = await Promise.all([
        ticketsService.getAllTickets(),
        ticketsService.getStatuses(),
        ticketsService.getPriorities(),
      ]);
      dispatch({ type: 'FETCH_SUCCESS', payload: { tickets, statuses, priorities } });
    } catch {
      dispatch({ type: 'FETCH_ERROR', payload: 'שגיאה בטעינת הנתונים' });
    }
  };

  // הוספת טיקט חדש
  const addTicket = async (data: { subject: string; description: string; priority_id?: number }): Promise<Ticket> => {
    const newTicket = await ticketsService.createTicket(data);
    dispatch({ type: 'ADD_TICKET', payload: newTicket });
    return newTicket;
  };

  // עדכון טיקט
  const updateTicket = async (id: number, data: { status_id?: number; priority_id?: number; assigned_to?: number | null }) => {
    const updatedTicket = await ticketsService.updateTicket(id, data);
    dispatch({ type: 'UPDATE_TICKET', payload: updatedTicket });
  };

  // מחיקת טיקט
  const deleteTicket = async (id: number) => {
    await ticketsService.deleteTicket(id);
    dispatch({ type: 'DELETE_TICKET', payload: id });
  };

  // הוספת סטטוס חדש
  const addStatus = async (name: string) => {
    const newStatus = await ticketsService.createStatus(name);
    dispatch({ type: 'ADD_STATUS', payload: newStatus });
  };

  // הוספת עדיפות חדשה
  const addPriority = async (name: string) => {
    const newPriority = await ticketsService.createPriority(name);
    dispatch({ type: 'ADD_PRIORITY', payload: newPriority });
  };

  // ניקוי הטיקטים (בעת התנתקות)
  const clearTickets = () => {
    dispatch({ type: 'CLEAR_TICKETS' });
  };

  return (
    <TicketsContext.Provider
      value={{
        tickets: state.tickets,
        statuses: state.statuses,
        priorities: state.priorities,
        isLoading: state.isLoading,
        error: state.error,
        fetchTickets,
        addTicket,
        updateTicket,
        deleteTicket,
        addStatus,
        addPriority,
        clearTickets,
      }}
    >
      {children}
    </TicketsContext.Provider>
  );
}

export { TicketsContext };
