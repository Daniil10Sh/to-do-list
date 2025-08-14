const Info = ({ total, completed }) => {
    return (
      <div className="info-container">
        <p className="info-text">Total tasks: {total}</p>
        <p className="info-text">Completed tasks: {completed}</p>
      </div>
    );
  };
  
  export default Info;