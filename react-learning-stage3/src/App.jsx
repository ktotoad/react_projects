import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import { useState, useEffect  } from 'react';

import Catalog from './pages/Catalog';
import ProductPage from './pages/ProductPage';
import NotFoundPage from './pages/NotFoundPage';
import CartPage from './pages/CartPage';

import Header from './components/Header/Header';

const App = () => {
  // 1. Ленивая инициализация: читаем из localStorage только один раз при старте
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 2. Синхронизация: при каждом изменении cart записываем его в localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0);

  const handleClearCart = () => {
    setCart([]); // useEffect сам обновит localStorage
  };

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
  
      // Товар уже в корзине — увеличиваем количество
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, count: item.count + 1 }
            : item
        );
      }
  
      // Товара нет — добавляем новый
      // Сохраняем snapshot: id, name, price + count
      return [
        ...prevCart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          count: 1,
        },
      ];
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
            onClearCart={handleClearCart} 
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