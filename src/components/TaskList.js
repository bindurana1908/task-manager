import { useTaskContext } from '../context/TaskContext';
import TaskItem from './TaskItem';

function TaskList()
{
    const {tasks, taskStats} = useTaskContext();
    if (tasks.length === 0) {
        return (
            <div className='empty-search'>
                <h3>No tasks Found</h3>
                <p>Add a new task to get started.</p>
            </div>
        );
    }
    return (
        <div className='task-list'>
         <div className='task-stats'>
            <span>Total Tasks: {taskStats.total}</span>
            <span>Completed Tasks: {taskStats.completed}</span>
            <span>Pending Tasks: {taskStats.incomplete}</span>
            </div>
            <div className='tasks'>
                 {tasks.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))}
            </div>
           
        </div>
    );
}

export default TaskList;