# 📱 Daily Quotes - Ứng dụng Danh ngôn Hàng ngày

Ứng dụng mobile hiển thị danh ngôn (quotes) ngẫu nhiên với khả năng lưu trữ các quotes yêu thích.

## 👨‍🎓 Thông tin sinh viên

- **Họ và tên**: [Họ tên của bạn]
- **MSSV**: [Mã số sinh viên]
- **Lớp**: [Mã lớp]

## 🎯 Mô tả dự án

Ứng dụng Daily Quotes được phát triển với 2 màn hình chính:

### 1. Màn hình chính - Hiển thị Quote
- Hiển thị danh ngôn (quote) ngẫu nhiên
- Nút "Quote Mới" để tải danh ngôn khác
- Nút "❤️ Yêu Thích" để lưu quote vào danh sách yêu thích
- Giao diện đẹp mắt với gradient màu sắc

### 2. Màn hình yêu thích - Danh sách Quote đã lưu
- Hiển thị tất cả các danh ngôn đã được đánh dấu yêu thích
- Có thể xóa quote khỏi danh sách yêu thích
- Đếm số lượng quotes đã lưu

## 🚀 Công nghệ sử dụng

- **React 18** - Thư viện UI
- **Vite** - Build tool hiện đại và nhanh
- **TailwindCSS** - Framework CSS tiện ích
- **Capacitor 6** - Framework để xây dựng ứng dụng mobile cross-platform
- **Capacitor Preferences** - Plugin lưu trữ dữ liệu local
- **Quotable API** - API công khai lấy quotes ngẫu nhiên

## 📋 Yêu cầu kỹ thuật đã thực hiện

### ✅ Capacitor & Plugin Storage (10 điểm)
- Sử dụng `@capacitor/preferences` để lưu trữ danh sách yêu thích
- Dữ liệu được lưu persistent trên thiết bị

### ✅ Giao diện (20 điểm)
- Thiết kế UI đẹp mắt, bố cục rõ ràng
- Sử dụng TailwindCSS cho styling
- Responsive design, hoạt động tốt trên mọi kích thước màn hình
- Hiệu ứng transition và animation mượt mà

### ✅ Chức năng chính (30 điểm)
- Hiển thị quote ngẫu nhiên từ API
- Lưu trữ quotes yêu thích vào local storage
- Xem danh sách quotes đã lưu
- Xóa quotes khỏi danh sách yêu thích
- Kiểm tra trạng thái yêu thích của quote

### ✅ Plugin Capacitor (10 điểm)
- Tích hợp và sử dụng `@capacitor/preferences`
- Xử lý lưu trữ dữ liệu hoàn toàn bất đồng bộ

### ✅ Mã nguồn & README (10 điểm)
- Code có cấu trúc rõ ràng, dễ đọc
- Tách biệt concerns: components, services
- README đầy đủ hướng dẫn

## 📁 Cấu trúc dự án

```
src/
├── components/
│   ├── QuoteCard.jsx        # Màn hình chính - Hiển thị quote
│   └── FavoritesList.jsx    # Màn hình danh sách yêu thích
├── services/
│   ├── quoteService.js      # Service lấy quotes từ API
│   └── storageService.js    # Service quản lý storage
├── App.jsx                  # Component chính, điều hướng giữa 2 màn hình
├── main.jsx                 # Entry point
└── index.css                # TailwindCSS styles
```

## 🛠️ Cài đặt và chạy dự án

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Chạy trên web browser
```bash
npm run dev
```
Mở trình duyệt tại: http://localhost:3000

### 3. Build cho production
```bash
npm run build
```

### 4. Chạy trên Android

#### Bước 1: Build web app
```bash
npm run build
```

#### Bước 2: Thêm platform Android
```bash
npx cap add android
```

#### Bước 3: Sync code với Android
```bash
npx cap sync android
```

#### Bước 4: Mở Android Studio
```bash
npx cap open android
```

Sau đó build và run app từ Android Studio

### 5. Chạy trên iOS (chỉ trên macOS)

#### Bước 1: Build web app
```bash
npm run build
```

#### Bước 2: Thêm platform iOS
```bash
npx cap add ios
```

#### Bước 3: Sync code với iOS
```bash
npx cap sync ios
```

#### Bước 4: Mở Xcode
```bash
npx cap open ios
```

Sau đó build và run app từ Xcode

## 🎨 Tính năng nổi bật

### 🌟 Giao diện đẹp mắt
- Gradient backgrounds với màu sắc hài hòa
- Card design hiện đại với shadow và rounded corners
- Animations mượt mà khi tương tác
- Icons SVG tinh tế

### ⚡ Hiệu năng cao
- Fetch API bất đồng bộ
- Loading states rõ ràng
- Fallback quotes khi API lỗi
- Tối ưu re-render với React hooks

### 💾 Lưu trữ tin cậy
- Sử dụng Capacitor Preferences API
- Dữ liệu persistent trên thiết bị
- Không mất dữ liệu khi tắt app

### 📱 Cross-platform
- Code một lần, chạy mọi nơi
- Web, Android, iOS từ cùng một codebase
- Native performance với Capacitor

## 🔌 API sử dụng

**Quotable API**: https://api.quotable.io/random
- API công khai, miễn phí
- Trả về quotes ngẫu nhiên
- Bao gồm nội dung quote và tác giả

## 📝 Ghi chú

### Yêu cầu hệ thống
- Node.js (khuyến nghị phiên bản LTS 18+)
- npm hoặc yarn
- Android Studio (cho Android development)
- Xcode (cho iOS development - chỉ trên macOS)

### Kiểm tra trên thiết bị thật
- Ứng dụng sử dụng Capacitor Preferences hoạt động tốt nhất trên thiết bị thật
- Emulator/Simulator cũng hỗ trợ đầy đủ tính năng

## 🔗 Tài liệu tham khảo

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Capacitor Preferences Plugin](https://capacitorjs.com/docs/apis/preferences)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [Quotable API](https://github.com/lukePeavey/quotable)

## 📸 Screenshots

### Màn hình chính
![Main Screen](./screenshots/main-screen.png)

### Màn hình yêu thích
![Favorites Screen](./screenshots/favorites-screen.png)

---

**Phát triển bởi**: [Tên của bạn] - [MSSV]  
**Ngày hoàn thành**: Tháng 11, 2025
