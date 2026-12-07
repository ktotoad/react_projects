import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';

const ProductCard = ({ item, onAddToCart }) => {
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
      <button className={styles.addButton}
        onClick={() => onAddToCart(item.id)}>
        В корзину
      </button>
    </article>
  );
};

export default ProductCard;