import { Instagram, Facebook } from 'lucide-react';
import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router';
import { getSettings } from '../../utils/storage';
import { useState, useEffect } from 'react';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z" />
    </svg>
  );
}

export function Footer() {
  const [settings, setSettings] = useState(getSettings());

  useEffect(() => {
    const handleStorageChange = () => setSettings(getSettings());
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <footer className="bg-[#0D0D0D] dark:bg-[#050505] py-14 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🔥</span>
              <h3 className="font-['Poppins'] font-bold text-xl text-white">
                <span className="text-[#FF6B35]">Dallas</span> <span className="text-white">Grill</span>
              </h3>
            </div>
            <p className="font-['Inter'] text-sm text-gray-400 mb-4 max-w-xs">
              Kiambu's premier choma zone. Mbuzi choma, kuku kienyeji, fish, platters. <strong>Grilled fresh, served hot.</strong>
            </p>
            <p className="font-['Inter'] text-xs text-gray-600 mb-2">
              Kiambu CBD, Opposite Governor's Office
            </p>
            <a
              href="tel:0117623326"
              className="font-['Poppins'] font-semibold text-[#FF6B35] hover:text-[#E55A2B] transition-colors text-sm"
            >
              0117 623326
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-['Poppins'] font-semibold text-base text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { to: '/menu', label: 'Menu' },
                { to: '/catering', label: 'Catering' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="font-['Inter'] text-sm text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Poppins'] font-semibold text-base text-white mb-4">
              Order & Contact
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/254117623326"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-['Inter'] text-sm text-gray-400 hover:text-[#25D366] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Order
              </a>
              <a
                href="https://www.instagram.com/dallasgrill_kiambu/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-['Inter'] text-sm text-gray-400 hover:text-pink-400 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                @dallasgrill_kiambu
              </a>
              <a
                href="https://www.tiktok.com/@_dallasgrill"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-['Inter'] text-sm text-gray-400 hover:text-white transition-colors"
              >
                <TikTokIcon className="w-4 h-4" />
                @_dallasgrill
              </a>
              <a
                href="https://www.facebook.com/DallasGrillKiambu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-['Inter'] text-sm text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Dallas Grill Kiambu
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/dallasgrill_kiambu/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#FF6B35] hover:text-white text-gray-400 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.tiktok.com/@_dallasgrill"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#FF6B35] hover:text-white text-gray-400 transition-all"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/DallasGrillKiambu"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#FF6B35] hover:text-white text-gray-400 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>

            <div className="text-center md:text-right">
              <p className="font-['Inter'] text-xs text-gray-600">
                © 2026 Dallas Grill Kiambu. All rights reserved.
              </p>
              <div className="mt-1.5 flex items-center justify-center md:justify-end gap-1.5">
                <span className="font-['Inter'] text-xs text-gray-600">
                  Powered by
                </span>
                <a
                  href="https://bizwaziri-clean.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Poppins'] font-bold text-xs text-[#FF6B35] hover:text-[#E55A2B] transition-colors"
                >
                  Bizwaziri
                </a>
              </div>
              <p className="font-['Inter'] text-xs text-gray-700 mt-0.5 italic">
                Trusted discovery for Kenyan business
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
