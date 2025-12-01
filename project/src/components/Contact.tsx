import { Phone, MapPin, Clock, Package } from "lucide-react";

export default function Contact() {
  return (
    <section id="kontakt" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Kontaktujte nás
          </h2>
          <div className="h-1 w-24 bg-blue-600 mx-auto mb-4 rounded-full"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-2">
            Najrýchlejšie nás zastihnete cez <strong>WhatsApp</strong> alebo <strong>Facebook</strong>.
          </p>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
         </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6 flex justify-center items-center">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200 w-full max-w-md mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Kontaktné údaje</h3>
              <div className="space-y-4">
                {/* Telefón */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Telefón</h4>
                    <a href="tel:0949344600" className="text-blue-600 hover:text-blue-700 font-medium text-lg">
                      0949 344 600
                    </a>
                  </div>
                </div>

                {/* Adresa */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Adresa</h4>
                    <p className="text-gray-700">
                      <strong>Fixanto Trenčín</strong><br />
                      Servis, výkup, predaj mobilov<br />
                      Dolná Súča 877<br />
                      913 32 Dolná Súča
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      (15 min. od centra Trenčína)
                    </p>
                  </div>
                </div>

                {/* Otváracie hodiny */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Otváracie hodiny</h4>
                    <p className="text-gray-700">
                      <strong>Online:</strong> 24/7 (WhatsApp, Facebook)
                    </p>
                  </div>
                </div>

                {/* Vyzdvihnutie */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Vyzdvihnutie a doručenie</h4>
                    <p className="text-gray-700">
                      Trenčín a okolie
                    </p>
                    <p className="font-semibold text-green-600 text-lg">+15€</p>
                  </div>
                </div>
              </div>

              {/* CTA tlačidlá */}
              <div className="mt-8 pt-6 border-t-2 border-blue-200 space-y-3">
                <a
                  href="tel:0949344600"
                  className="block w-full bg-blue-600 text-white text-center px-6 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-blue-700 transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  📞 Zavolať teraz
                </a>
                <a
                  href="https://wa.me/421949344600"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-green-500 text-white text-center px-6 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-green-600 transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Mapa */}
          <div className="rounded-xl overflow-hidden shadow-lg border-2 border-gray-200 bg-gray-100 flex flex-col justify-center items-center max-w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d814.4168122230353!2d18.02851766968206!3d48.957703778799996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47149f2d2c46f0b3%3A0xa1aedf06402b0fc4!2zRml4YW50byBUcmVuxI3DrW4g4oCTIFNlcnZpcywgdsO9a3VwLCBwcmVkYWogbW9iaWxvdiwgZWxla3Ryb25pa3k!5e1!3m2!1ssk!2ssk!4v1764524066866!5m2!1ssk!2ssk"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Fixanto Trenčín - Mapa"
            ></iframe>
            <a
              href="https://maps.app.goo.gl/GGBewDBR787dkxaC7"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 mb-4 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              📍 Otvoriť v Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
