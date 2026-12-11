const apkUrl = "https://raw.githubusercontent.com/elprottoy-dev/Clima/93792a622ecdd9bf2ae216513d18faabc1765b7c/public/downloads/CliMa-v18-signed.apk";

export async function GET() {
  try {
    const apk = await fetch(apkUrl, { cache: "no-store" });
    if (apk.ok && apk.body) {
      return new Response(apk.body, {
        headers: {
          "Content-Type": "application/vnd.android.package-archive",
          "Content-Disposition": 'attachment; filename="CliMa-v18-signed.apk"',
          "Cache-Control": "public, max-age=3600, s-maxage=86400",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }
  } catch {
    // An unavailable upstream should surface as a download error.
  }

  return new Response("The CliMa download is temporarily unavailable.", { status: 502 });
}
