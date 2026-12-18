import styles from './CartItem.module.css';
import { useCart } from '../../context/CartContext';
import QuantityCounter from '../QuantityCounter/QuantityCounter';

const CartItem = ({ item }) => {
    const { handleAddToCart, handleDecreaseFromCart, handleRemoveFromCart } = useCart();

    return (
      <article className={styles.cartItem}>
        <div className={styles.cartItemBody}>
            <h2>{item.name}</h2>
            <p>
                {item.price * item.count} руб.
            </p>
        </div>
        <div className={styles.cartItemBody}>
            <button className={styles.removeButton}
                onClick={() => handleRemoveFromCart(item.id)}>
                Удалить
            </button>
            <QuantityCounter
                count={item.count}
                handleAddToCart={() => handleAddToCart(item)}
                handleDecreaseFromCart={() => handleDecreaseFromCart(item.id)}
            /> 
        </div>
      </article>
    );
};
  
export default CartItem;