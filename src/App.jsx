import { useState } from "react"
import Header from "./components/Header"
import ToDoList from "./components/ToDoList"
import "./index.css"

function App() {
  const[todos,setTodos]=useState([])
  const[input,setInput]=useState("")

  // Add todo item
  function addTodo(){
    if(input.trim()=== "")return

    const newToDo={
      id: Date.now(),
      task: input,
      isCompleted: false
    }

    setTodos([...todos, newToDo])
    setInput("")

  }
  // Delete toDoItem
  function deleteToDo(id){
     setTodos(todos.filter(todo=> todo.id !== id))
  }

  // toggle complete
  function toggleComplete(id){
    setTodos(todos.map(todo => 
      todo.id== id ? {...todo, isCompleted : !todo.isCompleted}
      :todo
    ))
  }

  // Edit todo
  function editToDo(id,newTask){
    setTodos(todos.map(todo=>
      todo.id === id ? {...todo, task : newTask}
      :todo
    ))
  }
  return (
      <div className="app">
        <Header/>
        <div className="input-section">
          <input type="text"
          value={input}
          onChange={(e)=>setInput(e.target.value)}
          placeholder="Enter task..."
          />
          <button onClick={addTodo}>Add</button>
        </div>
        <ToDoList
        todos = {todos}
        deleteToDo = {deleteToDo}
        toggleComplete = {toggleComplete}
        editToDo = {editToDo}
        />
      </div>

  )
}

export default App