
import './App.css';
import TaskProvider from './context/TaskContext';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import FilterControls  from './components/FilterControls';

function App() {
  return (
    <TaskProvider>
    <div className="App">
      <header className="App-header">
        <h1>Task Manager</h1>
        <p>Built with React context API & UseReducer</p>
      </header>
      <div className="app-main">
        <div className='sidebar'>
          <TaskForm />
        </div>
         <div className='content'>
           <FilterControls />
          <TaskList />
        </div>
      </div>
    </div>
    </TaskProvider>
   
  );
}

export default App;
