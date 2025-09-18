import React, {useState, useEffect} from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'


function App() {
  //state to store all task
  const [tasks, setTask] = useState([]);
  //track localstorage
const [isloaded, setIsLoaded] = useState(false);
  
  //load task from localstorage
  useEffect(()=>{
    try{
    const savedTasks =localStorage.getItem('tasks');
    if(savedTasks && savedTasks !== 'undefined'){
      setTask(JSON.parse(savedTasks));
    }
  }catch(error){
    localStorage.removeItem('tasks');
    
  }finally{
  setIsLoaded(true);
  }
  },[]);
  //save tasks to local storage
 useEffect(()=>{
   if (isloaded){
    try{
      localStorage.setItem('tasks',JSON.stringify(tasks));
    }catch(error){
      console.error('Error saving tasks:',error);
    }
  } 
     
  },[tasks]);
  const addTask = (taskText) => {
    const newTask={
      id:Date.now(), //id  generating using timestamp
      text:taskText,
      completed:false,
      createdAt: new Date(). toLocaleDateString()
    };
    //update state by creating new array with existing
    //tasks plus new task
    setTask(prvTask =>[...prvTask,newTask]);


  }
  const ToggleTask = (taskId) => {
    setTask(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task // keep other tasks unchanged
      )
    );
  }
  const editTask = (taskId, newTask) => {
    setTask(prevTasks =>
       prevTasks.map(task => 
        task.id === taskId ?
         {...task, text: newTask} 
         : task
        )
      );
  };
  const deleteTask = (taskId) => {
    setTask(prevTasks => prevTasks.filter(task => task.id !== taskId));
  }

  return (
     <div className='app'>
      <header className='app-header'>
          <h1>📋 Personal Task Manager</h1>
          <div className='stats'>
            <span className='stat'>Total: </span>
            <span className='stat completed'>Completed:</span>
            <span className='stat pending'>pending:</span>
            
          </div>
      </header>
      <main className='app-main'>

      <TaskForm onAddTask={addTask}/>
      <TaskList
      tasks={tasks}
      onEditTask={editTask}
      onToggleTask={ToggleTask}
      onDeleteTask={deleteTask}
      />

      </main>
     </div>
  )
}


  export default App