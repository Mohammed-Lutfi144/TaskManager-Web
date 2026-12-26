import { Routes , Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import Login from './pages/login.jsx'
import Signup from './pages/signup.jsx'
import Tasks from './pages/tasks.jsx'
import CreateTask from './pages/create-task.jsx'
import EditTask from './pages/edit-task.jsx'

function App() {

  const initialTasks = [
    { id: '1', title: 'solve Math', description: 'solving Assignment 3', state: 'pending' },
    { id: '2', title: 'Clean room', description: 'Clean my room', state: 'done' },
    { id: '3', title: 'do homework', description: 'Do DF homework Project', state: 'pending' },
  ]

  const [tasks, setTasks] = useState(initialTasks);

  function handleCompletion(taskId, completed) {
        setTasks(currentTasks => currentTasks.map(task => (
            task.id === taskId
                ? { ...task, state: completed ? 'done' : 'pending' }
                : task
        )))
    }
  
  function handlerCreateTask(task){

      const newTask = {
          id: crypto.randomUUID(),
          title : task.title,
          description : task.description,
          state : 'pending'
      };

      setTasks((prevTasks)=>[...prevTasks, newTask]);
  };

  function onUpdateTask(updatedTask){
    //update task
    setTasks((currentTasks) => currentTasks.map((task)=>(
          task.id === updatedTask.id 
            ? {...task,
                title : updatedTask.title,
                  description : updatedTask.description
              }
            : task

        )))
    
  }

  function handlerDeleteTask(taskId){
    setTasks((currentTask)=>currentTask.filter(
      task => task.id != taskId
    ))
  }

  return (
          <Routes>
              <Route path='/' element={<Login/>}/>
              <Route path="/login" element={<Login />} />
              <Route path='/signup' element={<Signup/>}/>
              <Route path='/tasks' element={<Tasks tasks={tasks} handleCompletion={handleCompletion} onDeleteTask={handlerDeleteTask}/>}/>
              <Route path='/tasks/new' element={<CreateTask onCreateTask={handlerCreateTask}/>}/>
              <Route path='/tasks/:taskId/edit' element={<EditTask tasks={tasks} onUpdateTask={onUpdateTask}/>}/>
            </Routes>
      );
      
}
export default App
