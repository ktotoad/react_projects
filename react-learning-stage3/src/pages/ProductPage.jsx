import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFavorite } from '../context/FavoriteContext';

import styles from './ProductPage.module.css';

const ProductPage = () => {
  const { id } = useParams();
  const { favorites, toggleFavorite } = useFavorite();

  const isFavorite = favorites.some((f) => f.id === product.id);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/catalog.json');

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const data = await response.json();

      // Ищем товар по id (id из URL — строка, в JSON — число)
      const found = data.find((product) => product.id === Number(id));

      if (!found) {
        throw new Error(`Товар с ID ${id} не найден`);
      }

      setProduct(found);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]); // ← пересоздаём запрос, если id в URL изменился

  // 1. Загрузка
  if (loading) {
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
          <p>{error}</p>
          <button 
            className={styles.backButton} 
            onClick={loadProduct}>
            Повторить
          </button>
          <Link className={styles.backLink} to="/catalog">
            ← В каталог
          </Link>
        </div>
      </section>
    );
  }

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