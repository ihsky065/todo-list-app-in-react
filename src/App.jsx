import { useState } from 'react'
import { Button } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'

function ListUpTodo({todos, deleteTodo}) {
  return(
    <ul>
      {todos.map((todo, index) => {
        return <li key={index}>{todo}  <Button variant='danger' onClick={() => deleteTodo(index)}>Delete</Button>  </li>
      })}
    </ul>
  )
}

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodos, setNewTodos] = useState("");

  function addTodos() {
    setTodos([...todos, newTodos]);
    setNewTodos("")
  }

  function deleteTodo (index) {
    const filterArray = todos.filter((_, i) => i !== index);
    setTodos(filterArray);
  }

  return(
    <>
    <div className='m-3'>
      <input
      type="text"
      onChange={(event) => setNewTodos(event.target.value)}
      value={newTodos} />
      <Button variant='primary' className='m-3' onClick={addTodos}>Add</Button>
      <ListUpTodo todos={todos} deleteTodo={deleteTodo}/>
    </div>
    </>
  )
}

export default App
