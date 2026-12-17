import { createContext, useContext, useState, useEffect } from 'react';

const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
      const saved = localStorage.getItem('favorites');
      return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    useEffect(() => {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);
  
    const toggleFavorite = (product) => {
      setFavorites((prev) => {
        const exists = prev.find((item) => item.id === product.id);
        
        if (exists) {
          // Убираем из избранного
          return prev.filter((item) => item.id !== product.id);
        }
        
        // Добавляем в избранное (snapshot)
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
          },
        ];
      });
    };

    const value = {
      favorites,
      toggleFavorite,
    };

    return (
      <FavoriteContext.Provider value={value}>
        {children}
      </FavoriteContext.Provider>
    );
};

export const useFavorite = () => {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error('useFavorite должен использоваться внутри FavoriteProvider');
  }
  return context;
};