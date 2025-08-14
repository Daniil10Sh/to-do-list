import { useState } from 'react';
import initialTodos from './data/data.json';
import TodoList from './components/TodoList';
import TodoEditor from './components/TodoEditor';
import Filter from './components/Filter';
import Info from './components/Info';
import './styles.css';

function App() {
  const [todos, setTodos] = useState(initialTodos);
  const [filter, setFilter] = useState('');

  const addTodo = text => {
    const newTodo = {
      id: `id-${Date.now()}`,
      text,
      completed: false,
    };
    setTodos(prevTodos => [...prevTodos, newTodo]);
  };

  const deleteTodo = todoId => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== todoId));
  };

  const toggleCompleted = todoId => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const changeFilter = e => {
    setFilter(e.currentTarget.value);
  };

  const getVisibleTodos = () => {
    const normalizedFilter = filter.toLowerCase();
    return todos.filter(todo =>
      todo.text.toLowerCase().includes(normalizedFilter)
    );
  };

  const visibleTodos = getVisibleTodos();
  const totalTodos = todos.length;
  const completedTodos = todos.reduce(
    (total, todo) => (todo.completed ? total + 1 : total),
    0
  );

  return (
    <div className="app-container">
      <h1 className="app-title">Todo App</h1>
      <TodoEditor onSubmit={addTodo} />
      <Filter value={filter} onChange={changeFilter} />
      <Info total={totalTodos} completed={completedTodos} />
      <TodoList
        todos={visibleTodos}
        onDeleteTodo={deleteTodo}
        onToggleCompleted={toggleCompleted}
      />
    </div>
  );
}

export default App;