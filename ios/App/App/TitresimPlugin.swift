import Capacitor
import CoreHaptics

// iPhone'un içindeki tarayıcıda titreşim (navigator.vibrate) yok; oyun deseni buraya verir (src/ses.ts → titret).
// Desen Android'dekiyle aynı: titreşim, ara, titreşim … (milisaniye). Titreşimi olmayan cihazda sessizce geçilir.
@objc(TitresimPlugin)
class TitresimPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "TitresimPlugin"
    let jsName = "Titresim"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "cal", returnType: CAPPluginReturnPromise)]

    // DENEME: gerçek iPhone'da elle duyulup onaylanmadı (0–1 arası).
    private static let guc: Float = 0.7
    private static let keskinlik: Float = 0.5

    private var motor: CHHapticEngine?

    @objc func cal(_ call: CAPPluginCall) {
        let desen = (call.getArray("desen") ?? []).compactMap { ($0 as? NSNumber)?.doubleValue }
        DispatchQueue.main.async {
            self.titret(desen)
            call.resolve()
        }
    }

    private func titret(_ desen: [Double]) {
        guard CHHapticEngine.capabilitiesForHardware().supportsHaptics else { return }
        do {
            if motor == nil {
                let yeni = try CHHapticEngine()
                yeni.playsHapticsOnly = true // ses oturumuna dokunmasın, çalan müzik kesilmesin
                yeni.isAutoShutdownEnabled = true
                yeni.resetHandler = { [weak self] in DispatchQueue.main.async { self?.motor = nil } }
                motor = yeni
            }
            var an = 0.0
            var olaylar: [CHHapticEvent] = []
            for (sira, ms) in desen.enumerated() {
                if sira % 2 == 0 {
                    olaylar.append(CHHapticEvent(
                        eventType: .hapticContinuous,
                        parameters: [
                            CHHapticEventParameter(parameterID: .hapticIntensity, value: Self.guc),
                            CHHapticEventParameter(parameterID: .hapticSharpness, value: Self.keskinlik)
                        ],
                        relativeTime: an,
                        duration: ms / 1000
                    ))
                }
                an += ms / 1000
            }
            guard !olaylar.isEmpty else { return }
            try motor?.start()
            try motor?.makePlayer(with: CHHapticPattern(events: olaylar, parameters: [])).start(atTime: CHHapticTimeImmediate)
        } catch {
            motor = nil // çalınamadı; oyun titreşimsiz sürer
        }
    }
}
