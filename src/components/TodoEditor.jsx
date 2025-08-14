import { useState } from 'react';

const TodoEditor = ({ onSubmit }) => {
  const [textValue, setTextValue] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (textValue.trim() === '') return;
    onSubmit(textValue);
    setTextValue('');
  };

  const handleChange = e => {
    setTextValue(e.currentTarget.value);
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        value={textValue}
        onChange={handleChange}
        placeholder="Enter task text..."
      />
      <button className="add-btn" type="submit">
        Add task
      </button>
    </form>
  );
};

export default TodoEditor;