function TaskItem({ task, onDeleteTask, onToggleTask }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleTask(task.id)}
      />
      <span 
        className="task-text"
        style={{
          textDecoration: task.completed ? 'line-through' : 'none',
          opacity: task.completed ? 0.7 : 1
        }}
      >
        {task.text}
      </span>
      <button 
        onClick={() => onDeleteTask(task.id)}
        className="delete-btn"
      >
        ❌
      </button>
    </li>
  );
}

export default TaskItem;