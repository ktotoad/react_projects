import styles from './CartItem.module.css';
import QuantityCounter from '../QuantityCounter/QuantityCounter';

const CartItem = ({ item, onAddToCart, onDecreaseFromCart, onRemoveFromCart }) => {
    console.log('CartItem handlers:', { onAddToCart, onDecreaseFromCart });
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
                onClick={() => onRemoveFromCart(item.id)}>
                Удалить
            </button>
            <QuantityCounter
                count={item.count}
                onAddToCart={() => onAddToCart(item.id)}
                onDecreaseFromCart={() => onDecreaseFromCart(item.id)}
            /> 
        </div>
      </article>
    );
  };
  
  export default CartItem;