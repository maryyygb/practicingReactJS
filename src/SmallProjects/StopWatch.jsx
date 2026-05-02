import style from '../styles/Style.module.css';
import React, {useState, useEffect, useRef} from 'react';

export default function StopWatch() {

    const [isRunning, setIsRunning] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const intervalIdRef = useRef(null);
    

    return(
        <div className={style.container}>
        </div>
    )
}