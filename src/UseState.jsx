import style from './styles/Style.module.css';
import React, {useState} from 'react';

function UseState() {

    // VARIABLES USING USESTATE
    const [name, setName] = useState("Guest");
    const [age, setAge] = useState(0);
    const [isEmployee, setIsEmployee] = useState(false);
    const [isComment, setIsComment] = useState(false);
    const [comment, setComment] = useState("");
    const [inputValue, setInputValue] = useState("");


    /* HOW TO ADD COMMENT
    1. Ready the button where once clicked will return to show the input and button tag
    2. get the value inputted and save it to a useState variable.
    3. once the button was clicked, the function will be called and it will return a p tag with the comment from the input value
    */

    // ADDING P TAG TO TRY ADD AN ELEMENT WHEN A BUTTON IS CLICKED
    const checkIsComment = () => {
        setIsComment(!isComment)
    }

    const returnCommentSec = () => {
        return(
            <div>
                <input type="text" placeholder="Write your comment here" value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
                <button onClick={handleCommentSubmit}>Submit</button>
            </div>
        )
    }

    const handleCommentSubmit = () => {
        setComment(inputValue);
        setIsComment(false);
    }
    
    // This is for STRING
    const revealName = () => {
        setName("Mary Grace Basilio");
    }

    // This is for NUMBER
    // INCREASE
    const increase = () => {
        setAge(a => a+1);
    }
    //DECREASE
    const decrease = () => {
        setAge(a => a-1);
    }
    //RESET
    const reset = () => {
        setAge(a => 0);
    }

    // This is for BOOLEAN
    const yourStatus = () => {
        setIsEmployee(!isEmployee);
    }


    return(
        <div className={style.container}>
            <p className="p-tag">My name is {name}</p>
            <button onClick={revealName}>Reveal My Name</button>

            <p className="p-tag">My age is {age}</p>
            <button onClick={decrease}>-</button>
            <button onClick={reset}>reset</button>
            <button onClick={increase}>+</button>

            <p className="p-tag">I am {isEmployee ? "an Employee" : "a Student"}</p>
            <button onClick={yourStatus}>Set Status</button>

            <p className="p-tag">{isComment ? isComment : "You can add comment by clicking the Add Comment."}</p>
            {!isComment &&  <button onClick={checkIsComment}>Add Comment</button>}

            {isComment && returnCommentSec()}

            <p>{comment && comment}</p>
        </div>
    )
}

export default UseState;