import { useEffect, useState } from 'react'
import axios from 'axios'

const API = "http://localhost:3000/api"

function App(){

const [count,setCount] = useState(0)
const [tasks,setTasks] = useState([])
const [title,setTitle] = useState("")

useEffect(()=>{
axios.get(API+"/tasks")
.then(res=>setTasks(res.data))
},[])

const addTask = async(e)=>{
e.preventDefault()

const res = await axios.post(API+"/tasks",{title})

setTasks([...tasks,res.data])
setTitle("")
}

const toggleTask = async(id)=>{
const res = await axios.patch(API+"/tasks/"+id+"/toggle")

setTasks(tasks.map(t=>t.id===id?res.data:t))
}

return(

<div style={{padding:"20px"}}>

<h1>React + Express Lab</h1>

<h2>Counter App</h2>

<p>Count : {count}</p>

<button onClick={()=>setCount(count+1)}>Increment</button>
<button onClick={()=>setCount(0)}>Reset</button>

<hr/>

<h2>Task App</h2>

<form onSubmit={addTask}>

<input
value={title}
onChange={(e)=>setTitle(e.target.value)}
placeholder="Enter task"
/>

<button>Add Task</button>

</form>

<ul>

{tasks.map(t=>(
<li key={t.id}>

<input
type="checkbox"
checked={t.done}
onChange={()=>toggleTask(t.id)}
/>

{t.title}

</li>
))}

</ul>

</div>

)
}

export default App