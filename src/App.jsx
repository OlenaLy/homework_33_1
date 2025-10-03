import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loadTodos, addTodo, removeTodo, toggleTodo, editTodo, clearTodos
} from "./todoSlice";
import './App.css'

function App() {
  const { items, isLoading } = useSelector((state) => state.todo);
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    dispatch(loadTodos());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!text.trim()) return;
    if (editId) {
      dispatch(editTodo({ id: editId, text }));
      setEditId(null);
    } else {
      dispatch(addTodo(text));
    }
    setText("")
  };

  return (
    <div>
      <h1>TODO Redux-Saga</h1>
      <form onSubmit={handleSubmit}>
        <input 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder='Enter task...'/>
        <button type='submit'>{editId ? "Update" : "Add"}</button>
      </form>

      {isLoading && <p>Loading...</p>}

      <ul>
        {items.map((todo) => (
          <li key={todo.id}>
            <input 
              type="checkbox" 
              checked={todo.isDone} 
              onChange={() => dispatch(toggleTodo(todo.id))}
            />
            <span>
              {todo.text}
            </span>
            <button onClick={() => { setEditId(todo.id); setText(todo.text); }}>Edit</button>
            <button onClick={() => dispatch(removeTodo(todo.id))}>Delete</button>
          </li>
        ))}
      </ul>

      <button onClick={() => dispatch(clearTodos())}>Clear All</button>
    </div>
  )
}

export default App;