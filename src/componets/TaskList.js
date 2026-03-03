import TaskItem from './TaskItem';

function TaskList({ tasks, onDeleteTask, onToggleTask }) {
  // Si no hay tareas, mostramos un mensaje
  if (tasks.length === 0) {
    return <p className="empty-message">¡Agrega tu primera tarea!</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem 
          key={task.id}  // Importante: React necesita una key única
          task={task} 
          onDeleteTask={onDeleteTask}
          onToggleTask={onToggleTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;