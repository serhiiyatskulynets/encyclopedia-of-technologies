import { NavLink, Link } from "react-router-dom";
import styles from "./Header.module.css";
import logo from "../../assets/icons/Logo.png";
import avatar from "../../assets/icons/avatar.png";
import notes from "../../assets/icons/notes.png";
import { useAuthContext } from "../../hooks/useAuthContext";

function Header() {
    const { user, logout } = useAuthContext();

    return (
        <header>
            <nav className={styles.logo}>
                <img src={logo} alt="Логотип" />
                <p> <span>Tech</span> Encyclopedia </p>
            </nav>

            <nav className={styles.pages}>
                <NavLink to="/" className={styles.navlink}> Головна </NavLink>

                <NavLink to="/technologies" className={styles.navlink}> Технології </NavLink>
            </nav>

            {user ? (
                <div className={styles.useractions}>
                    <Link to="/notes" className={styles.noteslink}> <img src={notes} alt="Нотатки" /> </Link>

                    <img src={avatar} alt="Аватар користувача" className={styles.avatar} />

                    <button type="button" className={styles.logoutbtn} onClick={logout}> Вийти </button>
                </div>
            ) : (
                <Link to="/login" className={styles.loginbtn}> Увійти | Зареєструватися </Link>
            )}
        </header>
    );
}

export default Header;
