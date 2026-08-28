import { useState } from 'react';

function TextInput() {
  const [text, setText] = useState('');

  return (
    <div className="task-section">
      <h2>Task 2: Form Input</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
      <p>You typed: {text.trim() === '' ? '(nothing yet)' : text}</p>
    </div>
  );
}

export default TextInput;