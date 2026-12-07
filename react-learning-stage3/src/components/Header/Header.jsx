import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = ({ cartCount }) => {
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