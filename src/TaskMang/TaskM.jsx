import React, { useState } from 'react'
import { TextField } from '@mui/material'
import useLocalStorage from './useLocalStorage';


const TaskM = () => {
  const [newTask, setNewTask] = useState(""); // Initializing newTask with an empty string
  const [task, setTask] = useLocalStorage('newTask', []); // Using the useLocalStorage hook for tasks
  const [edit, setEdit] = useState(null);

  const addTask = () => {
    if (!newTask.trim()) return;

    if (edit) {
      // If editing, update the task
      const updatedTask = task.map((t) => 
        t.id === edit.id ? { ...t, name: newTask } : t
      );
      setTask(updatedTask);
      setEdit(null); // Reset the edit mode
    } else {
      // If adding a new task, create a new task
      const newTaskObj = { id: Date.now(), name: newTask };
      setTask((prevTask) => [...prevTask, newTaskObj]);
    }

    setNewTask(""); // Clear the input field
  };

  const deleteTask = (id) => {
    const updatedTasks = task.filter((t) => t.id !== id);
    setTask(updatedTasks);
  };

  const editTask = (id) => {
    const editedTask = task.find((t) => t.id === id);
    setNewTask(editedTask.name);
    setEdit(editedTask); // Set the task to edit
  };

  return (
    <>
      <h1 className='text-center'>Your Task Manager</h1>
      <div className='m-4 p-4 flex justify-center border-2 bg-amber-50 border-amber-200'>
        <div>
          <h3 className='text-center text-yellow-500/50 font-bold py-2 m-4'>Add Your Task Here:</h3>
          <input 
            type="text" 
            value={newTask} 
            onChange={(e) => setNewTask(e.target.value)} 
            className='border-2 p-2' 
            placeholder="Enter task name"
          />
          <button className='bg-amber-300 hover:bg-amber-600 rounded-sm border-2' onClick={addTask}>
            Add Task
          </button>
        </div>
      </div>

      <div className='text-center grid grid-cols-1 m-4'>
        {Array.isArray(task) && task.length > 0 ? (
          task.map((t) => (
            <ul key={t.id} className='mx-20 flex justify-evenly'>
              <li className='border-2 m-2 border-amber-100 bg-amber-50 shadow-xl'>
                {t.name}
                <button
                  className='bg-red-300 hover:bg-red-600 px-2 justify-end rounded-sm border-2 m-2'
                  onClick={() => deleteTask(t.id)}
                >
                  Delete Task
                </button>

                <button
                  className='bg-lime-300 hover:bg-lime-600 px-2 rounded-sm border-2 m-2'
                  onClick={() => editTask(t.id)}
                >
                  Edit Task
                </button>
              </li>
            </ul>
          ))
        ) : (
          <p>No tasks available</p>
        )}
      </div>
    </>
  );
};

export default TaskM
