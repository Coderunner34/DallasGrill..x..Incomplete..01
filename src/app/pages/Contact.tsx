import { MapPin, Clock, Phone, MessageCircle, Navigation, Instagram, Facebook } from 'lucide-react';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z" />
    </svg>
  );
}

export function Contact() {
  const openGoogleMaps = () => {
    window.open('https://www.google.com/maps/search/?api=1&query=Dallas+Grill+Kiambu+CBD+Opposite+Governors+Office', '_blank');
  };

  const deliveryZones = [
    { zone: 'Zone 1', dist: '0 – 2 km', fee: 'FREE', note: 'Kiambu CBD immediate area', highlight: true },
    { zone: 'Zone 2', dist: '2 – 5 km', fee: 'KES 50', note: 'Kiambu town outskirts' },
    { zone: 'Zone 3', dist: '5 – 10 km', fee: 'KES 100', note: 'Ruiru, Githunguri Road' },
    { zone: 'Zone 4', dist: '10 – 15 km', fee: 'KES 150', note: 'Extended Kiambu County' },
    { zone: 'Zone 5', dist: '15 – 20 km', fee: 'KES 200', note: 'Stretching toward Nairobi' },
    { zone: 'Large Orders', dist: 'Any zone', fee: 'FREE', note: 'Orders above KES 2,000', highlight: true },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0A0A]">

      {/* HERO */}
      <div className="border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="max-w-2xl">
            <span className="text-sm uppercase tracking-widest text-[#FF6B35] font-['Poppins'] font-semibold">
              Contact
            </span>
            <h1 className="font-['Poppins'] font-bold text-5xl md:text-6xl text-gray-900 dark:text-white mt-3 mb-4">
              Find us. Order. Eat.
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 font-['Inter']">
              Opposite the Governor's Office, Kiambu CBD. Call, WhatsApp, or just walk in.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT — Contact info */}
          <div className="space-y-5">

            {/* Phone */}
            <div className="flex items-start gap-5 p-5 rounded-xl bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30">
              <div className="w-12 h-12 rounded-xl bg-[#FF6B35] flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-['Poppins'] font-semibold text-gray-900 dark:text-white mb-1">Phone & Pre-orders</h3>
                <a href="tel:0117623326" className="text-lg font-['Poppins'] font-bold text-[#FF6B35]">0117 623326</a>
                <p className="text-xs text-gray-500 font-['Inter'] mt-1">Call to pre-order or ask what's ready today</p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start gap-5 p-5 rounded-xl bg-green-50 dark:bg-green-950/20 border border-green-100 dark:border-green-900/30">
              <div className="w-12 h-12 rounded-xl bg-[#25D366] flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-['Poppins'] font-semibold text-gray-900 dark:text-white mb-1">WhatsApp Order</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-['Inter'] mb-2">Fastest way to order. Chat to confirm and pay.</p>
                <a
                  href="https://wa.me/254117623326?text=Hello Dallas Grill! I'd like to see the menu and place an order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-['Poppins'] font-semibold text-[#25D366] hover:text-[#20BA5A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat to order →
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-5 p-5 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-['Poppins'] font-semibold text-gray-900 dark:text-white mb-1">Location</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-['Inter']">Kiambu CBD, Opposite Governor's Office</p>
                <p className="text-xs text-gray-500 font-['Inter'] mt-0.5">Kiambu Town, Kenya</p>
                <button
                  onClick={openGoogleMaps}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-['Poppins'] font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get directions →
                </button>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-5 p-5 rounded-xl bg-purple-50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/30">
              <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-['Poppins'] font-semibold text-gray-900 dark:text-white mb-1">Opening Hours</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-['Inter']">Monday – Sunday</p>
                <p className="font-['Poppins'] font-bold text-gray-900 dark:text-white">Open Daily · Closes 11 PM</p>
                <p className="text-xs text-gray-500 font-['Inter'] mt-1">Available 7 days a week including public holidays</p>
              </div>
            </div>

            {/* Socials */}
            <div className="p-5 rounded-xl bg-gray-50 dark:bg-[#111111] border border-gray-100 dark:border-gray-800">
              <h3 className="font-['Poppins'] font-semibold text-gray-900 dark:text-white mb-4">Follow us</h3>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/dallasgrill_kiambu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-['Inter'] text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  @dallasgrill_kiambu · 1,800+ followers
                </a>
                <a
                  href="https://www.tiktok.com/@_dallasgrill"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-['Inter'] text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  <TikTokIcon className="w-4 h-4" />
                  @_dallasgrill · 4,600+ followers
                </a>
                <a
                  href="https://www.facebook.com/DallasGrillKiambu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-['Inter'] text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  Dallas Grill Kiambu
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT — Map + delivery zones */}
          <div className="space-y-6">
            {/* Map */}
            <div className="bg-white dark:bg-[#111111] border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden">
              <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-900">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.6956!2d36.8319!3d-1.1730!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3de7a9e2e4b7%3A0x0!2sKiambu%20CBD%2C%20Kiambu!5e0!3m2!1sen!2ske!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dallas Grill location - Kiambu CBD"
                  className="w-full h-full"
                />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-['Poppins'] font-semibold text-gray-900 dark:text-white mb-1">
                      Dallas Grill Kiambu
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-['Inter']">
                      Opposite Governor's Office, Kiambu CBD
                    </p>
                  </div>
                  <button
                    onClick={openGoogleMaps}
                    className="flex items-center gap-1.5 text-sm font-['Poppins'] font-medium text-[#FF6B35] hover:text-[#E55A2B] transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    Navigate
                  </button>
                </div>
              </div>
            </div>

            {/* Delivery zones */}
            <div className="bg-white dark:bg-[#111111] border border-gray-100 dark:border-gray-800 rounded-xl p-5">
              <h3 className="font-['Poppins'] font-semibold text-gray-900 dark:text-white mb-4">
                Delivery zones & fees
              </h3>
              <div className="space-y-2">
                {deliveryZones.map((z) => (
                  <div
                    key={z.zone}
                    className={`flex items-center justify-between py-2.5 px-3 rounded-lg ${
                      z.highlight
                        ? 'bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30'
                        : 'bg-gray-50 dark:bg-gray-900/50'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-['Poppins'] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        {z.zone}
                      </span>
                      <p className="text-xs text-gray-500 font-['Inter']">{z.dist} · {z.note}</p>
                    </div>
                    <span className={`font-['Poppins'] font-bold text-sm ${z.highlight ? 'text-[#FF6B35]' : 'text-gray-900 dark:text-white'}`}>
                      {z.fee}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 font-['Inter'] mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                Delivery time estimate: 15–30 min after prep. Catering available county-wide — call to discuss.
              </p>
            </div>

            {/* Quick actions */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/254117623326?text=Hello Dallas Grill! I'd like to order."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-lg text-sm font-['Poppins'] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>
              <a
                href="tel:0117623326"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-['Poppins'] font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call 0117 623326
              </a>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
