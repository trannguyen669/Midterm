import React from 'react';
import { getRandomQuote } from '../services/quoteService';
import { saveFavorite, isFavorite } from '../services/storageService';

function QuoteCard({ onShowFavorites }) {
  const [quote, setQuote] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [favorited, setFavorited] = React.useState(false);

  const loadQuote = async () => {
    setLoading(true);
    try {
      const newQuote = await getRandomQuote();
      setQuote(newQuote);
      
      // Kiểm tra xem quote đã được yêu thích chưa
      const isLiked = await isFavorite(newQuote.id);
      setFavorited(isLiked);
    } catch (error) {
      console.error('Error loading quote:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    loadQuote();
  }, []);

  const handleFavorite = async () => {
    if (quote && !favorited) {
      await saveFavorite(quote);
      setFavorited(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-400 via-cyan-400 to-blue-400 flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 via-cyan-400 to-blue-400 flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="w-full max-w-2xl mb-6">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-2">
          Daily Quotes
        </h1>
        <p className="text-white/80 text-center text-lg">
          Inspiration for your day ✨
        </p>
      </div>

      {/* Quote Card */}
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full mx-4 transform transition-all duration-300 hover:scale-105">
        <div className="flex flex-col items-center space-y-6">
          {/* Quote Icon */}
          <div className="text-6xl text-teal-500">
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          {/* Quote Text */}
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-serif text-gray-700 mb-6 leading-relaxed">
              "{quote?.text}"
            </p>
            <p className="text-xl text-teal-600 font-semibold">
              — {quote?.author}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full mt-8">
            <button
              onClick={loadQuote}
              className="flex-1 bg-gradient-to-r from-teal-400 to-cyan-400 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold py-4 px-6 rounded-xl transition duration-200 transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Quote Mới
            </button>

            <button
              onClick={handleFavorite}
              disabled={favorited}
              className={`flex-1 font-semibold py-4 px-6 rounded-xl transition duration-200 transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2 ${
                favorited
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-blue-400 hover:bg-blue-500 text-white'
              }`}
            >
              <svg className="w-5 h-5" fill={favorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {favorited ? 'Đã Yêu Thích' : 'Yêu Thích'}
            </button>
          </div>
        </div>
      </div>

      {/* View Favorites Button */}
      <button
        onClick={onShowFavorites}
        className="mt-6 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold py-3 px-8 rounded-full transition duration-200 transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
        Xem Danh Sách Yêu Thích
      </button>
    </div>
  );
}

export default QuoteCard;
