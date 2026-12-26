import { useState } from 'react'
import { Link } from 'react-router-dom'
import ListTasks from '../components/ListTasks.jsx'
import './tasks.css'

const filters = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'done', label: 'Done' },
]

const emptyMessages = {
    all: 'Create a task to start your list.',
    pending: 'Tasks you still need to finish will appear here.',
    done: 'Tasks you mark as done will appear here.',
}

function Tasks({tasks, handleCompletion, onDeleteTask}) {
    const [filter, setFilter] = useState('all')
    const [searchText, setSearchText ] = useState('')


    // status filter
    const filteredList = filter === 'all'
        ? tasks
        : tasks.filter(task => task.state === filter)

    function filterHolder(status) {
        setFilter(status)
    }


    // Search filter 
    const query = searchText.trim().toLowerCase();

    const visibleTasks = query === ''
        ? filteredList
        : filteredList.filter(task => task.title.toLowerCase().includes(query))


    

    return (
        <div className="page-container tasks-dashboard">
            <header className="tasks-header">
                <div className="tasks-shell tasks-header-inner">
                    <div className="tasks-brand">
                        <span className="tasks-brand-icon" aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="4.5" y="4.5" width="15" height="15" rx="3" />
                                <path d="m8.5 12 2.4 2.4 4.6-4.8" />
                            </svg>
                        </span>
                        <div>
                            <h1>Task Manager</h1>
                            <p>A dashboard to manage your day</p>
                        </div>
                    </div>
                    <Link className="tasks-action tasks-logout" to="/login">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                            aria-hidden="true">
                            <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4m5-13 5 5-5 5m-7-5h12" />
                        </svg>
                        Log out
                    </Link>
                </div>
            </header>

            <main className="tasks-shell tasks-main">
                <section className="tasks-workspace" aria-labelledby="tasks-heading">
                    <div className="tasks-workspace-header">
                        <div>
                            <h2 id="tasks-heading">My tasks</h2>
                            <p className="tasks-count" role="status">
                                {visibleTasks.length} {visibleTasks.length === 1 ? 'task' : 'tasks'} shown
                            </p>
                        </div>
                        <Link className="tasks-action tasks-primary" to="/tasks/new">
                            <span className="tasks-plus" aria-hidden="true">+</span> Add task
                        </Link>
                    </div>

                    <div className="tasks-toolbar">
                        <div className="tasks-search">
                            <svg className="tasks-search-icon" aria-hidden="true" width="18" height="18"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                strokeWidth="1.8" strokeLinecap="round">
                                <circle cx="10.5" cy="10.5" r="6" />
                                <path d="m15 15 4 4" />
                            </svg>
                            <input
                                className="tasks-search-input"
                                type="search"
                                name="search"
                                aria-label="Search tasks by title"
                                placeholder="Search tasks…"
                                value={searchText}
                                onChange={event => setSearchText(event.target.value)}
                            />
                        </div>
                        <div className="tasks-filters" role="group" aria-label="Filter tasks by status">
                            {filters.map(({ value, label }) => (
                                <button
                                    key={value}
                                    type="button"
                                    aria-pressed={filter === value}
                                    onClick={() => filterHolder(value)}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {visibleTasks.length > 0 ? (
                        <ListTasks tasks={visibleTasks} onCompletionChange={handleCompletion} onDeleteTask={onDeleteTask} />
                    ) : (
                        <div className="tasks-empty">
                            <span className="tasks-empty-icon" aria-hidden="true">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />
                                </svg>
                            </span>
                            <h3>{filter === 'all' ? 'No tasks yet' : `No ${filter} tasks`}</h3>
                            <p>{emptyMessages[filter]}</p>
                            {filter === 'all' && (
                                <Link className="tasks-action tasks-primary" to="/tasks/new">
                                    <span className="tasks-plus" aria-hidden="true">+</span> Add task
                                </Link>
                            )}
                        </div>
                    )}
                </section>
            </main>
        </div>
    )
}

export default Tasks
