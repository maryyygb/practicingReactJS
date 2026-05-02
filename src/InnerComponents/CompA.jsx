import style from '../styles/Style.module.css';
import React, {useState, createContext} from 'react';
import CompB from './CompB.jsx';

export const UserContext = createContext();

export default function CompA() {

    const [user, setUser] = useState("Mary");
    const [position, setPosition] = useState('Software Engineer');

    return(
        <div className={style.container}>
            <h2>This is Component A</h2>
            <p>Hello there, {user}!</p>
            <UserContext.Provider value={{ user, position }}>
            <CompB/>
            </UserContext.Provider>
        </div>
    )
}