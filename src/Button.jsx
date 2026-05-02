import style from './styles/Style.module.css';
import PropTypes from 'prop-types';
import React, {useState} from 'react';

function Button({name = "Unknown"}) {

    let count = 0;

    const [isDisplay, setIsDisplay] = useState(false);

    const display = <p>Check the console!</p>

    const revealSecret = () => {

        setIsDisplay(true);

        console.log("------------------------------ YOUR SECRET IS -----------------------------")

        console.log("---------------------------------------------------------------------------");
        console.log("You have a very complicated feelings because you like a lot of guys. But I thought you only like Kuya Jeffrey? What happened to that?")
        console.log("---------------------------------------------------------------------------");
        
    }

    const warning = "Click 3 times only"

    const event1 = (e) => {
        if(count < 3) {
            count++
            console.log(`You clicked me ${count} times.`)

            count === 3 ? e.target.textContent = "DO NOT CLICK!" : e.target.textContent = warning
        } else {
            console.log(`Can you please stop clicking me, ${name}!`)
            e.target.textContent = "You've reached limit. Please stop clicking!"
        }
    }

    // TO CHECK THE LIST OF POSSIBLE TARGET VALUE OR ATTRIBUTES THAT CAN BE TARGETTED
    //  Look for the dropdown button of the 'target'
    const eParan = (e) => console.log(e);

    return(
        <div className={style.container}>
            <button className={style.reveal} onClick={revealSecret}>Reveal your secret😁</button>
            <div>{isDisplay ? display : null}</div>
            <button className={style.reveal} onClick={(e) => event1(e)}>{warning}</button>

            <button className={style.reveal} onClick={(e) => eParan(e)}>List of all events</button>
        </div>
    )
}

Button.propTypes = {
    name: PropTypes.string
}

export default Button;