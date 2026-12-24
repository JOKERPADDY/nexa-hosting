export async function onRequest(context) {
  const updateData = {
    versionCode: 26,
    versionName: "1.0.26",
    apkUrl: "https://github.com/JOKERPADDY/NEXASTREAM2/releases/download/v1.0.26/app-debug.apk",
    r2ApkUrl: "https://dl.nexastream.app/releases/v1.0.26/nexastream-v1.0.26.apk",
    websiteUrl: "https://nexastream-73801.web.app",
    apkSize: "55.49 MB",
    apkSizeBytes": 58187592,
    sha256: "534D079EA10CE0ED8EAC185097DCF96084F7F018B7BA34D386F01741155EF714",
    minSdk: "Android 6.0 (API 23+)",
    targetSdk: "Android 15 (API 35)",
    releaseDate: "March 2026",
    changelog: "1. Kingstone Movies Provider: Added full integration for Kingstone Movies with Home categories, Movies, TV Series, Search, and direct MP4 playback.\n2. Home UI Enhancements: Added Creative Swiper Hero Banner, New Releases, and Trending Now categories.\n3. Navigation & Stability Improvements: Upgraded build target to v1.0.26 (Code 26).\n\n🌐 Or download through our website: https://nexastream-73801.web.app\n💬 Join our Telegram: https://t.me/NEXASTREAM2",
    forceUpdate: false,
    supportTelegramUrl": "https://t.me/NEXASTREAM2"
  };

  return new Response(JSON.stringify(updateData, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
