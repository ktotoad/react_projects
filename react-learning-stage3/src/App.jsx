import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link
} from 'react-router-dom';

import Catalog from './pages/Catalog';
import ProductPage from './pages/ProductPage';
import NotFoundPage from './pages/NotFoundPage';
import CartPage from './pages/CartPage';

import Header from './components/Header/Header';

const App = () => {
  return (
    <BrowserRouter>
      <Header></Header>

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