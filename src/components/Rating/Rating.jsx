import styles from './Rating.module.css';

function Rating({ratingData, loading, submitting, error, onRate, isAuthenticated,}) {
    const currentRating = ratingData?.userRating || 0;
    const averageRating = Number(ratingData?.averageRating || 0);
    const totalRatings = ratingData?.totalRatings || 0;

    return (
        <div className={styles.rating}>
            <h3>Оцінювання технології</h3>

            {loading ? (
                <p>Завантаження рейтингу...</p>
            ) : (
                <>
                    <div className={styles.average}>
                        <span className={styles.avernumber}>{averageRating.toFixed(1)}</span>

                        <div className={styles.averageStars}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <span key={star} className={ star <= Math.round(averageRating) ? styles.active : styles.star }>
                                    ★
                                </span>
                            ))}
                        </div>
                    </div>

                    <p className={styles.count}> оцінок {totalRatings}  </p>

                    <div className={styles.userRating}>
                        <h4>Ваша оцінка:</h4>

                        <div className={styles.stars}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    className={
                                        star <= currentRating
                                            ? styles.active
                                            : styles.star
                                    }
                                    disabled={
                                        !isAuthenticated ||
                                        submitting ||
                                        currentRating > 0
                                    }
                                    onClick={() => onRate(star)}
                                    aria-label={`Оцінити на ${star}`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>

                    {!isAuthenticated && ( <p>Увійдіть в акаунт, щоб оцінити технологію.</p> )}

                    {currentRating > 0 && ( <p>Ви поставили {currentRating} із 5</p> )}

                    {submitting && <p>Збереження оцінки...</p>}

                    {error && ( <p className={styles.error}>{error}</p> )}
                </>
            )}
        </div>
    );
}

export default Rating;

