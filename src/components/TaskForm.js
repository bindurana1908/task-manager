import {useState} from 'react';
import { useTaskContext } from '../context/TaskContext';

function TaskForm()
{
    const {addTask} =  useTaskContext();
    const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium'
});
    const handelSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim()) {
            alert('Title is required');
            return;
        }
        addTask(formData);
        setFormData({
            title: '',
            description: '',
            priority: 'medium',
        });
    }

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value,
        }));
    }

    return (
        <form className='task-form' onSubmit={handelSubmit}>
            <h2>Add New Task</h2>
            <div className='form-group'>
                <label htmlFor="title">Title *:</label>
                <input
                type="text"
                id="title"
                name="title"
                placeholder="Enter Task title"
                value={formData.title}
                onChange={handleChange}
                required
            />
            </div>

            <div className='form-group'>
                <label htmlFor="description">Description :</label>
                <textarea
                type="text"
                id="description"
                name="description"
                placeholder="Enter Task description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
            />
            </div>
              <div className='form-group'>
                <label htmlFor="priority">Priority :</label>
                 <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
            </div>
           
           
           
            <button type="submit" className='task-button' disabled={!formData.title.trim()}>
                Add Task
            </button>
        </form>
    );
}

export default TaskForm;