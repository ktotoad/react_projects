import { useState, useEffect } from 'react';

import SearchInput from '../components/SearchInput/SearchInput';
import ProductCard from '../components/ProductCard/ProductCard';

import styles from './Catalog.module.css';

const Catalog = ({ cart, onAddToCart, onDecreaseFromCart }) => {
  const [searchText, setSearchText] = useState('');

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/catalog.json');

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <section className={styles.catalog}>
      <div className="container">
        <h1>Каталог</h1>

        <>
          {// 1. Сначала проверяем загрузку
            loading ? (
              <div className={styles.loading}>Загрузка...</div>;
            ) : error ? (
              // 2. Потом проверяем ошибку
              <div className={styles.error}>
                <p>Не удалось загрузить каталог: {error}</p>
                <button onClick={retry}>Повторить</button>
              </div>
            ) : (
              <SearchInput
                value={searchText}
                onChange={setSearchText}
              />

              {filteredProducts.length === 0 ? (
                <p className={styles.empty}>
                  Ничего не найдено
                </p>
              ) : (
                <div className={styles.grid}>
                  {filteredProducts.map((item) => {
                    // ищем товар в корзине
                    const cartItem = cart.find((c) => c.id === item.id);
                    
                    return (
                      <ProductCard
                        key={item.id}
                        item={item}
                        cartCount={cartItem ? cartItem.count : 0}
                        onAddToCart={onAddToCart}
                        onDecreaseFromCart={onDecreaseFromCart}
                      />
                    );
                  })}
                </div>
              )}
            )
          }
        </>

      </div>
    </section>
  );
};

export default Catalog;