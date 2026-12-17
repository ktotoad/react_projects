import { createContext, useContext, useState, useEffect } from 'react';

// 1. Создаём контекст
const CartContext = createContext();

// 2. Создаём Provider — компонент, который "раздаёт" данные
export const CartProvider = ({ children }) => {
    // 1. Ленивая инициализация: читаем из localStorage только один раз при старте
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

     // 2. Синхронизация: при каждом изменении cart записываем его в localStorage
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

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

    const handleClearCart = () => {
        setCart([]); // useEffect сам обновит localStorage
    };

    // 3. Отдаём всё через value
    const value = {
        cart,
        handleAddToCart,
        handleDecreaseFromCart,
        handleRemoveFromCart,
        handleClearCart,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// 4. Создаём хук для удобного использования
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return context;
};