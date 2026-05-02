import style from './styles/Style.module.css'
import PropTypes from 'prop-types'

function Props(prop) {

    const {
        name = "Unknown",
        age = 0,
        isStudent = true,
    } = prop;

    return(
        <div className={style.list}>
            <p className={style.name}>Name: {name}</p>
            <p className={style.age}>Age: {age}</p>
            <p className={style.status}>Status: {isStudent ? "Student" : "Working"}</p>
        </div>
    )
}

Props.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}

export default Props;