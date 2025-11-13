import React from 'react';
import { getFavorites, removeFavorite } from '../services/storageService';

function FavoritesList({ onBack }) {
  const [favorites, setFavorites] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadFavorites = async () => {
      setLoading(true);
      try {
        const favs = await getFavorites();
        setFavorites(favs);
      } catch (error) {
        console.error('Error loading favorites:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadFavorites();
  }, []);

  const handleRemove = async (quoteId) => {
    try {
      await removeFavorite(quoteId);
      setFavorites(prev => prev.filter(fav => fav.id !== quoteId));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-400 flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-400 p-4">
      {/* Header */}
      <div className="max-w-4xl mx-auto pt-8 pb-6">
        <button
          onClick={onBack}
          className="mb-6 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold py-2 px-6 rounded-full transition duration-200 transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Quay Lại
        </button>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
          Danh Ngôn Yêu Thích ❤️
        </h1>
        <p className="text-white/80 text-lg">
          {favorites.length} {favorites.length === 1 ? 'quote' : 'quotes'} đã lưu
        </p>
      </div>

      {/* Favorites List */}
      <div className="max-w-4xl mx-auto pb-8">
        {favorites.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
            <div className="text-6xl mb-4">💔</div>
            <p className="text-2xl text-gray-600 mb-2">Chưa có danh ngôn yêu thích</p>
            <p className="text-gray-500">Hãy thêm những quote bạn yêu thích từ màn hình chính!</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {favorites.map((quote, index) => (
              <div
                key={quote.id}
                className="bg-white rounded-2xl shadow-lg p-6 transform transition-all duration-300 hover:scale-102 hover:shadow-2xl"
              >
                <div className="flex gap-4">
                  {/* Number Badge */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {index + 1}
                    </div>
                  </div>

                  {/* Quote Content */}
                  <div className="flex-1">
                    <p className="text-lg md:text-xl font-serif text-gray-800 mb-3 leading-relaxed">
                      "{quote.text}"
                    </p>
                    <p className="text-indigo-600 font-semibold">
                      — {quote.author}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => handleRemove(quote.id)}
                      className="w-10 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition duration-200 transform hover:scale-110 active:scale-95 flex items-center justify-center shadow-md"
                      title="Xóa khỏi yêu thích"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoritesList;
