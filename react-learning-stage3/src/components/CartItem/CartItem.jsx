import styles from './CartItem.module.css';

const CartItem = ({ item, onRemoveFromCart }) => {
    return (
      <article className={styles.cartItem}>
        <div className={styles.cartItemBody}>
            <h2>{item.name}</h2>
            <p>
                {item.price * item.count} руб.
            </p>
        </div>
        <button className={styles.removeButton}
            onClick={() => onRemoveFromCart(item.id)}>
            Удалить
        </button>
      </article>
    );
  };
  
  export default CartItem;