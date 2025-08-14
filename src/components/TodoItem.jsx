const TodoItem = ({ text, completed, onToggleCompleted, onDelete }) => {
    return (
      <li style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px',
        marginBottom: '5px',
        backgroundColor: '#f5f5f5',
        borderRadius: '4px'
      }}>
        <input
          type="checkbox"
          checked={completed}
          onChange={onToggleCompleted}
          style={{ marginRight: '10px' }}
        />
        <p style={{
          flexGrow: 1,
          margin: 0,
          textDecoration: completed ? 'line-through' : 'none',
          color: completed ? '#888' : '#333'
        }}>
          {text}
        </p>
        <button
          onClick={onDelete}
          style={{
            backgroundColor: '#ff4444',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Delete
        </button>
      </li>
    );
  };
  
  export default TodoItem;