const Filter = ({ value, onChange }) => {
    return (
      <label className="filter-label">
        Filter tasks:
        <input
          type="text"
          className="filter-input"
          value={value}
          onChange={onChange}
        />
      </label>
    );
  };
  
  export default Filter;