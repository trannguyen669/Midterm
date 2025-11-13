# 🔨 Hướng dẫn Build APK cho LDPlayer

## Phương án 1: Dùng Android Studio (Khuyến nghị)

### Bước 1: Cài Android Studio
1. Download: https://developer.android.com/studio
2. Cài đặt bình thường (Next → Next → Install)
3. Lần đầu mở sẽ tự động cài Android SDK

### Bước 2: Mở project trong Android Studio
```powershell
# Chạy lệnh này trong terminal:
npx cap open android
```

### Bước 3: Build APK
1. Trong Android Studio, chọn menu: **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. Đợi build hoàn thành (3-5 phút lần đầu)
3. Click **locate** trong notification để mở thư mục chứa APK

### Bước 4: File APK sẽ ở:
```
D:\Nam4\DaNenTang\Mid_Term\android\app\build\outputs\apk\debug\app-debug.apk
```

---

## Phương án 2: Dùng Gradle (Không cần Android Studio)

### Bước 1: Cài Java JDK 17
1. Download: https://adoptium.net/temurin/releases/
2. Chọn: **JDK 17 (LTS) → Windows → x64 → .msi**
3. Cài đặt và nhớ đường dẫn (VD: `C:\Program Files\Eclipse Adoptium\jdk-17.0.9.9-hotspot`)

### Bước 2: Set biến môi trường JAVA_HOME
```powershell
# Chạy trong PowerShell (thay đường dẫn cho đúng):
[System.Environment]::SetEnvironmentVariable('JAVA_HOME', 'C:\Program Files\Eclipse Adoptium\jdk-17.0.9.9-hotspot', 'User')
$env:JAVA_HOME = 'C:\Program Files\Eclipse Adoptium\jdk-17.0.9.9-hotspot'
```

### Bước 3: Build APK bằng Gradle
```powershell
# Di chuyển vào thư mục android:
cd android

# Build APK:
.\gradlew.bat assembleDebug

# Quay lại thư mục gốc:
cd ..
```

### Bước 4: File APK sẽ ở:
```
D:\Nam4\DaNenTang\Mid_Term\android\app\build\outputs\apk\debug\app-debug.apk
```

---

## 📱 Cài APK vào LDPlayer

### Cách 1: Kéo thả (Đơn giản nhất)
1. Mở LDPlayer
2. Kéo file `app-debug.apk` vào cửa sổ LDPlayer
3. Đợi cài đặt xong
4. Tìm app **Daily Quotes** trong menu

### Cách 2: Dùng ADB
```powershell
# Tìm đường dẫn ADB của LDPlayer:
cd "C:\LDPlayer\LDPlayer9"  # Hoặc LDPlayer4

# Cài APK:
.\adb.exe install "D:\Nam4\DaNenTang\Mid_Term\android\app\build\outputs\apk\debug\app-debug.apk"
```

### Cách 3: Shared Folder
1. Mở LDPlayer → Settings → Shared folders
2. Add thư mục: `D:\Nam4\DaNenTang\Mid_Term\android\app\build\outputs\apk\debug`
3. Trong LDPlayer mở File Manager → tìm APK → cài đặt

---

## ✅ Kiểm tra app hoạt động

1. Mở app **Daily Quotes**
2. Kiểm tra:
   - ✅ Hiển thị quote ngẫu nhiên
   - ✅ Nhấn "Quote Mới" → Đổi quote
   - ✅ Nhấn "❤️ Yêu Thích" → Lưu quote
   - ✅ Nhấn "⭐ Danh Sách Yêu Thích" → Xem danh sách
   - ✅ Trong danh sách: Nhấn "🗑️" → Xóa quote

---

## 📸 Chụp Screenshots (BẮT BUỘC)

### Screenshot 1: Màn hình chính
1. Mở app → màn hình hiển thị quote
2. Chụp ảnh (trong LDPlayer: Ctrl + 0)
3. Lưu vào: `screenshots/main-screen.png`

### Screenshot 2: Màn hình yêu thích
1. Thêm vài quote vào yêu thích
2. Mở "Danh Sách Yêu Thích"
3. Chụp ảnh
4. Lưu vào: `screenshots/favorites-screen.png`

---

## 🐛 Troubleshooting

### Lỗi: JAVA_HOME not set
```powershell
# Kiểm tra Java:
java -version

# Set JAVA_HOME:
[System.Environment]::SetEnvironmentVariable('JAVA_HOME', 'C:\Program Files\Eclipse Adoptium\jdk-17.0.9.9-hotspot', 'User')
```

### Lỗi: gradlew.bat không chạy
```powershell
# Tải lại Gradle wrapper:
cd android
.\gradlew.bat --version
```

### App không hiển thị quotes
- Kiểm tra internet trong LDPlayer
- API cần kết nối: https://dummyjson.com/quotes

### App crash khi mở
- Xóa app trong LDPlayer
- Build lại APK mới
- Cài lại

---

## 📝 Checklist trước khi nộp bài

- [ ] APK build thành công
- [ ] App chạy được trên LDPlayer
- [ ] Tất cả chức năng hoạt động
- [ ] Đã chụp 2 screenshots
- [ ] Screenshots lưu trong thư mục `screenshots/`
- [ ] Đã điền thông tin sinh viên vào README.md
- [ ] Đã kiểm tra GRADING.md (100/100 điểm)
