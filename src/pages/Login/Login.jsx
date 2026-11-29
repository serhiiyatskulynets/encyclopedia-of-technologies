import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuthContext } from "../../hooks/useAuthContext";
import styles from "./Login.module.css";
import logo from "../../assets/icons/Logo.png";
import laptop from "../../assets/images/web-development.webp";
import user from "../../assets/icons/user.png";

function Login() {
    const { login, loading, error } = useAuthContext();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            await login(email, password);
            navigate("/");
        } catch {
            // Помилка зберігається у стані error
        }
    }

    return (
        <div className={styles.registr}>
            <div className={styles.welcome}>
                <div className={styles.logo}>
                    <img src={logo} alt="Логотип" />
                    <p><span>Tech</span> Encyclopedia</p>
                </div>

                <div className={styles.title}>
                    <p className={styles.target}> Досліджуй → Навчайся → Будуй </p>
                    <p className={styles.titletext}> Welcome to <br /> <span>Tech</span> Encyclopedia </p>
                </div>

                <img src={laptop} alt="" className={styles.laptopimg} />

                <div className={styles.for}>
                    <img src={user} alt="Користувач" />
                    <p>For Developers</p>
                </div>
            </div>

            <div className={styles.login}>
                <p className={styles.in}> Не зареєстровані? <NavLink to="/register" className={styles.inlink}> Зареєструватися </NavLink> </p>

                <form className={styles.loginblock} onSubmit={handleSubmit}>
                    <div className={styles.logintitle}>
                        <h3>Login</h3>
                        <p className={styles.subtitle}> Увійдіть у свій акаунт, щоб продовжити </p>
                    </div>

                    <div className={styles.loginform}>
                        <p>Електронна пошта</p>
                        <input type="email" placeholder="Введіть вашу пошту..." value={email} onChange={(event) => setEmail(event.target.value)} required />

                        <p>Пароль</p>
                        <input type="password" placeholder="Введіть пароль..." value={password} onChange={(event) => setPassword(event.target.value)} required />
                    </div>

                    <div className={styles.paroloptions}>
                        <div className={styles.remember}>
                            <input type="checkbox" />
                            <p>Запам’ятати пароль</p>
                        </div>

                        <p className={styles.forgot}>Забули пароль?</p>
                    </div>

                    {error && <p className={styles.error}>{error}</p>}

                    <div className={styles.loginbtn}>
                        <button type="submit" disabled={loading}> {loading ? "Вхід..." : "Увійти"} </button>
                    </div>

                    <div className={styles.blockline}>
                        <div className={styles.line}></div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;
