import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const API_URL = 'http://13.221.194.85:5000/tasks';

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks", error);
    }
  };

  const addTask = async () => {
    if (!title) return;
    try {
      await axios.post(API_URL, { title });
      setTitle('');
      fetchTasks();
    } catch (error) {
      console.error("Error adding task", error);
    }
  };

  const toggleComplete = async (task) => {
    try {
      await axios.put(`${API_URL}/${task.id}`, { 
        title: task.title,
        completed: !task.completed 
      });
      fetchTasks();
    } catch (error) {
      console.error("Error updating task", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task", error);
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Task Manager</h1>
      <div style={{ marginBottom: '20px' }}>
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="What needs to be done?" 
          style={{ padding: '8px', width: '250px', marginRight: '10px' }}
        />
        <button onClick={addTask} style={{ padding: '8px 16px' }}>Add Task</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li key={task.id} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
            <span 
              onClick={() => toggleComplete(task)}
              style={{ 
                textDecoration: task.completed ? 'line-through' : 'none', 
                cursor: 'pointer',
                flexGrow: 1,
                fontSize: '18px'
              }}
            >
              {task.title}
            </span>
            <button 
              onClick={() => deleteTask(task.id)} 
              style={{ marginLeft: '10px', color: 'red' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
