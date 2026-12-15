import { Link } from 'react-router-dom';
import styles from './CartPage.module.css';

import CartItem from '../components/CartItem/CartItem';

const CartPage = ({ cart, onRemoveFromCart, onAddToCart, onDecreaseFromCart, onClearCart }) => {
    
    // cart уже содержит snapshot — никаких find не нужно!
    const total = cart.reduce((sum, item) => sum + item.price * item.count, 0);

    return (
        <section className={styles.cartpage}>
            <div className="container">
                <h1>Корзина</h1>
                <div className={styles.cartbody}>
                    {cart.length === 0 ? (
                        <div className={styles.cartempty}>
                            <p>Корзина пуста</p>
                            <Link to="/catalog">Вернуться в каталог</Link>
                        </div>
                    ) : (
                        <>
                            <div className={styles.cartitems}>
                                {cart.map((item) => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onAddToCart={onAddToCart}
                                        onDecreaseFromCart={onDecreaseFromCart}
                                        onRemoveFromCart={onRemoveFromCart}
                                    />
                                ))}
                            </div>
                            <div className={styles.footer}>    
                                <p className={styles.total}>Итого: {total} руб.</p>
                                <button 
                                    className={styles.clearBtn} 
                                    onClick={onClearCart}
                                >
                                    Очистить корзину
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CartPage;