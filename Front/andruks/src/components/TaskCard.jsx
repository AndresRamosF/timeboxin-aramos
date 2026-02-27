// TaskCard.jsx
// This component renders a single task with a delete button.
// The previous version accidentally duplicated the Navbar component
// which caused rendering issues.  Fixed to show task details.

const TaskCard = ({ task, onDelete }) => {
  return (
    <div className="task-card">
      <div className="task-info">
        <span className="task-time">{task.time}</span> -
        <span className="task-title">{task.title}</span>
      </div>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        Eliminar
      </button>
    </div>
  );
};

export default TaskCard;
