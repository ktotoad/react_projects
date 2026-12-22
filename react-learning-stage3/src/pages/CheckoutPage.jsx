import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './CheckoutPage.module.css';

const CheckoutPage = () => {
    const { cart } = useCart();
  
    // Считаем итоговую сумму
    const total = cart.reduce((sum, item) => sum + item.price * item.count, 0);

    return (
        <section className={styles.checkout}>
            <div className="container">
                <h1>Оформление заказа</h1>
                {/* Если корзина пуста — перенаправляем */}
                {cart.length === 0 ? (
                    <>
                        <p className={styles.empty}>Корзина пуста</p>
                        <Link to="/catalog" className={styles.backLink}>
                        ← Перейти в каталог
                        </Link>
                    </>
                    ) : (
                        <>
                            {/* Сводка заказа */}
                            <div className={styles.orderSummary}>
                                <h2>Ваш заказ</h2>

                                <div className={styles.items}>
                                    {cart.map((item) => (
                                    <div key={item.id} className={styles.item}>
                                        <div className={styles.itemInfo}>
                                        <h3>{item.name}</h3>
                                        <p className={styles.quantity}>
                                            {item.count} шт. × {item.price} руб.
                                        </p>
                                        </div>
                                        <div className={styles.itemTotal}>
                                        {item.price * item.count} руб.
                                        </div>
                                    </div>
                                    ))}
                                </div>

                                <div className={styles.total}>
                                    <span>Итого:</span>
                                    <span className={styles.totalPrice}>{total} руб.</span>
                                </div>
                            </div>
                            {/* Здесь будет форма — добавим на Шаге 3 */}
                            <div className={styles.formPlaceholder}>
                            <p>Форма оформления заказа</p>
                            </div>

                            <Link to="/cart" className={styles.backLink}>
                            ← Вернуться в корзину
                            </Link>
                        </>
                    )
                }

            </div>
        </section>
    );
};

export default CheckoutPage;