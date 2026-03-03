import { useState } from 'react';

function TaskForm({ onAddTask }) {
  // Estado local para el input del formulario
  const [inputValue, setInputValue] = useState('');

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    if (inputValue.trim()) { // Si no está vacío (trim quita espacios)
      onAddTask(inputValue); // Llamamos a la función que viene de App.js
      setInputValue(''); // Limpiamos el input
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Escribe una tarea..."
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default TaskForm;