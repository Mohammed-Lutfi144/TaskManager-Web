import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import './tasks.css';
import './task-form.css';
function CreateTask({onCreateTask,onLogout}){

    const [formData, setFormData] = useState({title: '', description : ''});
    const navigate = useNavigate();


    function handlerChange(event){
        const {name ,value} = event.target;

        setFormData((prev)=>({
            ...prev,
            [name]: value,
        }));
    }
    async function handlerSubmit(event){
       event.preventDefault();
       
       const validTitle = formData.title.trim();
       const validDescription = formData.description.trim();

       if(!validTitle || !validDescription){
            alert("Form cannot be contains any empty field or just spaces!");
            return;
       }

       console.log('submission : ', validTitle, validDescription);
       const newTask = {title : validTitle, description : validDescription};
       try{
           await onCreateTask(newTask);
           navigate('/tasks');
       }catch(err){
        console.error('Error : Fail to create a Task')
       }

       
    }
    return (
        <div className="tasks-dashboard">
            <PageHeader onLogout={onLogout}/>
            <main className="tasks-shell tasks-main task-form-layout">
                <section className="tasks-workspace" aria-labelledby="create-task-heading">
                    <header className="task-form-heading">
                        <h2 id="create-task-heading">Create a task</h2>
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
                            <button className="tasks-action tasks-primary" type="submit">Create task</button>
                        </div>
                    </form>
                </section>
            </main>
        </div>
    );
       

}

export default CreateTask;
