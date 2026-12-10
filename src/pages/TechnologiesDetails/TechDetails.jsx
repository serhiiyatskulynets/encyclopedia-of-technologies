import { useParams, useNavigate} from "react-router-dom";
import { useContext } from "react";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Rating from "../../components/Rating/Rating";

import techDetails from "../../data/techdetails";
import technologies from "../../data/technologies";
import AuthContext from "../../context/authContext";
import { useRating } from "../../hooks/useRating";

import styles from "./Techdetails.module.css";

function TechDetails() {
    const { slug } = useParams();
    const navigate = useNavigate();

    const technology = technologies.find(
        (item) => item.slug === slug
    );

     const details = techDetails.find(
        (item) => item.slug === slug
    );

    const { token } = useContext(AuthContext);

    const {
        ratingData,
        loading,
        submitting,
        error,
        submitRating
    } = useRating(technology?.id, token);

    const handleBack = () => {
        navigate("/technologies");
    };

    if (!details) {
        return (
            <div className={styles.main}>
                <Header />

                <div className={styles.detailsEmpty}>
                    <button className={styles.back} onClick={handleBack}>
                        ← Назад
                    </button>

                    <h2>Технологію не знайдено</h2>
                </div>

                <Footer />
            </div>
        );
    }

    return (
        <div className={styles.main}>
            <Header />

            <div className={styles.details}>

                <button className={styles.back} onClick={handleBack}>
                    ← Назад
                </button>

                <div className={styles.content}>

                    <div className={styles.mainContent}>

                        <div className={styles.technologyHeader}>

                            <div className={styles.logo}>
                               <img src={details.logo} alt={details.name} /> 
                            </div>

                            <div className={styles.technologyInfo}>
                                <h1>{details.name}</h1>

                                <p>{details.shortDescription}</p>
                            </div>

                        </div>

                        <section className={styles.section} id="theory">
                            <h2>Основна теорія</h2>

                            {details.theory.map((section, index) => (
                                <article className={styles.theoryBlock} key={index} id={`theory-${index}`}>
                                    <h3>
                                        {index + 1}. {section.title}
                                    </h3>

                                    {section.paragraphs.map((paragraph, i) => (
                                        <p key={i}>{paragraph}</p>
                                    ))}

                                    <ul>
                                        {section.points.map((point, i) => (
                                            <li key={i}>{point}</li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </section>

                        <section className={styles.section} id="usage">
                            <h2>Використання</h2>

                            <ul className={styles.infoList}>
                                {details.usage.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>

                        <section className={styles.section} id="examples">
                            <h2>Приклади коду</h2>

                            {details.codeExamples.map((example, index) => (
                                <article className={styles.codeExample} key={index}>
                                    <h3>{example.title}</h3>

                                    <pre>
                                        <code>{example.code}</code>
                                    </pre>
                                </article>
                            ))}
                        </section>

                        <section className={styles.section} id="advantages">
                            <h2>Переваги</h2>

                            <ul className={styles.infoList}>
                                {details.advantages.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>

                        <section className={styles.section} id="disadvantages">
                            <h2>Недоліки</h2>

                            <ul className={styles.infoList}>
                                {details.disadvantages.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>

                        <section className={styles.section} id="resources">
                            <h2>Додаткові ресурси</h2>

                            <ul className={styles.resourcesList}>
                                {details.resources.map((resource, index) => (
                                    <li key={index}>
                                        <a href={resource.url} target="_blank" rel="noreferrer">
                                            {resource.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>

                    </div>

                    <aside className={styles.sidebar}>

                        <div className={styles.sidebarBlock}>
                            <h3>Коротка інформація</h3>

                            <div className={styles.shortInfo}>
                                <p>
                                    <span>Категорія</span>
                                    <strong>{details.category}</strong>
                                </p>

                                <p>
                                    <span>Мова</span>
                                    <strong>{details.language}</strong>
                                </p>

                                <p>
                                    <span>Тип</span>
                                    <strong>{details.type}</strong>
                                </p>

                                <p>
                                    <span>Складність</span>
                                    <strong>{details.difficulty}</strong>
                                </p>
                            </div>
                        </div>

                        <div className={styles.sidebarBlock}>
                            <h3>Зміст</h3>

                            <nav className={styles.contents}>
                                <a href="#theory">Теорія</a>

                                {details.theory.map((section, index) => (
                                    <a href={`#theory-${index}`} className={styles.subLink} key={index}>
                                        {section.title}
                                    </a>
                                ))}

                                <a href="#usage">Використання</a>
                                <a href="#examples">Приклади коду</a>
                                <a href="#advantages">Переваги</a>
                                <a href="#disadvantages">Недоліки</a>
                                <a href="#resources">Додаткові ресурси</a>
                            </nav>
                        </div>

                        <div className={styles.sidebarBlock}>
                            <h3>Супутні технології</h3>

                            <div className={styles.relatedTechnologies}>
                                {details.relatedTechnologies.map((item, index) => (
                                    <p key={index}>{item}</p>
                                ))}
                            </div>
                        </div>

                    </aside>

                </div>

                <Rating
                    ratingData={ratingData}
                    loading={loading}
                    submitting={submitting}
                    error={error}
                    onRate={submitRating}
                    isAuthenticated={Boolean(token)}
                />
            </div>

            <Footer />
        </div>
    );
}

export default TechDetails;
