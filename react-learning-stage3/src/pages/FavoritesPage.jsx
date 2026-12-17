import { Link } from 'react-router-dom';
import { useFavorite } from '../context/FavoriteContext';
import ProductCard from '../components/ProductCard/ProductCard';
import styles from './FavoritesPage.module.css';

const FavoritesPage = () => {
    const { favorites } = useFavorite();
  
    return (
      <section className={styles.favorites}>
        <div className="container">
          <h1>Избранное</h1>
  
          {favorites.length === 0 ? (
            <div className={styles.empty}>
              <p>Список избранного пуст</p>
              <Link to="/catalog" className={styles.emptyLink}>
                Перейти в каталог
              </Link>
            </div>
          ) : (
            <div className={styles.grid}>
              {favorites.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  cartCount={0}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    );
};

export default FavoritesPage;