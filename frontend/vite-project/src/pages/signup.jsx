import LoggingForm from "../components/LoginSignupform";
import { Link } from "react-router-dom";
import { useState } from "react";
import "./tasks.css";
import "./task-form.css";
import "./auth.css";

function Signup(){

    const [formData ,setFormData] = useState({userName : '', password: ''});

    function handlerChange(event){
        const {name , value} = event.target;

        setFormData((prev)=>({
            ...prev,
            [name] : value,
        }));
    }
    function handlerSubmit(event){
        event.preventDefault();

        const validUserName = formData.userName.trim();
        const validPassword = formData.password.trim();

        if(!validPassword || !validUserName){
             alert("Form cannot be contains any empty field or just spaces!");
            return;
        }

        console.log('Submitted new singUp');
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
