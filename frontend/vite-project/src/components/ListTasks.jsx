import { Link } from 'react-router-dom'

function ListTasks({ tasks, onCompletionChange, onDeleteTask }) {
    return (
        <ul className="tasks-list">
            {tasks.map(task => {
                const completed = task.state === 'done'

                return (
                    <li className="task-row" key={task.id}>
                        <input
                            className="task-checkbox"
                            type="checkbox"
                            checked={completed}
                            aria-label={`Mark ${task.title} as ${completed ? 'pending' : 'done'}`}
                            onChange={event => onCompletionChange(task.id, event.target.checked)}
                        />
                        <div className="task-copy">
                            <h3 className="task-title">{task.title}</h3>
                            {task.description && <p>{task.description}</p>}
                        </div>
                        <span className={`task-status task-status--${task.state}`}>
                            {completed ? 'Done' : 'Pending'}
                        </span>
                        <div className="task-actions">
                            <Link
                                className="tasks-action task-edit"
                                to={`/tasks/${task.id}/edit`}
                                aria-label={`Edit ${task.title}`}
                            >
                                Edit
                            </Link>
                            <button className="tasks-action task-delete" type="button" onClick={()=>onDeleteTask(task.id)}>
                                Delete
                            </button>
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}

export default ListTasks
