import React, {useState, useEffect} from 'react'
import style from '../styles/Style.module.css'

function DigitalClock() {

    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => {
            clearInterval(intervalId);
        }
    }, []);

    function formatTime() {
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const meridiem = hours >= 12 ? "PM" : "AM";

        hours = hours % 12 || 12;
        // console.log(14 % 12);

        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`;
    }

    function padZero(number) {
        return (number < 10 ? "0" : "") + number;
    }

    return(
        <div className={style.dc_body}>
            <div className={style.dc_con}>
                <div className={style.dc_clock}>
                    <span>{formatTime()}</span>
                    <p>"You are always gonna be love by someone you just notice."</p>
                    <p>- Unknown</p>
                </div>
            </div>
        </div>
        
    )
}

export default DigitalClock;