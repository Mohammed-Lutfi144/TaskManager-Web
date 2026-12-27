import { Routes , Route,Navigate, Outlet } from 'react-router-dom'
import { useState , useEffect } from 'react'
import './App.css'
import Login from './pages/login.jsx'
import Signup from './pages/signup.jsx'
import Tasks from './pages/tasks.jsx'
import CreateTask from './pages/create-task.jsx'
import EditTask from './pages/edit-task.jsx'

function RequiredAuth({token}){
    if(!token)
        return <Navigate to="/login" replace/>

    return <Outlet/>
}

function App() {


  const [tasks, setTasks] = useState([]);
  const [tokens, setTokens] = useState('');
  const [taskError, setTaskError] = useState('');

  useEffect(()=>{
      // wait till token exist
      if (!tokens) {
        console.log('no tokens');
        return ;
      }

      const controller = new AbortController();

      async function fetchTasks(){
        try{
          const response = await fetch('http://localhost:5000/api/tasks',{
            headers : {
              Authorization : `Bearer ${tokens}`,
            },
            signal : controller.signal,
          });

          if(!response.ok) {
            throw new Error('Failed to fetch tasks');
          }
          const data = await response.json();
          //add ids to the takes
          const dataWithIds = data.map((t) =>({
            ...t,
            id : t._id,
          }))
          setTasks(dataWithIds);
        }catch(err){
          console.error('Failed to fetch the data')
        }

      };
      //call the fetching function
      fetchTasks();
      return () =>  {
        controller.abort();
      };
  },[tokens]);

  async function handleCompletion(taskId, completed) {
       setTaskError('');
    try{
      const response = await fetch(`http://localhost:5000/api/tasks/${taskId}`,{
        method : 'PATCH',
        headers:{
          'Content-Type': 'application/json',
          Authorization : `Bearer ${tokens}`
        },
        body: JSON.stringify({
          state : completed ? "done" : "pending"
        })
      })

      if(!response.ok){
        throw new Error('Failed to fetch data');
      }

      const data = await response.json();
      const savedTask = data.task;

      const savedTaskWithId = {...savedTask, id: savedTask._id};

      setTasks(currentTask=>currentTask.map(t => (
        t.id === savedTaskWithId.id ? savedTaskWithId : t
      )))
    }catch(err){
      setTaskError('Could not update the task. Try again.');
    }
  }
  
  async function handlerCreateTask(task){

      const response = await fetch('http://localhost:5000/api/tasks',{
        method : 'POST',
        headers : {
          Authorization : `Bearer ${tokens}`,
          'Content-Type': 'application/json'
        },
        body : JSON.stringify({
          title : task.title,
          description : task.description
        })
      });
      
      if(!response.ok){
        throw new Error('Failed to fetch tasks');
      }

      const data = await response.json();
      const savedTask = data.task;

      const savedTaskWithId ={
        ...savedTask,
        id: savedTask._id
      }

      setTasks((currentTasks)=>[...currentTasks,savedTaskWithId]);
  };

  async function onUpdateTask(updatedTask){
    //update task
   const response = await fetch(`http://localhost:5000/api/tasks/${updatedTask.id}`,{
    method : 'PATCH',
    headers : {
      Authorization : `Bearer ${tokens}`,
      'Content-Type': 'application/json'
    },
    body : JSON.stringify({
      title : updatedTask.title,
      description : updatedTask.description
    })
   })

   if(!response.ok){
    throw new Error('Failed to fetch data');
   }

   const data = await response.json();
   const savedTask = data.task;

   const savedTaskWithId = {
    ...savedTask,
    id : savedTask._id
   };

   setTasks((currentTasks)=>currentTasks.map((t)=>
    t.id === savedTaskWithId.id ? savedTaskWithId : t
   ));
    
  }

  async function handlerDeleteTask(taskId){
    setTaskError('');
    try{
      const response = await fetch(`http://localhost:5000/api/tasks/${taskId}`,{
        method : 'DELETE',
        headers : {
          Authorization : `Bearer ${tokens}`
        }
      })
  
      if(!response.ok){
        throw new Error ('Failed to fetch data');
      }
  
      setTasks(currentTask=>currentTask.filter(t => 
        t.id !== taskId
      ));
    }catch(err){
      setTaskError('Could not deleted the task. Try again.');
    }

  }

  function handlerLogout(){
    setTaskError('');
    setTasks([]);
    setTokens('');
  }

  return (
          <Routes>
              <Route path='/' element={<Login onLogin={setTokens}/>}/>
              <Route path="/login" element={<Login onLogin={setTokens}/>} />
              <Route path='/signup' element={<Signup/>}/>
              <Route element={<RequiredAuth token={tokens}/>}>
                  <Route 
                        path='/tasks' 
                        element={<Tasks tasks={tasks} 
                                        handleCompletion={handleCompletion}
                                        onLogout={handlerLogout}
                                        onDeleteTask={handlerDeleteTask}
                                        taskError={taskError}/>}
                  />
                  <Route
                        path='/tasks/new' 
                        element={<CreateTask onCreateTask={handlerCreateTask}
                                            onLogout={handlerLogout}/>}
                  />
                  <Route path='/tasks/:taskId/edit' 
                         element={<EditTask tasks={tasks} 
                                            onUpdateTask={onUpdateTask}
                                            onLogout={handlerLogout}/>}
                  />
              </Route>
            </Routes>
      );
      
}
export default App
