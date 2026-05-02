import style from '../styles/Style.module.css';
import CompC from './CompC.jsx';


export default function CompA() {
    return(
        <div className={style.container}>
            <h2>This is Component B</h2>
            <CompC/>
        </div>
    )
}