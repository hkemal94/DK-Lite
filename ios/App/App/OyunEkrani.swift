import Capacitor

// Oyunun ekranı: Capacitor'ın ekranı ve oyunun kendi iki parçası (Android'de MainActivity.java).
class OyunEkrani: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(MuzikBilgisiPlugin())
        bridge?.registerPluginInstance(TitresimPlugin())
        #if targetEnvironment(simulator)
        DenemeKapisi.ac(self)
        #endif
    }
}
