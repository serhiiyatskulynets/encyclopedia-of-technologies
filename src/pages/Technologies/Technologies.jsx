import { NavLink } from "react-router-dom";
import Header from "../../components/Header/Header";
import styles from "./Technologies.module.css";
import { useTechnologies } from "../../hooks/useTechnologies";

const categories = [
    "ALL",
    "Frontend",
    "Backend",
    "Languages",
    "DataBase",
    "Devops",
    "Tools",
];

function Technologies() {
    const {
        technologies,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
    } = useTechnologies();

    return (
        <div className={styles.main}>
            <Header />

            <div className={styles.techno}>
                <div className={styles.category}>
                    <p>Категорії</p>

                    <ul>
                        {categories.map((category) => (
                            <li key={category}>
                                <button type="button" className={ selectedCategory === category ? styles.activeCategory : styles.categoryButton }
                                        onClick={() =>
                                        setSelectedCategory(category)
                                    }>
                                    {category}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.technologies}>
                    <div className={styles.search}>
                        <p className={styles.title}> Technologies <br /> <span> Ознайомтеся з нашою добіркою технологій </span> </p>

                        <input type="text" placeholder="Знайти технологію..." value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} />
                    </div>

                    <div className={styles.categoryblock}>
                        {categories.map((category) => (
                            <button type="button" key={category} className={ selectedCategory === category ? styles.activeChip : "" }
                                    onClick={() =>
                                    setSelectedCategory(category)
                                }>
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className={styles.technologiescard}>
                        {technologies.length > 0 ? (
                            technologies.map((technology) => (
                                <article className="technology-card" key={technology.id} >
                                    <div className={styles.titlecard}>
                                        <img src={technology.logo} alt={technology.name} />

                                        <div className={styles.cardtext}>
                                            <h2>{technology.name}</h2>
                                            <span>{technology.type}</span>
                                        </div>
                                    </div>

                                    <p>{technology.description}</p>

                                    <NavLink to={`/technologiesdetailes/${technology.slug}`} className={styles.link} > Більше → </NavLink>
                                </article>
                            ))
                        ) : (
                            <p>Технологій не знайдено.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Technologies;
