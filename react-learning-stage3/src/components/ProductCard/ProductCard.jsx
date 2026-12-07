import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';
import QuantityCounter from '../QuantityCounter/QuantityCounter';

const ProductCard = ({ item, cartCount, onAddToCart, onDecreaseFromCart }) => {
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

      {cartCount === 0 ? (
        <button className={styles.addButton}
          onClick={() => onAddToCart(item.id)}>
          В корзину
        </button>
      ) : (
        <QuantityCounter
          count={cartCount}
          onAddToCart={() => onAddToCart(item.id)}
          onDecreaseFromCart={() => onDecreaseFromCart(item.id)}
        /> 
      )}
    </article>
  );
};

export default ProductCard;