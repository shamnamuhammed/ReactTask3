import React ,{useState}from 'react'

function ToDoApp() {
    const [task,setTask]=useState("")
    const [tasks,setTasks]=useState([])
    const handleToDo=()=>{
        if(task.trim()==="")
            return;
        setTasks([...tasks,task])
    }
    const handleDelete=(index)=>{
        const newTask=tasks.filter((t,i)=>i!==index)
        setTasks(newTask)
    }
    
  return (
    <div>
        {/* Navigation Bar */}
    <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container-fluid">
            <span className="navbar-brand mb-0 h1">My Todo App</span>
        </div>
    </nav>
    {/* Main container */}
    <div className="input-group mb-3">
        <input type="text"
        className="form-control"
        placeholder="Enter a task"
        value={task}
        onChange={(e)=>setTask(e.target.value)}/>
        <button className="btn btn-primary" onClick={handleToDo}>
            Add Task</button>
    </div>
    {/* Task List */}
    <ul className="list-group">
        {tasks.map((t,index)=>(
            <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                {t}
                <button
                className="btn btn-danger btn-sm"
                onClick={()=>handleDelete(index)}>Delete</button>
            </li>
        ))}
    </ul> 
    </div>
  )
}

export default ToDoApp