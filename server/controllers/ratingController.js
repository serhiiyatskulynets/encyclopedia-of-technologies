import db from '../config/database.js';

const TECHNOLOGY_IDS = [1, 2, 3, 4, 5, 6, 7, 8];

export function createRating(req, res) {
    try {
        const { technologyId, rating } = req.body;
        const userId = req.user.userId;

        if (!TECHNOLOGY_IDS.includes(Number(technologyId))) {
            return res.status(400).json({
                message: 'Такої технології не існує',
            });
        }

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({
                message: 'Оцінка повинна бути від 1 до 5',
            });
        }

        const existingRating = db.prepare(`
            SELECT id FROM ratings
            WHERE user_id = ? AND technology_id = ?
        `).get(userId, Number(technologyId));

        if (existingRating) {
            return res.status(409).json({
                message: 'Ви вже оцінювали цю технологію',
            });
        }

        db.prepare(`
            INSERT INTO ratings (user_id, technology_id, rating)
            VALUES (?, ?, ?)
        `).run(userId, Number(technologyId), rating);

        return res.status(201).json({
            message: 'Оцінку успішно збережено',
            technologyId: Number(technologyId),
            rating,
        });

    } catch (error) {
        if (error.code === 'ERR_SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({
                message: 'Ви вже оцінювали цю технологію',
            });
        }

        console.error('Create rating error:', error);

        console.error(error);


        return res.status(500).json({
            message: 'Не вдалося зберегти оцінку',
        });
    }
}



export function getTechnologyRating(req, res) {
    try {
        const technologyId = Number(req.params.technologyId);
        const userId = req.user?.userId;

        if (!TECHNOLOGY_IDS.includes(technologyId)) {
            return res.status(400).json({
                message: 'Такої технології не існує',
            });
        }

        const statistics = db.prepare(`
            SELECT
                ROUND(AVG(rating), 1) AS averageRating,
                COUNT(*) AS totalRatings
            FROM ratings
            WHERE technology_id = ?
        `).get(technologyId);

        let userRating = null;

        if (userId) {
            const result = db.prepare(`
                SELECT rating
                FROM ratings
                WHERE user_id = ? AND technology_id = ?
            `).get(userId, technologyId);

            userRating = result ? result.rating : null;
        }

        return res.json({
            technologyId,
            averageRating: statistics.averageRating || 0,
            totalRatings: statistics.totalRatings,
            userRating,
        });

    } catch (error) {
        console.error('Get technology rating error:', error);

        return res.status(500).json({
            message: 'Не вдалося отримати оцінки',
        });
    }
}


export function getTopRatedTechnologies(req, res) {
    try {
        const technologies = [
            { id: 1, name: 'React', slug: 'react' },
            { id: 2, name: 'JavaScript', slug: 'javascript' },
            { id: 3, name: 'HTML', slug: 'html' },
            { id: 4, name: 'CSS', slug: 'css' },
            { id: 5, name: 'Python', slug: 'python' },
            { id: 6, name: 'MySQL', slug: 'mysql' },
            { id: 7, name: 'Git', slug: 'git' },
            { id: 8, name: 'CI / CD', slug: 'cicd' },
        ];

        const ratings = db.prepare(`
            SELECT
                technology_id,
                ROUND(AVG(rating), 1) AS averageRating,
                COUNT(*) AS totalRatings
            FROM ratings
            GROUP BY technology_id
            ORDER BY averageRating DESC, totalRatings DESC, technology_id ASC
            LIMIT 3
        `).all();

        const result = ratings.map(item => {
            const technology = technologies.find(
                tech => tech.id === item.technology_id
            );

            return {
                ...technology,
                averageRating: item.averageRating,
                totalRatings: item.totalRatings,
            };
        });

        return res.json(result);

    } catch (error) {
        console.error('Get top technologies error:', error);

        return res.status(500).json({
            message: 'Не вдалося отримати популярні технології',
        });
    }
}
