import React, {useEffect, useRef} from 'react';
import style from './styles/Style.module.css';

export default function UseRef() {
    // Can be use instead of useState because this avoids re-rendering again when there is changes.
    // Also you can use it to reference to html tags and make some changes like animation and stuff

    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);

    useEffect(() => {
        console.log("COMPONENT RENDERED");
    })

    const handleClick1 = () => {
        inputRef1.current.focus();
        inputRef1.current.style.backgroundColor = "yellow";
        inputRef2.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "";
        inputRef1.current.style.padding = '1rem 2rem';
        inputRef2.current.style.padding = '';
        inputRef3.current.style.padding = '';

    }

    const handleClick2 = () => {
        inputRef2.current.focus();
        inputRef1.current.style.backgroundColor = "";
        inputRef2.current.style.backgroundColor = "yellow";
        inputRef3.current.style.backgroundColor = "";
        inputRef1.current.style.padding = '';
        inputRef2.current.style.padding = '1rem 2rem';
        inputRef3.current.style.padding = '';

        container.current.style.backgroundColor = '';

    }

    const handleClick3 = () => {
        inputRef3.current.focus();
        inputRef1.current.style.backgroundColor = "";
        inputRef2.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "yellow";
        inputRef1.current.style.padding = '';
        inputRef2.current.style.padding = '';
        inputRef3.current.style.padding = '1rem 2rem';
        container.current.style.backgroundColor = '';

    }

    return(
        <div className={style.container}>
            <button onClick={handleClick1}>Click Me</button>
            <input type="text" ref={inputRef1}/>

            <button onClick={handleClick2}>Click Me</button>
            <input type="text" ref={inputRef2}/>

            <button onClick={handleClick3}>Click Me</button>
            <input type="text" ref={inputRef3}/>
        </div>
    )
}