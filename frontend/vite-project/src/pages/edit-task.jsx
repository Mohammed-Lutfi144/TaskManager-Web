import { useParams, Link, useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import { useState } from 'react'
import './tasks.css';
import './task-form.css';
function EditTask({tasks , onUpdateTask ,onLogout}){

    const { taskId } = useParams();
    const navigate = useNavigate();
    // find the task
    const task = tasks.find((t) => t.id == taskId);
    
    const [formData, setFormData] = useState({title: task?.title ??'' , description : task?.description??''});
    
    if(!task){
        return (
            <div className="tasks-dashboard">
                <PageHeader  onLogout={onLogout}/>
                <main className="tasks-shell tasks-main task-form-layout">
                    <section className="tasks-workspace task-form-empty" aria-labelledby="task-not-found-heading">
                        <h2 id="task-not-found-heading">Task not found</h2>
                        <p>This task may have been deleted or the link may be incorrect.</p>
                        <Link className="tasks-action tasks-primary" to="/tasks">Back to tasks</Link>
                    </section>
                </main>
            </div>
        );
    }

    function handlerChange(event){
        const{ name , value } = event.target;

        setFormData((prev)=>({
            ...prev,
            [name] : value
        }));
    }

    async function handlerSubmit(event){
        event.preventDefault();

        const validTitle = formData.title.trim();
        const validDescription = formData.description.trim()

        if(!validTitle || !validDescription){
            alert("Form cannot be contains any empty field or just spaces!");
            return ;
        }

        const updatedTask = {id: taskId, title :validTitle,description: validDescription};

        try{
           await onUpdateTask(updatedTask);
           navigate('/tasks');
        }catch(err){
        console.error('Error : Fail to modify a Task')
       }

    }

    return (
        <div className="tasks-dashboard">
            <PageHeader onLogout = {onLogout}/>
            <main className="tasks-shell tasks-main task-form-layout">
                <section className="tasks-workspace" aria-labelledby="edit-task-heading">
                    <header className="task-form-heading">
                        <h2 id="edit-task-heading">Edit task</h2>
                        <p>Both fields are required.</p>
                    </header>

                    <form onSubmit={handlerSubmit}>
                        <div className="task-form-fields">
                            <div className="task-form-field">
                                <label htmlFor="task-title">Task title</label>
                                <input
                                    id="task-title"
                                    type="text"
                                    name="title"
                                    aria-required="true"
                                    placeholder="e.g. Finish math assignment"
                                    value={formData.title}
                                    onChange={handlerChange}
                                />
                            </div>

                            <div className="task-form-field">
                                <label htmlFor="task-description">Description</label>
                                <textarea
                                    id="task-description"
                                    name="description"
                                    aria-required="true"
                                    rows={5}
                                    placeholder="e.g. Complete questions 1–5 before Friday."
                                    value={formData.description}
                                    onChange={handlerChange}
                                />
                            </div>
                        </div>

                        <div className="task-form-actions">
                            <Link className="tasks-action task-form-secondary" to="/tasks">Cancel</Link>
                            <button className="tasks-action tasks-primary" type="submit">Save changes</button>
                        </div>
                    </form>
                </section>
            </main>
        </div>
    );
}

export default EditTask;
