import {useTaskContext} from '../context/TaskContext';

function FilterControls()
{
    const {filter,searchTerm, setSearchTerm,setFilter,undoAction,canUndo} = useTaskContext();
    return (
    <div className='filter-controls'>
        <div className='search-actions'>
            <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='search-input'
            />
        </div>
        <div className='filter-actions'>
            <label>Filter:</label>
            <div className='filter-buttons'>
               {['all', 'completed', 'incomplete'].map((filterOption) => (
                    <button
                        key={filterOption}
                        className={filter === filterOption ? 'active' : ''}
                        onClick={() => setFilter(filterOption)} >
                        {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
                    </button>
                ))}
            </div>
            <div className='action-section'>
                <button onClick={undoAction} disabled={!canUndo} className='undo-button'>
                    Undo
                </button>
            </div>
        </div>
        </div>
    )
}

export default FilterControls;