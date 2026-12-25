import AVFAudio
import Capacitor
import GoogleMobileAds
import UIKit

class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Oyunun sesi telefonun sessiz anahtarına uyar ve oyuncunun dinlediği müziği kesmez, onunla birlikte çalar. Sayfanın
        // kendi sesi de aynı türü ister (src/ses.ts → audioSession "ambient"). Reklam kütüphanesi bu ayarı değiştirmesin.
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
        MobileAds.shared.audioVideoManager.isAudioSessionApplicationManaged = true
        // Kişiselleştirme yok: Google'ın oyuncuyu bu uygulamada tanımak için tuttuğu yayıncı kimliği de kapalı.
        MobileAds.shared.requestConfiguration.setPublisherFirstPartyIDEnabled(false)
        return true
    }

    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: nil, sessionRole: connectingSceneSession.role)
        configuration.delegateClass = SceneDelegate.self
        return configuration
    }

    func application(
        _ application: UIApplication,
        supportedInterfaceOrientationsFor window: UIWindow?
    ) -> UIInterfaceOrientationMask {
        ApplicationDelegateProxy.shared.application(application, supportedInterfaceOrientationsFor: window)
    }
}
