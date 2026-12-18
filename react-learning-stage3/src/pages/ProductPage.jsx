import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { useFavorite } from '../context/FavoriteContext';

import styles from './ProductPage.module.css';

const ProductPage = () => {
  const { id } = useParams();
  const { favorites, toggleFavorite } = useFavorite();

  // Загружаем товар через React Query
  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () =>
      fetch('/catalog.json').then((res) => {
        if (!res.ok) throw new Error(`Ошибка HTTP: ${res.status}`);
        return res.json();
      }).then((data) => {
        const found = data.find((item) => item.id === Number(id));
        if (!found) throw new Error(`Товар с ID ${id} не найден`);
        return found;
      }),
    enabled: !!id,
  });

  // 1. Загрузка
  if (isLoading) {
    return (
      <section className={styles.page}>
        <div className={styles.loading}>Загрузка...</div>
      </section>
    );
  }

  // 2. Ошибка
  if (error) {
    return (
      <section className={styles.page}>
        <div className={styles.error}>
          <p>{error.message}</p>
          <button className={styles.backButton} onClick={() => window.location.reload()}>
            Повторить
          </button>
          <Link className={styles.backLink} to="/catalog">
            ← В каталог
          </Link>
        </div>
      </section>
    );
  }

  const isFavorite = favorites.some((f) => f.id === product.id);

  return (
    <section className={styles.page}>
      <Link className={styles.backLink} to="/catalog">
        ← Назад в каталог
      </Link>

      <h1>{product.name}</h1>
      <button
        className={`${styles.favoriteBtn} ${isFavorite ? styles.active : ''}`}
        onClick={() => toggleFavorite(product)}
        title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>
      <p>ID товара: {product.id}</p>
      <p>Цена: {product.price} руб.</p>
    </section>
  );
};

export default ProductPage;