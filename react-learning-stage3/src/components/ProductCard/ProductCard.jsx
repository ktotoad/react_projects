import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';

const ProductCard = ({ item }) => {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{item.name}</h2>

      <p className={styles.price}>
        {item.price} руб.
      </p>

      <Link
        className={styles.link}
        to={`/product/${item.id}`}
      >
        Подробнее
      </Link>
    </article>
  );
};

export default ProductCard;