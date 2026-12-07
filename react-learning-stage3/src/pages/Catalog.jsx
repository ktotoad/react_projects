import { useState } from 'react';

import { catalogList } from '../data/catalog';
import SearchInput from '../components/SearchInput/SearchInput';
import ProductCard from '../components/ProductCard/ProductCard';

import styles from './Catalog.module.css';

const Catalog = ({ cart, onAddToCart, onDecreaseFromCart }) => {
  const [searchText, setSearchText] = useState('');

  const filteredProducts = catalogList.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <section className={styles.catalog}>
      <div className="container">
        <h1>Каталог</h1>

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
      </div>
    </section>
  );
};

export default Catalog;