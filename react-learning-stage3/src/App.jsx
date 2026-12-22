import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { CartProvider } from './context/CartContext';
import { FavoriteProvider } from './context/FavoriteContext';

import Catalog from './pages/Catalog';
import ProductPage from './pages/ProductPage';
import NotFoundPage from './pages/NotFoundPage';
import CartPage from './pages/CartPage';
import FavoritesPage from './pages/FavoritesPage';
import CheckoutPage from './pages/CheckoutPage';

import Header from './components/Header/Header';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // данные свежие 5 минут
      retry: 2,                 // 2 повтора при ошибке
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <FavoriteProvider>
        <CartProvider>
          <BrowserRouter>
            <Header/>

            <Routes>
              <Route
                path="/"
                element={<Navigate to="/catalog" replace />}
              />

              <Route
                path="/catalog"
                element={<Catalog />}
              />

              <Route
                path="/cart"
                element={<CartPage />}
              />

              <Route 
                path="/favorites" 
                element={<FavoritesPage />} 
              />

              <Route
                path="/product/:id"
                element={<ProductPage />}
              />

              <Route
                path="/*"
                element={<NotFoundPage />}
              />

              <Route 
                path="/checkout"
                element={<CheckoutPage />} 
              />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </FavoriteProvider>
    </QueryClientProvider>
  );
};

export default App;