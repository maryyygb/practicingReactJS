import style from './styles/Style.module.css'
import prop from 'prop-types'

function UserGreeting(props) {

    const {
        _isLoggedIn = false, // the underscore "_" is the universal thing use to tell that I KNOW THIS VARIABLE ISNT USED YET so the error will go away or the red line
        username = "Unknown",
    } = props;

    const welcomeMessage = <p className={style.welcomeMessage}>
                            Welcome back, @{username}!
                            </p>;

    const loginPrompt = <p className={style.loginPrompt}>
                        Please log in to your account to view the post.
                        </p>;

    return (
        props.isLoggedIn ? welcomeMessage : loginPrompt
    )
}

UserGreeting.propTypes = {
    isLoggedIn: prop.bool,
    username: prop.string,
}

export default UserGreeting;