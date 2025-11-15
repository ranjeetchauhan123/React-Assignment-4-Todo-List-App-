import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [task , setTask] = useState()
  const [todo , setTodo] = useState([])

  const addTask =() =>{
      setTodo([...todo , task])
      setTask('')    
  }

  const deleteTask = (index) =>{
    const newTodo = ([...todo]);
    newTodo.splice(index , 1);
    setTodo(newTodo)
  }

  return (
    <>
      <div className='main'>
        <h2>Simple Toto - App</h2>
        <input type="text" placeholder='Please Enter Your Task'value={task}
         onChange={(event) => setTask(event.target.value)} />
        <button onClick={addTask} class="add">Add</button>
        <hr />
        <ul>
          {
            todo.map((item ,index) =>{
              return(
                <li key={index} style={{border:'1px solid black',paddingLeft:'10px',margin:'5px',
                   display:'flex',justifyContent:'space-around',alignItems:'center'}}>                    
                  <span style={{color:'white'}}>{item}</span>
                  <button onClick={deleteTask}
                  style={{margin:'5px',backgroundColor:'pink',
                    border:'none',borderRadius:'2px',padding:'3px',width:'70px'
                  }}>Delete</button>
                </li> 
                
              )
            })
          }
        </ul>
      </div>
    </>
  )
}

export default App
