import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './CartPage.module.css';

import CartItem from '../components/CartItem/CartItem';

const CartPage = () => {
    const { cart, handleRemoveFromCart, handleClearCart } = useCart();
    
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
                                    <CartItem key={item.id} item={item} />
                                ))}
                            </div>
                            <div className={styles.footer}>    
                                <p className={styles.total}>Итого: {total} руб.</p>
                                <div className={styles.actions}>
                                    <Link to="/checkout" className={styles.checkoutBtn}>
                                        Оформить заказ
                                    </Link>
                                    <button 
                                        className={styles.clearBtn} 
                                        onClick={handleClearCart}
                                    >
                                        Очистить корзину
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CartPage;