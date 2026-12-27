import LoggingForm from "../components/LoginSignupform";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./tasks.css";
import "./task-form.css";
import "./auth.css";

function Signup(){

    const [formData ,setFormData] = useState({userName : '', password: ''});
    const [error, setError] = useState('');
    const navigate = useNavigate();
    function handlerChange(event){
        const {name , value} = event.target;

        setFormData((prev)=>({
            ...prev,
            [name] : value,
        }));
    }
    async function handlerSubmit(event) {
        event.preventDefault();
        setError('');

        const userName = formData.userName.trim();
        const { password } = formData;

        if (!userName || !password.trim()) {
            setError('Username and password are required.');
            return;
        }

        let response;
        try {
            response = await fetch('http://localhost:5000/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userName, password }),
            });
        } catch {
            setError('Could not reach the server. Try again.');
            return;
        }

        if (response.status === 201) {
            navigate('/');
            return;
        }
        if (response.status === 409) {
            setError('Username is already taken.');
            return;
        }
        if (response.status === 400) {
            const body = await response.json().catch(() => null);
            const message = body?.message ?? body?.massage;
            setError(typeof message === 'string' && message.trim()
                ? message
                : 'Check your username and password and try again.');
            return;
        }

        setError('Could not create your account. Try again.');
    }

    return (
        <main className="tasks-dashboard auth-page">
            <div className="auth-content">
                <div className="auth-brand">
                    <span className="tasks-brand-icon" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="4.5" y="4.5" width="15" height="15" rx="3" />
                            <path d="m8.5 12 2.4 2.4 4.6-4.8" />
                        </svg>
                    </span>
                    <span>Task Manager</span>
                </div>
                <div className="auth-card">
                    <LoggingForm
                        handlerSubmit={handlerSubmit}
                        handlerChange={handlerChange}
                        userName={formData.userName}
                        password={formData.password}
                        FormName="Sign up"
                        err={error}
                    />
                    <p className="auth-footer">
                        Already have an account? <Link to="/login">Log in</Link>
                    </p>
                </div>

            </div>
        </main>
    );

}

export default Signup;
