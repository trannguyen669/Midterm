// Quote API Service - Sử dụng API công khai DummyJSON
// DummyJSON Quotes API: https://dummyjson.com/quotes (Free, No CORS, 1454 quotes)

/**
 * Lấy quote ngẫu nhiên từ DummyJSON API (1454 quotes)
 * API hoàn toàn miễn phí, không CORS, không cần API key
 * @returns {Promise<Object>} Quote object với id, text, author
 */
export const getRandomQuote = async () => {
  console.log('🔄 Đang gọi DummyJSON API để lấy quote mới...');
  
  try {
    // Random ID từ 1 đến 1454
    const randomId = Math.floor(Math.random() * 1454) + 1;
    const response = await fetch(`https://dummyjson.com/quotes/${randomId}`);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('✅ DummyJSON API trả về quote thành công:', data.author);
    
    return {
      id: `quote-${data.id}`,
      text: data.quote,
      author: data.author
    };
  } catch (error) {
    console.error('❌ LỖI API:', error.message);
    console.warn('⚠️ Sử dụng fallback quotes cục bộ');
    return getFallbackQuote();
  }
};

// Dữ liệu danh ngôn cục bộ (backup) - Sử dụng khi API không khả dụng
const fallbackQuotes = [
  {
    id: 'local-1',
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs'
  },
  {
    id: 'local-2',
    text: 'Innovation distinguishes between a leader and a follower.',
    author: 'Steve Jobs'
  },
  {
    id: 'local-3',
    text: 'Life is what happens when you\'re busy making other plans.',
    author: 'John Lennon'
  },
  {
    id: 'local-4',
    text: 'The future belongs to those who believe in the beauty of their dreams.',
    author: 'Eleanor Roosevelt'
  },
  {
    id: 'local-5',
    text: 'It is during our darkest moments that we must focus to see the light.',
    author: 'Aristotle'
  },
  {
    id: 'local-6',
    text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.',
    author: 'Winston Churchill'
  },
  {
    id: 'local-7',
    text: 'Believe you can and you\'re halfway there.',
    author: 'Theodore Roosevelt'
  },
  {
    id: 'local-8',
    text: 'The best time to plant a tree was 20 years ago. The second best time is now.',
    author: 'Chinese Proverb'
  }
];

/**
 * Lấy quote ngẫu nhiên từ mảng cục bộ (fallback)
 * Chỉ được gọi khi API không khả dụng
 * @returns {Object} Quote object từ dữ liệu local
 */
const getFallbackQuote = () => {
  const randomIndex = Math.floor(Math.random() * fallbackQuotes.length);
  const quote = fallbackQuotes[randomIndex];
  console.log('💾 Sử dụng fallback quote:', quote.author);
  return quote;
};
