import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const handleAdd = () => {
    const trimmed = input.trim();
    if (trimmed === '') return;
    setTodos((prev) => [...prev, { id: Date.now(), text: trimmed }]);
    setInput('');
  };

  const handleRemove = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleClearAll = () => {
    setTodos([]);
  };

  return (
    <div className="task-section">
      <h2>Task 3: Todo List</h2>
      <div className="todo-input-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a todo..."
        />
        <button onClick={handleAdd}>Add</button>
        <button onClick={handleClearAll} disabled={todos.length === 0}>
          Clear All
        </button>
      </div>
      {todos.length === 0 ? (
        <p className="empty-state">No todos yet — add one above.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.text}
              <button onClick={() => handleRemove(todo.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;