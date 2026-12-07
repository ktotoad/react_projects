import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import { useState } from 'react';

import Catalog from './pages/Catalog';
import ProductPage from './pages/ProductPage';
import NotFoundPage from './pages/NotFoundPage';
import CartPage from './pages/CartPage';

import Header from './components/Header/Header';

const App = () => {

  const [cart, setCart] = useState([]);

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0);

  const handleAddToCart = (id) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === id);
  
      // Товар уже в корзине — увеличиваем количество
      if (existing) {
        return prevCart.map((item) =>
          item.id === id
            ? { ...item, count: item.count + 1 }
            : item
        );
      }
  
      // Товара нет — добавляем новый
      return [...prevCart, { id, count: 1 }];
    });
  };

  const handleDecreaseFromCart = (id) => {
    setCart((prevCart) =>
      prevCart
        // уменьшаем count у нужного товара
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        // и сразу выкидываем позиции, где count стал 0
        .filter((item) => item.count > 0)
    );
  };
  
  const handleRemoveFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <BrowserRouter>
      <Header cartCount={cartCount} />

      <Routes>
        <Route
          path="/"
          element={<Navigate to="/catalog" replace />}
        />

        <Route
          path="/catalog"
          element={<Catalog 
            cart={cart}  
            onAddToCart={handleAddToCart} 
            onDecreaseFromCart={handleDecreaseFromCart}
          />}
        />

        <Route
          path="/cart"
          element={<CartPage 
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onAddToCart={handleAddToCart} 
            onDecreaseFromCart={handleDecreaseFromCart}
          />}
        />

        <Route
          path="/product/:id"
          element={<ProductPage />}
        />

        <Route
          path="/*"
          element={<NotFoundPage />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;