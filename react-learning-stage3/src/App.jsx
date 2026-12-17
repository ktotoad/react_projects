import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import { CartProvider } from './context/CartContext';

import Catalog from './pages/Catalog';
import ProductPage from './pages/ProductPage';
import NotFoundPage from './pages/NotFoundPage';
import CartPage from './pages/CartPage';

import Header from './components/Header/Header';

const App = () => {
  return (
    <CartProvider>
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
    </CartProvider>
  );
};

export default App;