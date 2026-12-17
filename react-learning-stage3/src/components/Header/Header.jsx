import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Header.module.css';

const Header = () => {
  const { cart } = useCart();

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0);

  return (
    <header className={styles.header}>
        <div className="container">
          <nav>
            <Link to="/catalog">Каталог</Link>
            <Link to="/cart">
              Корзина 
              {cartCount > 0 && (
                <b>{cartCount}</b>
              )}
            </Link>
          </nav>
        </div>
    </header>
  );
};

export default Header;