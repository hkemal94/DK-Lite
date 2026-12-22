package company.kems.dklite;

import android.os.Bundle;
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
        cubuklariGizle();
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
