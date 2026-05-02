import style from '../styles/Style.module.css';
import CompD from './CompD.jsx';


export default function CompA() {
    return(
        <div className={style.container}>
            <h2>This is Component C</h2>
            <CompD/>
        </div>
    )
}