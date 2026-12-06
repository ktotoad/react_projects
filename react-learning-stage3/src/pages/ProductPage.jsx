import { Link, useParams } from 'react-router-dom';

import { catalogList } from '../data/catalog';

import styles from './ProductPage.module.css';

const ProductPage = () => {
  const { id } = useParams();

  const product = catalogList.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <section className={styles.page}>
        <h1>Товар не найден</h1>

        <Link className={styles.backLink} to="/catalog">
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <Link className={styles.backLink} to="/catalog">
        ← Назад в каталог
      </Link>

      <h1>{product.name}</h1>

      <p>ID товара: {product.id}</p>
      <p>Цена: {product.price} руб.</p>
    </section>
  );
};

export default ProductPage;