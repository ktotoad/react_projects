import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => {
    return (
      <div className={styles.notfound}>
        <h1>404</h1>
        <p>Такой страницы нет</p>
        <Link to="/catalog">Вернуться в каталог</Link>
      </div>
    );
};

export default NotFoundPage;