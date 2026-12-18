import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorite } from '../../context/FavoriteContext';
import styles from './ProductCard.module.css';
import QuantityCounter from '../QuantityCounter/QuantityCounter';

const ProductCard = ({ item, cartCount }) => {
  const { handleAddToCart, handleDecreaseFromCart } = useCart();
  const { favorites, toggleFavorite } = useFavorite();

  const isFavorite = favorites.some((f) => f.id === item.id);

  return (
    <article className={styles.card}>
      <button
        className={`${styles.favoriteBtn} ${isFavorite ? styles.active : ''}`}
        onClick={() => toggleFavorite(item)}
        title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

      <h2 className={styles.title}>{item.name}</h2>
      <p className={styles.price}>{item.price} руб.</p>

      <Link className={styles.link} to={`/product/${item.id}`}>Подробнее</Link>

      {cartCount === 0 ? (
        <button className={styles.addButton} onClick={() => handleAddToCart(item)}>В корзину</button>
      ) : (
        <QuantityCounter
          count={cartCount}
          handleAddToCart={() => handleAddToCart(item)}
          handleDecreaseFromCart={() => handleDecreaseFromCart(item.id)}
        /> 
      )}
    </article>
  );
};

export default ProductCard;