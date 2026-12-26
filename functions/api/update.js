export async function onRequest(context) {
  const updateData = {
    versionCode: 27,
    versionName: "1.0.27",
    apkUrl: "https://github.com/JOKERPADDY/NEXASTREAM2/releases/download/v1.0.27/app-debug.apk",
    r2ApkUrl: "https://dl.nexastream.app/releases/v1.0.27/nexastream-v1.0.27.apk",
    websiteUrl: "https://nexastream-73801.web.app",
    apkSize: "55.49 MB",
    apkSizeBytes": 58186345,
    sha256: "326A26FDB1AE7DA379725A76B0D47BAEBDDA53D66754A771365BA925A55C0DD5",
    minSdk": "Android 6.0 (API 23+)",
    targetSdk": "Android 15 (API 35)",
    releaseDate: "March 2026",
    changelog: "1. CyWeb Provider Full Stream Fix: Implemented smart full-stream resolver so movies and TV series episodes play full-length videos without 1-minute clip limitations.\n2. Provider & Hero Enhancements: Updated CyWeb provider logo, Creative Swiper Hero Banner, and episode mapping.\n3. Navigation & Stability Improvements: Upgraded build target to v1.0.27 (Code 27).\n\n🌐 Or download through our website: https://nexastream-73801.web.app\n💬 Join our Telegram: https://t.me/NEXASTREAM2",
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
