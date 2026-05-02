import React, {useState} from 'react';
import style from '../styles/Style.module.css';

function ToDoList() {

    const [tasksList, setTasksList] = useState(["Review in ComProg2", "Do the PT in Entrep"]);
    const [task, setTask] = useState("");

    function handleAddTask() {
        if(task !== "") {
            setTasksList(t => [...t, task]);

            setTask("");
        }
        
    }

    const setNewTask = (e) => {
        setTask(t => e.target.value);
    }

    const handleRemoveTask = (index) => {
        setTasksList(t => tasksList.filter((_, i) => i !== index));
    }    

    // const handleUpTask = () => {
    //     setTasksList();
    // }
    // const handleDownTask = () => {
    //     setTasksList();
    // }

    return(
        <div className={style.container}>
            <div className={style.tdlBox}>
                <h2 className={style.tdlHeader}>To Do List</h2>
                <ul className={style.tdlUl}>
                    {tasksList.map((tasksList, index) => 
                    <li className={style.tdlList} key={index}>
                            <span>{tasksList}</span>
                            {/* <button onClick={handleUpTask}>👆</button> */}
                            <button onClick={() => handleRemoveTask(index)}>❌</button>
                            {/* <button onClick={handleDownTask}>👇</button> */}
                    </li>)}
                </ul>
                <div className="in-btn"> 
                <input type="text" placeholder="Type to add new task." value={task} id="newTask" className={style.tdlInput} onChange={(e) => setNewTask(e)}/>
                <button onClick={() => handleAddTask()} className={style.tdlBtnSub}>Add</button>
                </div>
            </div>
        </div>
    )
}

export default ToDoList;