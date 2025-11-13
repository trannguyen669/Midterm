# Sau khi cài JDK 17, chạy các lệnh sau:

# 1. Set JAVA_HOME (thay đường dẫn cho đúng với máy bạn)
[System.Environment]::SetEnvironmentVariable('JAVA_HOME', 'C:\Program Files\Eclipse Adoptium\jdk-17.0.9.9-hotspot', 'User')
$env:JAVA_HOME = 'C:\Program Files\Eclipse Adoptium\jdk-17.0.9.9-hotspot'

# 2. Kiểm tra Java version
java -version

# 3. Build APK
cd android
.\gradlew.bat assembleDebug
cd ..

# APK sẽ ở: android\app\build\outputs\apk\debug\app-debug.apk
