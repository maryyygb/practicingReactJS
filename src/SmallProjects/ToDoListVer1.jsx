import React, { useState } from 'react'
import style from '../styles/Style.module.css'

function ToDoListVer1() {

    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState("");
    const [tag, setTag] = useState("");

    const handleAdd = () => {
      if(task.trim() != "" && tag.trim() != "") {
        const newTask = { task: task, tag: tag }

        setTasks(t => [...t, newTask]);
      }
        setTask("");
        setTag("")
    }

    const handleRemove = (i) => {
      setTasks( t => tasks.filter((_, index) => i != index));
    }


  return (
    <div className={style.container}>
      <h2>Practice: useState()</h2>

        <ol>
          {tasks.length > 0 
        ? 
          tasks.map((task, i) => 
                          <li onClick={() => handleRemove(i)} key={i}>
                                  Task: {task.task} - {task.tag} 
                          </li>) 
        :
          <p>No Record</p>}
        </ol>
        

        <input 
                type="text" 
                placeholder="Type here" 
                onChange={(e) => setTask(e.target.value)} 
                value={task}
        />

        <select 
                name="options" 
                onChange={(e) => setTag(e.target.value)} 
                value={tag}
        >

          <option value="">Select a tag</option>
          <option value="not important">- Not Important</option>
          <option value="important">- Important</option>
          <option value="for work">- Work</option>
          <option value="for school">- School</option>
        </select>
        <button onClick={() => handleAdd()}>Add</button>

    </div>
  )
}

export default ToDoListVer1