
function LoggingForm(props){

    return(
        <div className="auth-form-content">
            <h1 className="auth-form-title">{props.FormName}</h1>
            <form className="auth-form" onSubmit={props.handlerSubmit}>
                <div className="task-form-field">
                    <label htmlFor="auth-username">Username</label>
                    <input
                        id="auth-username"
                        onChange={props.handlerChange}
                        value={props.userName}
                        type="text"
                        name="userName"
                        aria-required="true"
                        autoComplete="username"
                    />
                </div>
                <div className="task-form-field">
                    <label htmlFor="auth-password">Password</label>
                    <input
                        id="auth-password"
                        onChange={props.handlerChange}
                        value={props.password}
                        type="password"
                        name="password"
                        aria-required="true"
                        autoComplete={props.passwordAutoComplete}
                    />
                </div>
                <button className="tasks-action tasks-primary auth-submit" type="submit">{props.FormName}</button>
            </form>
        </div>
    );

}

export default LoggingForm;
