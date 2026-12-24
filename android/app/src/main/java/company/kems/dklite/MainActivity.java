package company.kems.dklite;

import android.os.Bundle;
import androidx.activity.OnBackPressedCallback;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

// Oyun tam ekran açılır: üstteki durum çubuğu ve alttaki gezinme çubuğu gizlenir.
// Oyuncu kenardan kaydırınca çubuklar kısa süre görünür, sonra yine gizlenir
// (oyun sırasında dokunuşla açılmaz).
public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(MuzikBilgisiPlugin.class); // super.onCreate'ten önce: köprü orada kurulur
        super.onCreate(savedInstanceState);
        // Telefonun kendi "yazı boyutu" ayarı oyunun yazılarını büyütmesin: tarayıcı bu ayarı bütün yazılara uygular, %130'da
        // duraklatma penceresinin başlığı ekrandan taşar. Büyük yazı isteyen için Ayarlar → Görünüm → Yazı boyu var.
        getBridge().getWebView().getSettings().setTextZoom(100);
        cubuklariGizle();
        geriTusunuOyunaVer();
    }

    // Geri tuşu doğrudan oyuna haber verilir (src/oyun.ts → geriTusuKur; tasarım belgesi 1.24). Capacitor'ın "backButton"
    // dinleyicisi kullanılmaz: sayfa açılırken Capacitor bütün dinleyicileri siler (Bridge.reset); oyun ondan önce kaydolduysa
    // geri tuşu o açılışta hiç çalışmazdı. En son eklenen geri çağrısı önce gelir, Capacitor'ınki çalışmaz.
    private void geriTusunuOyunaVer() {
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                getBridge().getWebView().evaluateJavascript("window.dispatchEvent(new Event('telefonGeri'))", null);
            }
        });
    }

    @Override
    public void onWindowFocusChanged(boolean odakta) {
        super.onWindowFocusChanged(odakta);
        if (odakta) cubuklariGizle();
    }

    private void cubuklariGizle() {
        WindowInsetsControllerCompat denetleyici =
            WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        denetleyici.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        denetleyici.hide(WindowInsetsCompat.Type.systemBars());
    }
}
