import { Link } from 'react-router-dom';
import styles from './CheckoutPage.module.css';

const CheckoutPage = () => {
  return (
    <section className={styles.checkout}>
      <div className="container">
        <h1>Оформление заказа</h1>
        <p>Здесь будет форма</p>
        <Link to="/cart">← Вернуться в корзину</Link>
      </div>
    </section>
  );
};

export default CheckoutPage;