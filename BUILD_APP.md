# Hướng dẫn build app iOS & Android

## Cách 1: PWA (Đơn giản nhất - không cần App Store)
Sau khi deploy lên Vercel, người dùng chỉ cần:
- Android: Mở Chrome → ixayvn.com → menu ⋮ → "Thêm vào màn hình chính"
- iOS:     Mở Safari → ixayvn.com → Share 📤 → "Thêm vào màn hình chính"

## Cách 2: Android APK với Capacitor

### Yêu cầu:
- Node.js 18+
- Android Studio (tải tại developer.android.com/studio)
- Java JDK 17

### Các bước:

```bash
# 1. Cài Capacitor
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android @capacitor/ios
npm install @capacitor/splash-screen @capacitor/status-bar

# 2. Build Next.js ra static
npx next build

# 3. Khởi tạo Capacitor
npx cap init "iXây" "vn.ixay.dutoan" --web-dir=out

# 4. Thêm Android
npx cap add android

# 5. Sync code vào Android
npx cap sync android

# 6. Mở Android Studio
npx cap open android
# → Android Studio → Build → Generate Signed Bundle/APK
```

### Ký APK để đưa lên Google Play:
```bash
# Tạo keystore (làm 1 lần)
keytool -genkey -v -keystore ixay-release.jks \
  -alias ixay -keyalg RSA -keysize 2048 -validity 10000

# Build release APK
cd android
./gradlew assembleRelease
# APK tại: android/app/build/outputs/apk/release/
```

## Cách 3: iOS App (cần Mac + Apple Developer $99/năm)

```bash
npx cap add ios
npx cap sync ios
npx cap open ios
# → Xcode → Product → Archive → Distribute App
```

## Chi phí đưa lên App Store:

| Store | Phí | Thời gian review |
|-------|-----|-----------------|
| Google Play | $25 (1 lần) | 3-7 ngày |
| Apple App Store | $99/năm | 1-3 ngày |
| PWA (tự host) | $0 | Ngay lập tức |

## Khuyến nghị giai đoạn đầu:
1. Dùng PWA trước - free, deploy ngay
2. Khi > 500 user/tháng → làm Android APK
3. Khi > 2000 user/tháng → làm iOS App
