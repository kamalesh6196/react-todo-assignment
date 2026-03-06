import ToDoItem from "./ToDoItem"

function ToDoList({todos, deleteToDo, toggleComplete, editToDo}) {
  return (
    <div>
      {
        todos.map(todo =>{
          return(
            <ToDoItem
                key={todo.id}
                todo={todo}
                deleteToDo={deleteToDo}
                editToDo={editToDo}
                toggleComplete={toggleComplete}
            />
          )
        })
      }
    </div>
  )
}

export default ToDoList