import './App.css';
import { useState } from 'react';

function App() {
  return (
    <div className="App">
      <h1>Todo App</h1><br/>
      <TodoApp/>
    </div>
  );
}

function TodoApp(){
  let [todos, setTodos] = useState([]);
  let [input, setInput] = useState('');

  let handleAddTodo = (e) =>{
    e.preventDefault();
    if(input.trim() === '') return;
    setTodos([...todos, {text: input, completed : false}]);
    setInput('');
  }

  let handleToggle = (index) =>{
    let newTodos = todos.map((todo, i) =>
      i === index ? {...todo, completed : !todo.completed} : todo
    );
    setTodos(newTodos);
  }

  let handleDelete = ((index) => {
    let newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  })

  return (
    <div>
         <form onSubmit={handleAddTodo}>
           <input
             type="text"
             placeholder="Enter a todo..."
             value={input}
             onChange={(e) => setInput(e.target.value)}
           />
           <button type="submit">Add</button>
         </form>
  
         <ul>
           {todos.length === 0 && <p>No todos yet!</p>}
           {todos.map((todo, index) => (
             <li key={index} className={todo.completed ? "completed" : "pending"}>
               <div className='task'>
                <span onClick={() => handleToggle(index)}>{todo.text}</span>
                <small className= {todo.completed ? 'completed' : 'pending'} onClick={() => handleToggle(index)}>{todo.completed ? 'completed' : 'pending'}</small>
               </div>
               <button onClick={() => handleDelete(index)}>Delete</button>
             </li>
           ))}
         </ul>
    </div>
  )
}

export default App;
