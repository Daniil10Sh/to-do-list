import TodoItem from './TodoItem';

const TodoList = ({ todos, onDeleteTodo, onToggleCompleted }) => {
  return (
    <ul className="todo-list">
      {todos.map(({ id, text, completed }) => (
        <TodoItem
          key={id}
          text={text}
          completed={completed}
          onToggleCompleted={() => onToggleCompleted(id)}
          onDelete={() => onDeleteTodo(id)}
        />
      ))}
    </ul>
  );
};

export default TodoList;