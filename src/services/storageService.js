import { Preferences } from '@capacitor/preferences';

const FAVORITES_KEY = 'favorite_quotes';

export const saveFavorite = async (quote) => {
  try {
    const favorites = await getFavorites();
    
    // Kiểm tra xem quote đã tồn tại chưa
    const exists = favorites.some(fav => fav.id === quote.id);
    if (exists) {
      return favorites;
    }
    
    const updatedFavorites = [...favorites, quote];
    await Preferences.set({
      key: FAVORITES_KEY,
      value: JSON.stringify(updatedFavorites)
    });
    
    return updatedFavorites;
  } catch (error) {
    console.error('Error saving favorite:', error);
    return [];
  }
};

export const removeFavorite = async (quoteId) => {
  try {
    const favorites = await getFavorites();
    const updatedFavorites = favorites.filter(fav => fav.id !== quoteId);
    
    await Preferences.set({
      key: FAVORITES_KEY,
      value: JSON.stringify(updatedFavorites)
    });
    
    return updatedFavorites;
  } catch (error) {
    console.error('Error removing favorite:', error);
    return [];
  }
};

export const getFavorites = async () => {
  try {
    const { value } = await Preferences.get({ key: FAVORITES_KEY });
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
};

export const isFavorite = async (quoteId) => {
  try {
    const favorites = await getFavorites();
    return favorites.some(fav => fav.id === quoteId);
  } catch (error) {
    console.error('Error checking favorite:', error);
    return false;
  }
};
