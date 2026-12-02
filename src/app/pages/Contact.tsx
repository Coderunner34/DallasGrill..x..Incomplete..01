
import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  Instagram,
  Facebook,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  Truck,
  CalendarDays,
  ChevronRight,
} from 'lucide-react';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z" />
    </svg>
  );
}

const PHONE_DISPLAY = '0117 623326';
const PHONE_LINK = '+254117623326';
const WHATSAPP = '254117623326';

const DELIVERY_ZONES = [
  { zone: 'Zone 1', distance: '0 – 2 km', fee: 'FREE', note: 'Kiambu CBD immediate area', free: true },
  { zone: 'Zone 2', distance: '2 – 5 km', fee: 'KES 50', note: 'Nearby areas' },
  { zone: 'Zone 3', distance: '5 – 10 km', fee: 'KES 100', note: 'Extended delivery area' },
  { zone: 'Zone 4', distance: '10 – 15 km', fee: 'KES 150', note: 'Extended Kiambu County' },
  { zone: 'Zone 5', distance: '15 – 20 km', fee: 'KES 200', note: 'Further delivery areas' },
];

const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`;

export function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState('General enquiry');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const openMaps = () => {
    window.open(
      'https://www.google.com/maps/search/?api=1&query=Dallas+Grill+Kiambu+CBD+Opposite+Governors+Office',
      '_blank',
      'noopener,noreferrer'
    );
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_LINK);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `tel:${PHONE_LINK}`;
    }
  };

  const sendEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !message.trim()) {
      return;
    }

    const text = [
      '*DALLAS GRILL — CUSTOMER ENQUIRY*',
      '',
      `*Name:* ${name.trim()}`,
      phone.trim() ? `*Phone:* ${phone.trim()}` : '',
      `*Enquiry:* ${enquiryType}`,
      '',
      '*Message:*',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <main className="min-h-screen bg-white dark:bg-[#0A0A0A] text-[#1A1A1A] dark:text-white">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 md:py-24">
          <div className="max-w-3xl">

            <div className="flex items-center gap-2 mb-5">
              <span className="w-7 h-[2px] bg-[#FF5B22]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#FF5B22]">
                CONTACT DALLAS GRILL
              </span>
            </div>

            <h1 className="font-['Poppins'] font-bold text-4xl sm:text-5xl md:text-7xl leading-[1.08] tracking-tight">
              Good food.
              <br />
              <span className="text-[#FF5B22]">Good to find.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base md:text-lg leading-8 text-gray-500 dark:text-gray-400">
              Visit us in Kiambu, place an order, or get in touch.
              We're happy to hear from you.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <button
                onClick={openMaps}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5B22] text-white text-sm font-semibold hover:bg-[#E94D18] transition-colors"
              >
                <Navigation size={17} />
                Get directions
              </button>

              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hello Dallas Grill! I'd like to make an enquiry.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-[#151515] transition-colors"
              >
                <MessageCircle size={17} />
                Chat with us
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-14 md:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 space-y-10">

            {/* CONTACT DETAILS */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#FF5B22] mb-3">
                GET IN TOUCH
              </p>

              <h2 className="font-['Poppins'] font-bold text-2xl md:text-3xl mb-6">
                We're here to help.
              </h2>

              <div className="space-y-4">

                {/* PHONE */}
                <div className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-[#FF5B22]/40 transition-colors">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-orange-50 dark:bg-orange-950/30 text-[#FF5B22] flex items-center justify-center">
                    <Phone size={21} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm mb-1">Call the restaurant</p>
                    <a
                      href={`tel:${PHONE_LINK}`}
                      className="text-lg font-bold hover:text-[#FF5B22] transition-colors"
                    >
                      {PHONE_DISPLAY}
                    </a>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Call for enquiries and pre-orders.
                    </p>
                  </div>

                  <button
                    onClick={copyPhone}
                    aria-label="Copy phone number"
                    className="p-2 rounded-lg text-gray-400 hover:text-[#FF5B22] hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors"
                  >
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                  </button>
                </div>

                {/* WHATSAPP */}
                <div className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-green-400/50 transition-colors">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-green-50 dark:bg-green-950/30 text-[#25D366] flex items-center justify-center">
                    <MessageCircle size={22} />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-sm mb-1">WhatsApp</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-6">
                      Order, ask questions or speak to our team.
                    </p>
                    <a
                      href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hello Dallas Grill! I'd like to make an enquiry.")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-[#20BA5A] hover:underline"
                    >
                      Start a conversation
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                {/* LOCATION */}
                <div className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-blue-400/50 transition-colors">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 flex items-center justify-center">
                    <MapPin size={21} />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-sm mb-1">Find us</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-6">
                      Kiambu CBD, opposite the Governor's Office,
                      Kiambu Town, Kenya.
                    </p>
                    <button
                      onClick={openMaps}
                      className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Open in Google Maps
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>

                {/* HOURS */}
                <div className="group flex items-start gap-4 p-5 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 flex items-center justify-center">
                    <Clock size={21} />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-sm mb-1">Opening hours</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Monday – Sunday
                    </p>
                    <p className="font-bold text-sm mt-1">
                      Daily · Closes 11 PM
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      For holiday hours or special arrangements,
                      please contact the restaurant.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* SOCIAL MEDIA */}
            <div className="border-t border-gray-100 dark:border-gray-800 pt-8">
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#FF5B22] mb-3">
                FOLLOW ALONG
              </p>

              <h2 className="font-['Poppins'] font-bold text-xl mb-5">
                Stay connected.
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                <a
                  href="https://www.instagram.com/dallasgrill_kiambu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-pink-400/50 hover:bg-pink-50/50 dark:hover:bg-pink-950/10 transition-colors"
                >
                  <Instagram size={20} className="text-pink-500" />
                  <span className="text-sm font-semibold">Instagram</span>
                </a>

                <a
                  href="https://www.tiktok.com/@_dallasgrill"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-gray-400 transition-colors"
                >
                  <TikTokIcon className="w-5 h-5" />
                  <span className="text-sm font-semibold">TikTok</span>
                </a>

                <a
                  href="https://www.facebook.com/DallasGrillKiambu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-blue-400/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/10 transition-colors"
                >
                  <Facebook size={20} className="text-blue-600" />
                  <span className="text-sm font-semibold">Facebook</span>
                </a>

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-7 space-y-8">

            {/* MAP */}
            <div className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#111]">
              <div className="relative aspect-[4/3] md:aspect-[16/9] bg-gray-100 dark:bg-gray-900">
                <iframe
                  title="Dallas Grill location in Kiambu"
                  src="https://www.google.com/maps?q=Dallas+Grill+Kiambu+CBD+Opposite+Governors+Office&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="font-['Poppins'] font-bold text-lg">
                    Dallas Grill, Kiambu
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Opposite Governor's Office · Kiambu CBD
                  </p>
                </div>

                <button
                  onClick={openMaps}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF5B22] text-white text-sm font-semibold hover:bg-[#E94D18] transition-colors"
                >
                  <Navigation size={16} />
                  Navigate
                </button>
              </div>
            </div>

            {/* DELIVERY */}
            <div className="rounded-2xl border border-gray-100 dark:border-gray-800 p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-950/30 text-[#FF5B22] flex items-center justify-center">
                  <Truck size={21} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-[#FF5B22]">
                    DELIVERY
                  </p>
                  <h2 className="font-['Poppins'] font-bold text-xl">
                    Delivery zones & fees
                  </h2>
                </div>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400 leading-6 mb-5">
                Delivery charges depend on your distance from the restaurant.
                Contact us to confirm service availability for your location.
              </p>

              <div className="space-y-2">
                {DELIVERY_ZONES.map((zone) => (
                  <div
                    key={zone.zone}
                    className={`flex items-center justify-between gap-3 p-4 rounded-xl ${
                      zone.free
                        ? 'bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30'
                        : 'bg-gray-50 dark:bg-[#151515]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold">
                        {zone.distance}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {zone.note}
                      </p>
                    </div>

                    <span className={`text-sm font-bold whitespace-nowrap ${
                      zone.free
                        ? 'text-[#FF5B22]'
                        : 'text-gray-900 dark:text-white'
                    }`}>
                      {zone.fee}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-6">
                  Delivery fees and availability should be confirmed with
                  our team before your order is processed.
                </p>
              </div>

              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hello Dallas Grill! I'd like to confirm delivery charges to my location.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-[#25D366] hover:underline"
              >
                Confirm delivery on WhatsApp
                <ChevronRight size={16} />
              </a>
            </div>

            {/* ENQUIRY FORM */}
            <div className="rounded-2xl border border-gray-100 dark:border-gray-800 p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-950/30 text-[#FF5B22] flex items-center justify-center">
                  <Send size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-[#FF5B22]">
                    SEND A MESSAGE
                  </p>
                  <h2 className="font-['Poppins'] font-bold text-xl">
                    How can we help?
                  </h2>
                </div>
              </div>

              <form onSubmit={sendEnquiry} className="space-y-4">

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold mb-2">
                    Your name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    maxLength={80}
                    autoComplete="name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-[#FF5B22] focus:ring-2 focus:ring-[#FF5B22]/10 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold mb-2">
                    Phone number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07XX XXX XXX"
                    maxLength={20}
                    autoComplete="tel"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-[#FF5B22] focus:ring-2 focus:ring-[#FF5B22]/10 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-type" className="block text-xs font-semibold mb-2">
                    What is this about?
                  </label>
                  <select
                    id="contact-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111] text-sm outline-none focus:border-[#FF5B22] transition-all"
                  >
                    <option>General enquiry</option>
                    <option>Food and menu enquiry</option>
                    <option>Order assistance</option>
                    <option>Delivery enquiry</option>
                    <option>Catering and events</option>
                    <option>Feedback or complaint</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold mb-2">
                    Your message *
                  </label>
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help..."
                    rows={4}
                    required
                    maxLength={1000}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-[#FF5B22] focus:ring-2 focus:ring-[#FF5B22]/10 resize-y transition-all"
                  />
                  <p className="text-right text-xs text-gray-400 mt-1">
                    {message.length}/1000
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle size={19} />
                  Send enquiry on WhatsApp
                </button>

                <p className="text-center text-xs text-gray-400 leading-5">
                  Your message will open in WhatsApp so you can review
                  and send it to our team.
                </p>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#171717] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-14 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#FF5B22] mb-3">
              READY WHEN YOU ARE
            </p>
            <h2 className="font-['Poppins'] font-bold text-3xl md:text-4xl leading-tight">
              Good food is just a message away.
            </h2>
            <p className="text-sm text-gray-400 mt-3">
              Talk to Dallas Grill and let's get your order started.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hello Dallas Grill! I'd like to place an order.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:bg-[#20BA5A] transition-colors"
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </a>

            <a
              href={`tel:${PHONE_LINK}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-gray-600 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              <Phone size={17} />
              Call us
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
