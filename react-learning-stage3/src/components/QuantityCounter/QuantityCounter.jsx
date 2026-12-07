import styles from './QuantityCounter.module.css';

const QuantityCounter = ({ count, onAddToCart, onDecreaseFromCart }) => {
    return (
        <div className={styles.counter}>
            <button className={styles.counterButton} onClick={onDecreaseFromCart} > − </button>
            <span className={styles.counterValue}>{count}</span>
            <button className={styles.counterButton} onClick={onAddToCart} > + </button>
        </div>
    );
};

export default QuantityCounter;