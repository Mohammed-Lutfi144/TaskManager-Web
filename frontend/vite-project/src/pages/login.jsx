import { useState } from "react";
import { Link } from "react-router-dom";
import LoggingForm from "../components/LoginSignupform";
import "./tasks.css";
import "./task-form.css";
import "./auth.css";

function Login(){

    const [formData , setFormData] = useState({userName: '', password: ''});

    function handlerChange(event){
        const {name , value} = event.target;

        setFormData( (prev) => ({
           ...prev,
            [name] : value
        })) ;
           
    }

    function handlerSubmit(event){
        event.preventDefault();

        const validUserName = formData.userName.trim();
        const validPassword = formData.password.trim();

        if( !validPassword || !validUserName){
            alert("Form cannot be contains any empty field or just spaces!");
            return;
        }

        console.log("Login form submitted");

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

