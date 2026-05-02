import React, {useState, useEffect} from 'react';
import style from './styles/Style.module.css';

export default function UseEffect() { 
    //This is the other way of Declaring component function with direct to 'export default' and an arrow function for short command

    const [cardsE, setCardE] = useState([
        {   name: "Mary Grace Basilio",
            bio: "I am a Software Engineer" },
        {
            name: "Jackson Parlionth",
            bio: "I am a DevOps Engineer"
        }])

    const [message, setMessage] = useState("");

    useEffect(() => {
        if (cardsE.length < 2 && cardsE.length >= 0) {
      setMessage("You successfully deleted a card.");
      
      // Optional: Hide the message after 3 seconds
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer); 
    }
    }, [cardsE])

    function handleHide(index) {
        setCardE(cardsE.filter((_, i) => i !== index));
    } 

    return(
        <div className={style.container}>
            <h2>useEffect()</h2>

            {/* 3. Display the message state here */}
      {message && <p className={style.cardEStat}>{message}</p>}

            <ul className={style.cardEUl}>
                {cardsE.map((cardE, index) => 
                <li key={index} className={style.cardE}>
                    <h3 className={style.cardName}>{cardE.name}</h3>
                    <p className={style.cardBio}>{cardE.bio}</p>
                    <button className={style.cardEBtn} onClick={() => handleHide(index)}>Hide</button>
                </li>
                )}
            </ul>
            
            
        </div>
    )
}