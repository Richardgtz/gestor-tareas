import { useState, useEffect } from 'react';  // Importamos Hooks de React
import './App.css';  // Importamos estilos
import TaskForm from './componets/TaskForm';
import TaskList from './componets/TaskList';
function App() {
  // ---------- EXPLICACIÓN DE useState ----------
  // useState es un Hook que nos permite guardar información que puede cambiar.
  // Devuelve un array con dos elementos:
  // - El valor actual (tasks)
  // - Una función para actualizarlo (setTasks)
  const [tasks, setTasks] = useState([]);
  // Aquí tasks empieza como un array vacío []

  // ---------- EXPLICACIÓN DE useEffect ----------
  // useEffect ejecuta código cuando el componente se monta (primera vez)
  // o cuando cambian ciertos valores.
  useEffect(() => {
    // localStorage.getItem('tasks') busca en el navegador si hay tareas guardadas
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      // Si hay, las convertimos de texto a array con JSON.parse
      // y las guardamos en el estado con setTasks
      setTasks(JSON.parse(storedTasks));
    }
  }, []); // El array vacío [] significa "solo la primera vez"

  // ---------- EXPLICACIÓN DE useEffect para GUARDAR ----------
  // Cada vez que 'tasks' cambie, guardamos en localStorage
  useEffect(() => {
    // JSON.stringify convierte el array de tareas a texto para guardarlo
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]); // Este efecto se ejecuta cuando 'tasks' cambia

  // ---------- FUNCIÓN PARA AGREGAR TAREAS ----------
  const addTask = (taskText) => {
    // Creamos una nueva tarea como objeto
    const newTask = {
      id: Date.now(),  // Identificador único basado en la fecha actual
      text: taskText,  // El texto de la tarea
      completed: false // Por defecto, no está completada
    };
    
    // setTasks recibe el array anterior (...tasks) y le agrega la nueva tarea
    setTasks([...tasks, newTask]);
    // ...tasks significa "todas las tareas que ya estaban"
  };

  // ---------- FUNCIÓN PARA ELIMINAR TAREAS ----------
  const deleteTask = (taskId) => {
    // Filtramos las tareas: nos quedamos con todas las que NO tengan ese id
    setTasks(tasks.filter(task => task.id !== taskId));
    // filter crea un nuevo array con las tareas que cumplen la condición
  };

  // ---------- FUNCIÓN PARA MARCAR/ DESMARCAR TAREAS ----------
  const toggleTask = (taskId) => {
    // map recorre el array y devuelve uno nuevo modificado
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed } // Si es la tarea, cambiamos completed
        : task // Si no, la dejamos igual
    ));
  };

  // ---------- RENDERIZADO (lo que se ve en pantalla) ----------
  return (
    <div className="App">
      <h1>📋 Gestor de Tareas</h1>
      
      {/* Componente para agregar tareas */}
      <TaskForm onAddTask={addTask} />
      
      {/* Componente para mostrar la lista */}
      <TaskList 
        tasks={tasks} 
        onDeleteTask={deleteTask} 
        onToggleTask={toggleTask} 
      />
    </div>
  );
}

export default App;