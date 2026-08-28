import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));
  const reset = () => setCount(0);

  return (
    <div className="task-section">
      <h2>Task 1: Counter</h2>
      <p className="count-display">Count: {count}</p>
      <div className="button-row">
        <button onClick={decrement} disabled={count === 0}>
          Decrement
        </button>
        <button onClick={increment}>Increment</button>
        <button onClick={reset} disabled={count === 0}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;