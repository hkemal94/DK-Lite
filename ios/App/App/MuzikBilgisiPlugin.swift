import AVFAudio
import Capacitor

// Telefonda başka bir uygulama müzik çalıyor mu (src/baskaMuzik.ts; Android'de MuzikBilgisiPlugin.java). Yalnız sorar: izin
// istemez, öbür uygulamanın sesine dokunmaz. "isOtherAudioPlaying" yerine bu bilgi okunur: oyunun kendi sesi iPhone'da ayrı
// bir süreçten çıkar ve "başka ses" sayılabilir; bu bilgi yalnız başka uygulamanın müziği çalarken doğrudur.
@objc(MuzikBilgisiPlugin)
class MuzikBilgisiPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "MuzikBilgisiPlugin"
    let jsName = "MuzikBilgisi"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "caliyorMu", returnType: CAPPluginReturnPromise)]

    @objc func caliyorMu(_ call: CAPPluginCall) {
        call.resolve(["caliyor": AVAudioSession.sharedInstance().secondaryAudioShouldBeSilencedHint])
    }
}
