import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

import SearchInput from '../components/SearchInput/SearchInput';
import ProductCard from '../components/ProductCard/ProductCard';
import { useCart } from '../context/CartContext';

import styles from './Catalog.module.css';

const Catalog = () => {
  const [searchText, setSearchText] = useState('');
  const { cart } = useCart();

  // ⬇️ ВСЯ загрузка данных — в одной строке
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: () =>
      fetch('/catalog.json').then((res) => {
        if (!res.ok) throw new Error(`Ошибка HTTP: ${res.status}`);
        return res.json();
      }),
  });

  const filteredProducts = (products || []).filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderContent = () => {
    // 1. Сначала проверяем загрузку
    if (isLoading)  {
      return <div className={styles.loading}>Загрузка...</div>;
    }

    // 2. Потом проверяем ошибку
    if (error)  {
      return (
        <div className={styles.error}>
          <p>Не удалось загрузить каталог: {error.message}</p>
        </div>
      )
    }

    return (
      <>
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
                />
              );
            })}
          </div>
        )}
      </>
    )
  };

  return (
    <section className={styles.catalog}>
      <div className="container">
        <h1>Каталог</h1>
        {renderContent()}
      </div>
    </section>
  );
};

export default Catalog;