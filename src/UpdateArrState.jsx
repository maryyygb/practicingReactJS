import React, {useState} from 'react';
import style from './styles/Style.module.css';

function UpdateArrState() {

    const [fruits, setFruits] = useState(["Apple", "Mango", "Longgan", "Grapes", "Lychee"]);
    const [newFruit, setNewFruit] = useState("");

    const getUserInput = (e) => {
        setNewFruit(n => e.target.value);
    }

    function handleAddFruit(e) {

        setFruits(f => [...f, newFruit]);

        setNewFruit(n => e.target.value = "");
    }

    function handleRemoveFruit(index) {
        setFruits(fruits.filter((_, i) => i !== index));
        
    }

    return(
        <div className={style.container}>
            <ul>
            {fruits.map((fruit, index ) => <li onClick={() => handleRemoveFruit(index)} key={index}>{fruit}</li>)}
            </ul>

            <input type="text" placeholder="Add New Type of Fruit" value={newFruit} onChange={(e) => getUserInput(e)}/>
            <button onClick={handleAddFruit}>Add Fruit</button>
        </div>
    )
}

export default UpdateArrState;