import Network
import XCTest

// Açılış denemesinin parmağı (araclar/ios/ortak.mjs): bilgisayardaki betiğin istediği dokunuşu, ana ekrana dönmeyi ve ekran
// çevirmeyi Apple'ın kendi deneme aracıyla (XCUITest) yapar. Kendisi hiçbir şeye karar vermez; "son" gelene kadar bekler.
// Bütün oyunlarda aynıdır. Yalnız simülatörde çalışır, uygulamanın içine girmez.
final class Surucu: XCTestCase {
    private var bitti = false
    private var hatalar: [String] = []

    // XCUITest'in kendi hatası denemeyi yarıda kesmez; betiğe cevap olarak gider, kararı betik verir.
    override func record(_ issue: XCTIssue) { hatalar.append(issue.compactDescription) }

    func testSur() throws {
        continueAfterFailure = true
        let oyun = XCUIApplication()
        let ayar = NWParameters.tcp
        ayar.requiredInterfaceType = .loopback
        ayar.allowLocalEndpointReuse = true
        let dinleyen = try NWListener(using: ayar, on: 9334)
        dinleyen.newConnectionHandler = { b in
            b.start(queue: .main)
            b.receive(minimumIncompleteLength: 1, maximumLength: 1 << 16) { veri, _, _, _ in
                let yol = String(data: veri ?? Data(), encoding: .utf8)?.split(separator: " ").dropFirst().first.map(String.init) ?? "/"
                self.hatalar = []
                var cevap = self.yap(yol, oyun)
                if !self.hatalar.isEmpty { cevap["hata"] = self.hatalar.joined(separator: " | ") }
                let j = (try? JSONSerialization.data(withJSONObject: cevap)) ?? Data()
                let ust = "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: \(j.count)\r\nConnection: close\r\n\r\n"
                b.send(content: Data(ust.utf8) + j, completion: .contentProcessed { _ in b.cancel() })
            }
        }
        dinleyen.start(queue: .main)
        while !bitti { RunLoop.main.run(until: Date(timeIntervalSinceNow: 0.2)) }
        dinleyen.cancel()
    }

    private func yap(_ yol: String, _ oyun: XCUIApplication) -> [String: Any] {
        let p = URLComponents(string: yol)
        func deger(_ ad: String) -> String { p?.queryItems?.first { $0.name == ad }?.value ?? "" }
        switch p?.path {
        case "/hazir": return ["tamam": true]
        case "/dokun": // nokta: sayfadaki piksel, ekranın sol üstünden
            oyun.coordinate(withNormalizedOffset: .zero)
                .withOffset(CGVector(dx: Double(deger("x")) ?? 0, dy: Double(deger("y")) ?? 0)).tap()
        case "/dugme": // yazısı ya da adı bu olan düğme (reklamın kapatma düğmesi)
            let d = oyun.buttons.matching(NSPredicate(format: "label ==[c] %@ OR identifier ==[c] %@", deger("ad"), deger("ad"))).firstMatch
            guard d.exists else { return ["var": false] }
            if d.isHittable { d.tap() } else { d.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap() }
            return ["var": true]
        case "/ana": XCUIDevice.shared.press(.home)
        case "/don": oyun.activate()
        case "/cevir": XCUIDevice.shared.orientation = deger("yon") == "yan" ? .landscapeLeft : .portrait
        case "/agac": return ["agac": oyun.debugDescription]
        case "/uyari": // iPhone'un kendi penceresi (izin sorusu gibi) çıktıysa yazısı
            let u = XCUIApplication(bundleIdentifier: "com.apple.springboard").alerts.firstMatch
            return ["uyari": u.exists ? u.label : ""]
        case "/son": bitti = true
        default: return ["hata": "bilinmeyen istek \(yol)"]
        }
        return ["tamam": true]
    }
}
