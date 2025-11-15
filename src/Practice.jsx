import { useState } from "react";

function Practice(){

    const [item, setItem] = useState()
    const [todo, setTodo] = useState([])

    const addTask = () =>{
        setTodo([...todo , item])
    }

    const deleteTask = (index) =>{
        const newTodo = todo.filter((item, i) => i !== index);
        setTodo(newTodo)
        }

    return(
        <div>
            <input type="text" placeholder="add task" onChange={(event) => setItem(event.target.value)}/>
            <button onClick={addTask}>Add</button>
            <ul>
                {
                    todo.map((item , index) => {
                        return(
                            <li key={index}><span>{item}</span>
                            <button onClick={() => deleteTask(index)}>Delete</button></li>
                        )
                    })
                }
            </ul>
        </div>
    )
}
export default Practice;