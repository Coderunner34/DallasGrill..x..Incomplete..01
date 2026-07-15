import { Heart, Users, Zap, Award, Clock, Flame, Shield, MapPin } from 'lucide-react';

export function About() {
  const stats = [
    { number: '1,800+', label: 'IG Followers', icon: Users },
    { number: '4,600+', label: 'TikTok Fans', icon: Flame },
    { number: '3.4', label: 'Google Rating', icon: Shield },
    { number: '7 days', label: 'Open weekly', icon: Clock },
  ];

  const values = [
    {
      icon: Flame,
      title: 'Freshly grilled',
      desc: 'Every cut goes on the charcoal when you order. No reheating, ever.',
      color: 'text-orange-500'
    },
    {
      icon: Heart,
      title: 'Kenyan flavors',
      desc: 'Mbuzi choma, tumbukiza, kuku kienyeji — the classics, done right.',
      color: 'text-red-500'
    },
    {
      icon: MapPin,
      title: 'Rooted in Kiambu',
      desc: 'Opposite the Governor\'s Office. We\'ve been here and we\'re not going anywhere.',
      color: 'text-blue-500'
    },
    {
      icon: Users,
      title: 'Family & group ready',
      desc: 'Family platters for 6-8 people. Business platters. We feed crowds.',
      color: 'text-green-600'
    },
    {
      icon: Zap,
      title: 'Pre-orders welcome',
      desc: 'Planning a big meal? Call ahead on 0117 623326 and we\'ll have it ready.',
      color: 'text-yellow-500'
    },
    {
      icon: Award,
      title: 'Hidden gem status',
      desc: '86K+ TikTok views. The secret\'s out. Come see what everyone\'s talking about.',
      color: 'text-purple-500'
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0A0A]">

      {/* HERO */}
      <div className="relative h-[70vh] min-h-[580px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2070&q=80"
            alt="Nyama choma on the grill"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full text-sm text-white/90 mb-6 font-['Inter']">
              <MapPin className="w-3.5 h-3.5 text-[#FF6B35]" />
              Kiambu CBD · Est. in Kiambu Town
            </span>
            <h1 className="font-['Poppins'] font-bold text-5xl md:text-7xl text-white leading-tight mb-4">
              Where Kiambu
              <span className="text-[#FF6B35] block">comes to eat.</span>
            </h1>
            <p className="text-xl text-white/85 max-w-lg font-['Inter']">
              Fresh choma. Real flavor. Family vibes. The grill is always hot at Dallas.
            </p>
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="relative -mt-16 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white dark:bg-[#111111] border border-gray-100 dark:border-gray-800 rounded-2xl shadow-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <stat.icon className="w-5 h-5 text-[#FF6B35] mx-auto mb-2" />
                  <div className="font-['Poppins'] font-bold text-2xl text-gray-900 dark:text-white">
                    {stat.number}
                  </div>
                  <div className="text-xs text-gray-500 font-['Inter'] uppercase tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* STORY */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm uppercase tracking-widest text-[#FF6B35] font-['Poppins'] font-semibold">
                Our story
              </span>
              <h2 className="font-['Poppins'] font-bold text-4xl text-gray-900 dark:text-white mt-3 mb-6">
                Kiambu's choma zone.
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed font-['Inter']">
                Dallas Grill sits in the heart of Kiambu CBD, opposite the Governor's Office. We specialise in nyama choma done the old way — fresh meat, open fire, real smoke, real flavor.
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mt-4 font-['Inter']">
                Whether you come in for a solo plate or bring the whole family for a platter spread, the grill is always ready. We've been called a hidden gem in Kiambu — but the secret's getting out fast.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/254117623326?text=Hello Dallas Grill! I'd like to order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full text-sm font-['Poppins'] font-semibold transition-colors"
                >
                  Order on WhatsApp
                </a>
                <a
                  href="https://www.instagram.com/dallasgrill_kiambu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-['Poppins'] font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                >
                  Follow on IG
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80"
                alt="Nyama choma"
                className="rounded-2xl aspect-square object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1598103442097-8b74394b95c1?auto=format&fit=crop&w=800&q=80"
                alt="Grilled chicken"
                className="rounded-2xl aspect-square object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm uppercase tracking-widest text-[#FF6B35] font-['Poppins'] font-semibold">
              Why people come back
            </span>
            <h2 className="font-['Poppins'] font-bold text-4xl text-gray-900 dark:text-white mt-3">
              The Dallas Grill difference
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {values.map((value, i) => (
              <div key={i} className="bg-white dark:bg-[#111111] p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-900 flex items-center justify-center flex-shrink-0">
                    <value.icon className={`w-5 h-5 ${value.color}`} />
                  </div>
                  <div>
                    <h3 className="font-['Poppins'] font-semibold text-gray-900 dark:text-white mb-1">
                      {value.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-['Inter']">
                      {value.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-sm uppercase tracking-widest text-[#FF6B35] font-['Poppins'] font-semibold">
            As seen on
          </span>
          <h2 className="font-['Poppins'] font-bold text-3xl text-gray-900 dark:text-white mt-3 mb-6">
            The grill is hot. The vibes are unmatched.
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-['Inter'] mb-8">
            Dallas Grill has been called a "hidden gem in Kiambu" across TikTok and Instagram — with thousands of views and growing. Come see what the fuss is about.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.tiktok.com/@_dallasgrill"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-sm font-['Poppins'] font-semibold hover:opacity-90 transition-opacity"
            >
              Watch on TikTok
            </a>
            <a
              href="https://www.instagram.com/dallasgrill_kiambu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-['Poppins'] font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
            >
              Instagram Gallery
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
