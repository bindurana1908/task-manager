import {createContext, useContext, useReducer} from 'react';

// Intial State- application staring point

const initialState = {
    tasks: [
        {
            id: 1,
            title: 'Task 1',
            description: 'This is the first task',
            completed: false,
            priority: 'high',
            createdAt: new Date().toISOString(),
        },
        {
            id: 2,
            title: 'Task 2',
            description: 'This is the second task',
            completed: false,
            priority: 'medium',
            createdAt: new Date().toISOString(),
        }
    ],
    filter : 'all',
    searchTerm: '',
    isLoading: false,
    error: null,
    history: [] //for undo/redo functionality
};

// Action Types using contants to avoid typos
export const ACTIONS = {
    ADD_TASK: 'ADD_TASK',
    DELETE_TASK: 'DELETE_TASK', 
    EDIT_TASK: 'EDIT_TASK',
    TOGGLE_TASK: 'TOGGLE_TASK',
    SET_FILTER: 'SET_FILTER',
    SET_SEARCH: 'SET_SEARCH',
    UNDO_ACTION: 'UNDO_ACTION',
    SET_LOADING: 'SET_LOADING', 
};

const taskReducer = (state, action) => {

    // always save current state to history before making changes for undo functionality
    const saveToHistory = (currentstate) => ({
        ...currentstate,
     history: [...state.history, state.tasks].slice(-10) // keep last 10 states in history
    })
   
    switch (action.type) 
    {
         case ACTIONS.ADD_TASK:
           const newTask = {
                id: Date.now(),
                title: action.payload.title,    
                description: action.payload.description,
                completed: false,
                priority: action.payload.priority,
                createdAt: new Date().toISOString(),
           };
           return saveToHistory({
                ...state,
                tasks: [...state.tasks, newTask],
           });
           case ACTIONS.DELETE_TASK:
            return saveToHistory({
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload.id),
            });
           case ACTIONS.TOGGLE_TASK:
            console.log("toggle")
            return saveToHistory({
                ...state,   
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id ? {...task, completed: !task.completed} : task
                ),
            })
            case ACTIONS.EDIT_TASK:
                console.log("edit task")
            return saveToHistory({
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id ? {...task, ...action.payload.updatedTask} : task
                ),
            });
            case ACTIONS.SET_FILTER:
            return {
                ...state,
                filter: action.payload.filter,
            };
            case ACTIONS.SET_SEARCH:
            return {
                ...state,
                searchTerm: action.payload.searchTerm,
            };
           case ACTIONS.UNDO_ACTION: {
                if (state.history.length === 0) {
                    return state;
                }

                return {
                    ...state,
                    tasks: state.history[state.history.length - 1],
                   history: state.history.slice(0, -1)
                };
                }
            case ACTIONS.SET_LOADING:
            return {
                ...state,
                isLoading: action.payload.isLoading,
            };
            default:
            throw new Error(`Unhandled action type: ${action.type}`);
           
    }
}
    

// Create a context for tasks
const TaskContext = createContext();
// Custom hook to use the TaskContext

export const useTaskContext = () => {
    const context = useContext(TaskContext);
    if(!context) {
        throw new Error('useTaskContext must be used within a TaskProvider');
    }
    return context;
}
// step 2: Create a provider component
export const TaskProvider = ({ children }) => 
    {
        const [state, dispatch] = useReducer(taskReducer, initialState);
        const addTask = (taskData) => {
            dispatch({ type: ACTIONS.ADD_TASK, payload: taskData });
        };
        const deleteTask = (taskId) => {
            dispatch({ type: ACTIONS.DELETE_TASK, payload: { id: taskId } });
        }
        const editTask = (taskId, updatedTask) => {
            dispatch({ type: ACTIONS.EDIT_TASK, payload: { id: taskId, updatedTask } });
        }
        const toggleTask = (taskId) => {
            dispatch({ type: ACTIONS.TOGGLE_TASK, payload: { id: taskId } });
        }
        const setFilter = (filter) => {
            dispatch({ type: ACTIONS.SET_FILTER, payload: { filter } });
        }
        const setSearchTerm = (searchTerm) => {
            dispatch({ type: ACTIONS.SET_SEARCH, payload: { searchTerm } });
        }
        const undoAction = () => {
            dispatch({ type: ACTIONS.UNDO_ACTION });
        }
        const setLoading = (isLoading) => {
            dispatch({ type: ACTIONS.SET_LOADING, payload: { isLoading } });
        }

        // Filter tasks based on the current filter and search term
        const filteredTasks = state.tasks.filter(task => {
           const matchesFilter = state.filter === 'all' || (state.filter === 'completed' && task.completed) || (state.filter === 'incomplete' && !task.completed);
           const matchesSearch = task.title.toLowerCase().includes(state.searchTerm.toLowerCase()) || task.description.toLowerCase().includes(state.searchTerm.toLowerCase());
           return matchesFilter && matchesSearch;
        });

        const taskStats = {
            total: state.tasks.length,
            completed: state.tasks.filter(task => task.completed).length,
            incomplete: state.tasks.filter(task => !task.completed).length,
        };
        const value= {
           //state
            tasks: filteredTasks,
            filter: state.filter,
            searchTerm: state.searchTerm,
            isLoading: state.isLoading,
            taskStats,
            canUndo: state.history.length > 0,

            //actions
            addTask,
            deleteTask,
            editTask,
            toggleTask,
            setFilter,
            setSearchTerm,
            undoAction,
            setLoading
        }
        return (
            <TaskContext.Provider value={value}>
                {children}
            </TaskContext.Provider>
        );
    }
    export default TaskProvider;