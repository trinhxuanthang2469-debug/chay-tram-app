mkdir -p anh-thu; adb logcat -c
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell pm grant vn.chaytramykhoa.app android.permission.POST_NOTIFICATIONS || true
adb shell am start -n vn.chaytramykhoa.app/.MainActivity
t=0; for d in 8 18 14 14 14 14 14 14 12; do sleep $d; t=$((t+1)); adb exec-out screencap -p > anh-thu/a$t.png; done
adb logcat -d | grep -iE "Capacitor|chromium|AdMob|Ads|FATAL|AndroidRuntime" | tail -150 > anh-thu/nhat-ky.txt
