# 📖 Hướng dẫn sử dụng Daily Quotes App

## 🚀 Bắt đầu nhanh

### 1. Cài đặt
```bash
npm install
```

### 2. Chạy ứng dụng
```bash
npm run dev
```

Mở trình duyệt tại: http://localhost:3000

---

## 📱 Hướng dẫn sử dụng

### Màn hình chính - Quote ngẫu nhiên

1. **Xem quote hiện tại**: Quote sẽ tự động hiển thị khi mở app
2. **Lấy quote mới**: Click nút "Quote Mới" để xem quote khác
3. **Lưu quote yêu thích**: Click nút "❤️ Yêu Thích" để lưu quote
4. **Xem danh sách yêu thích**: Click nút "Xem Danh Sách Yêu Thích" ở dưới

### Màn hình yêu thích - Danh sách đã lưu

1. **Xem tất cả quotes đã lưu**: Hiển thị danh sách có đánh số thứ tự
2. **Xóa quote**: Click icon thùng rác để xóa quote khỏi danh sách
3. **Quay lại màn hình chính**: Click nút "Quay Lại" ở trên

---

## 🔧 Lệnh hữu ích

### Development
```bash
# Chạy development server
npm run dev

# Build cho production
npm run build

# Preview production build
npm run preview
```

### Mobile Development

#### Android
```bash
# Build và sync với Android
npm run sync:android

# Mở Android Studio
npx cap open android
```

#### iOS (chỉ trên macOS)
```bash
# Build và sync với iOS
npm run sync:ios

# Mở Xcode
npx cap open ios
```

---

## 🎨 Tính năng

### ✨ Tính năng chính
- ✅ Hiển thị danh ngôn ngẫu nhiên từ API
- ✅ Lưu trữ quotes yêu thích vào local storage
- ✅ Xem danh sách quotes đã lưu
- ✅ Xóa quotes khỏi danh sách yêu thích
- ✅ Giao diện đẹp mắt, responsive
- ✅ Loading states
- ✅ Error handling với fallback quotes

### 🎯 Công nghệ
- React 18 + Hooks
- Vite build tool
- TailwindCSS
- Capacitor 6
- Capacitor Preferences Plugin
- Quotable API

---

## ❓ FAQ - Câu hỏi thường gặp

### Q: Làm sao để thêm quote vào yêu thích?
**A**: Click nút "❤️ Yêu Thích" ở màn hình chính. Nút sẽ chuyển sang màu xám khi đã lưu thành công.

### Q: Tại sao không thêm được quote trùng?
**A**: Mỗi quote chỉ có thể lưu một lần. Nếu quote đã tồn tại trong danh sách, nó sẽ không được thêm lại.

### Q: Dữ liệu yêu thích có bị mất khi tắt app không?
**A**: Không! Dữ liệu được lưu bằng Capacitor Preferences nên sẽ được giữ lại ngay cả khi tắt app.

### Q: Tôi không có internet, app có chạy được không?
**A**: Có! App có fallback quotes sẵn nên vẫn hiển thị được quotes khi offline.

### Q: Làm sao để chạy trên điện thoại thật?
**A**: 
1. Build app: `npm run build`
2. Add platform: `npx cap add android` (hoặc ios)
3. Sync: `npx cap sync`
4. Open IDE: `npx cap open android`
5. Connect điện thoại và run từ Android Studio/Xcode

### Q: Tại sao quote không đổi sau khi click "Quote Mới"?
**A**: API random nên đôi khi có thể trả về cùng quote. Thử click thêm vài lần nữa.

---

## 🐛 Khắc phục sự cố

### Vấn đề: App không chạy được
```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Vấn đề: Không fetch được quote từ API
- Kiểm tra kết nối internet
- App sẽ tự động dùng fallback quotes nếu API lỗi

### Vấn đề: Dữ liệu favorites bị mất
- Kiểm tra console có lỗi không
- Thử clear browser cache (nếu chạy trên web)
- Trên mobile: Uninstall và reinstall app

### Vấn đề: TailwindCSS không hoạt động
```bash
# Rebuild
npm run build
npm run dev
```

### Vấn đề: Capacitor sync lỗi
```bash
# Xóa platform và add lại
rm -rf android ios
npx cap add android
npm run sync:android
```

---

## 📞 Hỗ trợ

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra console log (F12)
2. Đọc error message
3. Tham khảo documentation:
   - [React Docs](https://react.dev)
   - [Capacitor Docs](https://capacitorjs.com)
   - [TailwindCSS Docs](https://tailwindcss.com)

---

## 🎓 Thông tin thêm

### API sử dụng
- **Quotable API**: https://api.quotable.io/random
- Free, không cần API key
- Rate limit: 180 requests/phút

### Browser support
- Chrome/Edge (khuyến nghị)
- Firefox
- Safari
- Mobile browsers

### Yêu cầu hệ thống
- Node.js 18+ (LTS)
- npm 9+
- Android Studio (cho Android dev)
- Xcode (cho iOS dev - macOS only)

---

**Chúc bạn sử dụng app vui vẻ! ✨**
