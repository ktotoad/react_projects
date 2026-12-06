import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = ({ item }) => {
  return (
    <header className={styles.header}>
        <div className="container">
          <nav>
            <Link to="/">Главная</Link>
            <Link to="/catalog">Каталог</Link>
            <Link to="/cart">Корзина</Link>
          </nav>
        </div>
    </header>
  );
};

export default Header;