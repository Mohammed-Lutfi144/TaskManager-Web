import { Link } from 'react-router-dom'

function PageHeader({onLogout}){
    return(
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
                    <button className="tasks-action tasks-logout" onClick={onLogout}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                            aria-hidden="true">
                            <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4m5-13 5 5-5 5m-7-5h12" />
                        </svg>
                        Log out
                    </button>
                </div>
            </header>
    );
}

export default PageHeader;