import Counter from './components/Counter';
import TextInput from './components/TextInput';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>PA 3.4: State and Hooks</h1>
      <Counter />
      <TextInput />
      <TodoList />
    </div>
  );
}

export default App;