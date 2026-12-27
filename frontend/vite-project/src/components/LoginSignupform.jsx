import { useState } from 'react';

function LoggingForm(props){
    const [showPassword, setShowPassword] = useState(false);
    const passwordAction = showPassword ? 'Hide' : 'Show';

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
                    <div className="auth-password-field">
                        <input
                            id="auth-password"
                            onChange={props.handlerChange}
                            value={props.password}
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            aria-required="true"
                            autoComplete={props.passwordAutoComplete}
                        />
                        <button
                            className="tasks-action auth-password-toggle"
                            type="button"
                            aria-label={`${passwordAction} password`}
                            aria-controls="auth-password"
                            onClick={() => setShowPassword(visible => !visible)}
                        >
                            {passwordAction}
                        </button>
                    </div>
                </div>
                {props.err && <p className="app-alert" role="alert">{props.err}</p>}
                <button className="tasks-action tasks-primary auth-submit" type="submit">{props.FormName}</button>
            </form>
        </div>
    );

}

export default LoggingForm;
