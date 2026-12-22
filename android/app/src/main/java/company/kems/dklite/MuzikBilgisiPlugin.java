package company.kems.dklite;

import android.content.Context;
import android.media.AudioManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// Telefonda şu an müzik çalıyor mu (src/baskaMuzik.ts). Yalnız sorar: izin istemez, öbür uygulamanın sesine dokunmaz,
// hangi uygulama ya da şarkı olduğunu bilmez.
@CapacitorPlugin(name = "MuzikBilgisi")
public class MuzikBilgisiPlugin extends Plugin {

    @PluginMethod
    public void caliyorMu(PluginCall call) {
        AudioManager ses = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        JSObject sonuc = new JSObject();
        sonuc.put("caliyor", ses != null && ses.isMusicActive());
        call.resolve(sonuc);
    }
}
