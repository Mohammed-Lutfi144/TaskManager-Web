import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoggingForm from "../components/LoginSignupform";
import "./tasks.css";
import "./task-form.css";
import "./auth.css";

function Login({onLogin}){

    const [formData , setFormData] = useState({userName: '', password: ''});
    const [error, setError] = useState(false);
    const navigate = useNavigate();
    function handlerChange(event){
        const {name , value} = event.target;

        setFormData( (prev) => ({
           ...prev,
            [name] : value
        })) ;
           
    }

    async function handlerSubmit(event){
        event.preventDefault();

        const validUserName = formData.userName.trim();
        const validPassword = formData.password.trim();

        if( !validPassword || !validUserName){
            alert("Form cannot be contains any empty field or just spaces!");
            return;
        }

        const response = await fetch("http://localhost:5000/api/auth/login",{
            method : 'POST',
            headers : {'Content-Type' : 'application/json'},
            body: JSON.stringify({
                userName : validUserName,
                password : formData.password
            })
        })

        if(response.status === 200){
            const data = await response.json();
            const token = data.token;
            onLogin(token);
            navigate('/tasks');
        }
        if(response.status === 401){
            setError(true);
        }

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
                        passwordAutoComplete="current-password"
                        FormName="Log in"
                        err = {error ? 'Invalid username or password' : ''}
                    />
                    <p className="auth-footer">
                        New to Task Manager? <Link to="/signup">Create an account</Link>
                    </p>
                </div>
            </div>
        </main>
    );

}

export default Login;

