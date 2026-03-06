import { useState } from "react"

function ToDoItem({todo, deleteToDo, toggleComplete, editToDo}) {
    const[isEditing, setIsEditing]=useState(false)
    const[newTask, setNewTask]= useState(todo.task)

    function handleEdit(){
       editToDo(todo.id, newTask)
       setIsEditing(false)
    }

  return (
    <div className="todo-item">
        {isEditing ? (
            <>
            <input type="text"
            value={newTask}
            onChange={e=>setNewTask(e.target.value)}
            />
            <button onClick={handleEdit}>Save</button>
            </>
        ):(
            <>
            <span
             style={{
                textDecoration: todo.isCompleted? "line-through" : "none",
                cursor: "pointer"
             }}
             onClick={()=>toggleComplete(todo.id)}
            >{todo.task}</span>
            <button onClick={()=>setIsEditing(true)}>Edit</button>
            <button onClick={()=>deleteToDo(todo.id)}>Delete</button>
            </>
        )

        }
    </div>
  )
}

export default ToDoItem