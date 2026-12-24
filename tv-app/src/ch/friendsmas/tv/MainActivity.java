package ch.friendsmas.tv;

import android.app.Activity;
import android.content.Intent;
import android.webkit.JavascriptInterface;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** Friendsmas auf dem Fernseher: zeigt tv.html im Vollbild, Bildschirm bleibt an. */
public class MainActivity extends Activity {
  private WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON | WindowManager.LayoutParams.FLAG_FULLSCREEN);
    web = new WebView(this);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setCacheMode(WebSettings.LOAD_NO_CACHE);
    web.setWebViewClient(new WebViewClient());
    web.setWebChromeClient(new WebChromeClient());
    web.setBackgroundColor(0xFF173A30);
    web.addJavascriptInterface(new Bruecke(), "FMApp");   // tv.html: FMApp.spotifyOeffnen()
    setContentView(web);
    vollbild();
    web.setFocusable(true);
    web.requestFocus();
    web.loadUrl(Adresse.URL);   // Adresse.java entsteht beim Bauen (enthält den Quiz-Code, nicht im Repo)
  }

  /** Aus der Seite aufrufbar: Spotify-App auf dem Fernseher öffnen (Zurück-Taste führt wieder zu Friendsmas). */
  private class Bruecke {
    @JavascriptInterface public boolean spotifyOeffnen() {
      final Intent i = getPackageManager().getLeanbackLaunchIntentForPackage("com.spotify.tv.android") != null
          ? getPackageManager().getLeanbackLaunchIntentForPackage("com.spotify.tv.android")
          : getPackageManager().getLaunchIntentForPackage("com.spotify.tv.android");
      if (i == null) return false;
      runOnUiThread(new Runnable() { @Override public void run() { startActivity(i); } });
      return true;
    }
  }

  private void vollbild() {
    web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
  }

  /** Zurück-Taste: erst schliesst die Seite eine offene Kachel (fmZurueck), sonst wird die App verlassen. */
  @Override public void onBackPressed() {
    web.evaluateJavascript("window.fmZurueck ? String(fmZurueck()) : 'false'", new ValueCallback<String>() {
      @Override public void onReceiveValue(String v) { if (v == null || !v.contains("true")) finish(); }
    });
  }

  @Override protected void onResume() { super.onResume(); web.onResume(); vollbild(); }
  @Override protected void onPause() { web.onPause(); super.onPause(); }
}
