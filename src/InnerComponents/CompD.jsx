import style from '../styles/Style.module.css';
import React, {useContext} from 'react';
import {UserContext} from './CompA';

export default function CompA() {

    const {user, position} = useContext(UserContext);

    return(
        <div className={style.container}>
            <h2>This is Component D</h2>
            <p>Name: {user}</p>
            <p>Position: {position}</p>
        </div>
    )
}