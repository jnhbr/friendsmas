package ch.friendsmas.tv;

import android.app.Activity;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.media.AudioManager;
import android.media.MediaMetadata;
import android.media.session.MediaController;
import android.media.session.MediaSessionManager;
import android.media.session.PlaybackState;
import android.util.Base64;
import android.view.KeyEvent;
import android.webkit.JavascriptInterface;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayOutputStream;
import org.json.JSONObject;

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

    /** Was Spotify auf dieser Box gerade macht. zugriff=false: Titel nicht lesbar, «laeuft» stimmt trotzdem. */
    @JavascriptInterface public String musikStand() {
      JSONObject o = new JSONObject();
      try {
        o.put("laeuft", audio().isMusicActive());
        MediaController c = null;
        try { c = spotify(); o.put("zugriff", true); } catch (SecurityException e) { o.put("zugriff", false); }
        if (c != null) {
          PlaybackState p = c.getPlaybackState();
          int st = p == null ? PlaybackState.STATE_NONE : p.getState();
          o.put("sitzung", true);
          o.put("spielt", st == PlaybackState.STATE_PLAYING || st == PlaybackState.STATE_BUFFERING);
          MediaMetadata m = c.getMetadata();
          if (m != null) {
            String titel = text(m, MediaMetadata.METADATA_KEY_TITLE, MediaMetadata.METADATA_KEY_DISPLAY_TITLE);
            String wer = text(m, MediaMetadata.METADATA_KEY_ARTIST, MediaMetadata.METADATA_KEY_DISPLAY_SUBTITLE);
            o.put("titel", titel); o.put("interpret", wer); o.put("bild", cover(m, titel + "|" + wer));
          }
        }
      } catch (Exception e) { android.util.Log.w("Friendsmas", e); }
      return o.toString();
    }

    /** play, pause, weiter, zurueck: direkt an Spotify auf der Box, sonst als Medientaste. */
    @JavascriptInterface public boolean musikTaste(String a) {
      try {
        MediaController c = null;
        try { c = spotify(); } catch (SecurityException e) { /* kein Zugriff: Medientaste */ }
        if (c != null) {
          MediaController.TransportControls t = c.getTransportControls();
          if ("play".equals(a)) t.play(); else if ("pause".equals(a)) t.pause();
          else if ("weiter".equals(a)) t.skipToNext(); else if ("zurueck".equals(a)) t.skipToPrevious(); else return false;
          return true;
        }
        int k = "play".equals(a) ? KeyEvent.KEYCODE_MEDIA_PLAY : "pause".equals(a) ? KeyEvent.KEYCODE_MEDIA_PAUSE
            : "weiter".equals(a) ? KeyEvent.KEYCODE_MEDIA_NEXT : "zurueck".equals(a) ? KeyEvent.KEYCODE_MEDIA_PREVIOUS : 0;
        if (k == 0) return false;
        audio().dispatchMediaKeyEvent(new KeyEvent(KeyEvent.ACTION_DOWN, k));
        audio().dispatchMediaKeyEvent(new KeyEvent(KeyEvent.ACTION_UP, k));
        return true;
      } catch (Exception e) { android.util.Log.w("Friendsmas", e); return false; }
    }
  }

  private String coverVon = "", coverDaten = "";

  private AudioManager audio() { return (AudioManager) getSystemService(Context.AUDIO_SERVICE); }

  private MediaController spotify() {
    MediaSessionManager m = (MediaSessionManager) getSystemService(Context.MEDIA_SESSION_SERVICE);
    for (MediaController c : m.getActiveSessions(new ComponentName(this, MusikZugriff.class)))
      if (c.getPackageName().startsWith("com.spotify.")) return c;
    return null;
  }

  private static String text(MediaMetadata m, String a, String b) {
    CharSequence t = m.getText(a); if (t == null || t.length() == 0) t = m.getText(b);
    return t == null ? "" : t.toString();
  }

  private String cover(MediaMetadata m, String song) {
    for (String k : new String[] { MediaMetadata.METADATA_KEY_ALBUM_ART_URI, MediaMetadata.METADATA_KEY_ART_URI, MediaMetadata.METADATA_KEY_DISPLAY_ICON_URI }) {
      String u = m.getString(k); if (u == null) continue;
      if (u.startsWith("https://")) return u;
      if (u.startsWith("spotify:image:")) return "https://i.scdn.co/image/" + u.substring(14);
    }
    if (song.equals(coverVon) && !coverDaten.isEmpty()) return coverDaten;
    Bitmap b = m.getBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART);
    if (b == null) b = m.getBitmap(MediaMetadata.METADATA_KEY_ART);
    if (b == null) b = m.getBitmap(MediaMetadata.METADATA_KEY_DISPLAY_ICON);
    if (b == null) return "";
    ByteArrayOutputStream o = new ByteArrayOutputStream();
    Bitmap.createScaledBitmap(b, 240, 240, true).compress(Bitmap.CompressFormat.JPEG, 85, o);
    coverVon = song; coverDaten = "data:image/jpeg;base64," + Base64.encodeToString(o.toByteArray(), Base64.NO_WRAP);
    return coverDaten;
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
