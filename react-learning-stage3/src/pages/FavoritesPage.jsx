import { Link } from 'react-router-dom';
import { useFavorite } from '../context/FavoriteContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard/ProductCard';
import styles from './FavoritesPage.module.css';

const FavoritesPage = () => {
    const { favorites } = useFavorite();
    const { cart } = useCart();
  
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
              {favorites.map((item) => {
                // ищем товар в корзине
                const cartItem = cart.find((c) => c.id === item.id);
                
                return (
                  <ProductCard
                    key={item.id}
                    item={item}
                    cartCount={cartItem ? cartItem.count : 0}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
};

export default FavoritesPage;