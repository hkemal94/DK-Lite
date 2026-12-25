// Açılış denemesinin gözü (araclar/ios/ortak.mjs): bilgisayardaki betik oyunun sayfasını bu kapıdan okur, dokunuşları
// parmak gibi ayrı bir araç yapar (Deneme/Surucu.swift). Yalnız simülatör derlemesinde vardır; telefona giden pakete hiç
// girmez (araclar/ios/paket-denetimi.mjs bakar). Android'deki karşılığı emülatörün tarayıcı geliştirici kapısıdır.
#if targetEnvironment(simulator)
import Capacitor
import Network
import WebKit

enum DenemeKapisi {
    private static var dinleyen: NWListener?

    static func ac(_ ekran: CAPBridgeViewController) {
        let ayar = NWParameters.tcp
        ayar.requiredInterfaceType = .loopback
        ayar.allowLocalEndpointReuse = true
        guard let d = try? NWListener(using: ayar, on: 9333) else { return }
        d.newConnectionHandler = { [weak ekran] b in
            b.start(queue: .main)
            oku(b, Data()) { govde, cevap in
                guard let sayfa = ekran?.webView else { return cevap(["hata": "sayfa yok"]) }
                if govde == "ust-ekran" { // oyunun üstünde açık ekran (reklam, onay formu)
                    var ust = sayfa.window?.rootViewController ?? anaEkran()
                    while let u = ust?.presentedViewController { ust = u }
                    let ad = ust.map { String(describing: type(of: $0)) } ?? ""
                    return cevap(["deger": ust?.presentingViewController == nil ? "" : ad])
                }
                sayfa.callAsyncJavaScript("return JSON.stringify([await (\(govde))])", in: nil, in: .page) { s in
                    switch s {
                    case .success(let v): cevap(["json": v as? String ?? "[null]"])
                    case .failure(let h): cevap(["hata": (h as NSError).userInfo["WKJavaScriptExceptionMessage"] as? String ?? h.localizedDescription])
                    }
                }
            }
        }
        d.start(queue: .main)
        dinleyen = d
    }

    // Reklam açıkken oyunun sayfası pencereden çıkar; pencereye sahneden ulaşılır.
    private static func anaEkran() -> UIViewController? {
        UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.flatMap(\.windows).first { $0.isKeyWindow }?.rootViewController
    }

    // Tek istek, tek cevap: gövdesi kod olan POST; cevap JSON.
    private static func oku(_ b: NWConnection, _ gelen: Data, _ is_: @escaping (String, @escaping ([String: String]) -> Void) -> Void) {
        b.receive(minimumIncompleteLength: 1, maximumLength: 1 << 20) { veri, _, bitti, hata in
            let hepsi = gelen + (veri ?? Data())
            if let ayrac = hepsi.range(of: Data("\r\n\r\n".utf8)),
               let bas = String(data: hepsi[..<ayrac.lowerBound], encoding: .utf8) {
                let boy = bas.lowercased().components(separatedBy: "content-length: ").dropFirst().first
                    .flatMap { Int($0.prefix { $0.isNumber }) } ?? 0
                let govde = hepsi[ayrac.upperBound...]
                if govde.count >= boy {
                    is_(String(data: govde, encoding: .utf8) ?? "") { sonuc in
                        let j = (try? JSONSerialization.data(withJSONObject: sonuc)) ?? Data()
                        let ust = "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: \(j.count)\r\nConnection: close\r\n\r\n"
                        b.send(content: Data(ust.utf8) + j, completion: .contentProcessed { _ in b.cancel() })
                    }
                    return
                }
            }
            if bitti || hata != nil { b.cancel() } else { oku(b, hepsi, is_) }
        }
    }
}
#endif
