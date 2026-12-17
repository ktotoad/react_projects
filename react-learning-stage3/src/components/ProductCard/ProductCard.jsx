import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './ProductCard.module.css';
import QuantityCounter from '../QuantityCounter/QuantityCounter';

const ProductCard = ({ item, cartCount }) => {
  const { handleAddToCart, handleDecreaseFromCart } = useCart();

  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{item.name}</h2>

      <p className={styles.price}>{item.price} руб.</p>

      <Link className={styles.link} to={`/product/${item.id}`}>Подробнее</Link>

      {cartCount === 0 ? (
        <button className={styles.addButton} onClick={() => handleAddToCart(item)}>В корзину</button>
      ) : (
        <QuantityCounter
          count={cartCount}
          onIncrease={() => handleAddToCart(item)}
          onDecrease={() => handleDecreaseFromCart(item.id)}
        /> 
      )}
    </article>
  );
};

export default ProductCard;