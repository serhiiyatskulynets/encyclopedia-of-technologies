import react from "../assets/images/react.png";
import js from "../assets/images/js.png";
import html from "../assets/images/html.png";
import css from "../assets/images/css.png";
import python from "../assets/images/python.png";
import mysql from "../assets/images/mysql.png";
import git from "../assets/images/git.png";
import cicd from "../assets/images/ci cd.png";

const technologies = [
    {
        id: 1,
        name: "React",
        type: "Library",
        category: "Frontend",
        slug: "react",
        description: "Компонентний інтерфейс, динамічні додатки",
        logo: react,
    },
    {
        id: 2,
        name: "JavaScript",
        type: "Languages",
        category: "Languages",
        slug: "javascript",
        description: "Інтерактивні вебсторінки, клієнтська логіка",
        logo: js,
    },
    {
        id: 3,
        name: "HTML",
        type: "Markup Language",
        category: "Frontend",
        slug: "html",
        description: "Структура вебсторінок за допомогою тегів",
        logo: html,
    },
    {
        id: 4,
        name: "CSS",
        type: "Style",
        category: "Frontend",
        slug: "css",
        description: "Дизайн та візуальне оформлення сайту",
        logo: css,
    },
    {
        id: 5,
        name: "Python",
        type: "Languages",
        category: "Backend",
        slug: "python",
        description: "Проста універсальна мова програмування",
        logo: python,
    },
    {
        id: 6,
        name: "MySql",
        type: "DataBase",
        category: "DataBase",
        slug: "mysql",
        description: "Реляційна база даних із відкритим кодом",
        logo: mysql,
    },
    {
        id: 7,
        name: "Git",
        type: "Tool",
        category: "Tools",
        slug: "git",
        description: "Розподілена система контролю версій",
        logo: git,
    },
    {
        id: 8,
        name: "Ci / Cd",
        type: "DeVops",
        category: "Devops",
        slug: "cicd",
        description: "Автоматизація збірки, тестування і розгортання коду",
        logo: cicd,
    }
];

export default technologies;