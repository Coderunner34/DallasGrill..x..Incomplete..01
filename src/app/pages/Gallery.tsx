import { useState, useEffect, useRef } from 'react';
import { 
  Instagram, Music, Star, ExternalLink, Heart, MessageCircle,
  Play, Eye, ThumbsUp, Sparkles, ArrowRight, MapPin, Clock, Phone,
  Users, Facebook, Share2, Camera, ChevronRight, X, Copy, Check
} from 'lucide-react';

/* ─── Brand colours — matching Home page ─────────────────────── */
const ORANGE   = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const CREAM    = '#F8F6F3';

/* ─── Font helpers ─────────────────────────────────────────────── */
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

/* ─── Instagram curated photos — Replace with real Dallas Grill images ── */
const instagramPhotos = [
  { id: 'ig1', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5lr_sTCKSI3qPXRBjd7vSjYyZrVZymB_0aHJTvHpqMg&s=10', alt: 'Celebrate happy moments at dallas Grill', likes: 234, caption: 'Celebrate happy moments at dallas Grill.' },
  { id: 'ig2', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwi_j0-6CLs3xkR6x2jRW-NSBdJtbuZ9pCOozV0CUxVA&s=10', alt: 'Vuruga platter at Dallas Grill', likes: 189, caption: 'Vuruga Platter. Feed the whole crew.' },
  { id: 'ig3', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZJD2h0mMvmFHEmF-aGLoIUxNUHWsNekYkyeUxVwmehg&s=10', alt: 'Beef Choma at Dallas Grill', likes: 312, caption: 'choma meat . Slow-grilled perfection.' },
  { id: 'ig4', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLZWzXnJ1E7jZWJUtQPzvxYaRezeoP_hQxB_J78lIBGA&s=10', alt: 'Family platter at Dallas Grill', likes: 156, caption: 'Family Platter. Because food is better shared.' },
  { id: 'ig5', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAnrB-sF14Wa2Il0tGFOc71TCYjTWaues8KB-rWfegyg&s=10', alt: 'The grill at Dallas Grill', likes: 278, caption: 'Real fire. Real flavor. Every single day.' },
  { id: 'ig6', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ76SnaNmk4SHx1rfe7IliskrXLT-98iYcgePI5fWbidQ&s=10', alt: 'Dining atmosphere at Dallas Grill', likes: 198, caption: 'The vibe is always right at Dallas Grill.' },
  { id: 'ig7', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0aJz4wda0KEr1pVI48X57UV4f5DT6Hp4vrW8QDTU5jQ&s=10', alt: 'Nyama choma on the grill', likes: 345, caption: 'Fresh on the grill. Never reheated.' },
  { id: 'ig8', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhtanByKyxTdNYMpAIEuoYajaErbM5JFb0xFkgcifH9Q&s=10', alt: 'Tilapia fry at Dallas Grill', likes: 123, caption: 'Tilapia fry. Wet. Golden. Perfect.' },
];

/* ─── TikTok videos — Replace with real Dallas Grill TikTok video IDs ── */
const tiktokVideos = [
  { id: 'tt1', thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_fUG5gIufVglwC-swYxpjQQPgRh7zSppKhfHQ-nSnEQ&s=10', title: 'Chef Kamau on the Grill', views: '86.8K', likes: '2.4K', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_fUG5gIufVglwC-swYxpjQQPgRh7zSppKhfHQ-nSnEQ&s=10', tiktokId: '7646381006659865863' },
  { id: 'tt2', thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_SaKiKQ28WBkMi9LILEXRa2U0gfmIO2voGzyIk7m-7Q&s=10', title: 'The Dallas Grill Experience', views: '33.3K', likes: '1.8K', url: 'hhttps://www.tiktok.com/@_dallasgrill/video/7610362105048468754?is_from_webapp=1&sender_device=pc', tiktokId: '7651593540010659080' },
  { id: 'tt3', thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyyrI-eD_htEKGxkOQ5E_4HSt5irlSaecmTxe2i_1OmA&s=10', title: 'Vuruga Platter Madness', views: '22.4K', likes: '1.2K', url: 'https://www.tiktok.com/@_dallasgrill/video/7645651233637797138?is_from_webapp=1&sender_device=pc', tiktokId: '' },
  { id: 'tt4', thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF38O-njxIaNhhlfATJPSFNI_vx4ERW3SlokZaF5P4Bw&s=10', title: 'Family Feast at Dallas', views: '15K', likes: '980', url: 'https://www.tiktok.com/@_dallasgrill', tiktokId: '' },
  { id: 'tt5', thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7RtESEiyjhLyrRRjbnNJ8-8nb_cARahHCJU66YWKwpA&s=10', title: 'Hidden Gem in Kiambu', views: '11.8K', likes: '756', url: 'https://www.tiktok.com/@_dallasgrill', tiktokId: '' },
  { id: 'tt6', thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwi_j0-6CLs3xkR6x2jRW-NSBdJtbuZ9pCOozV0CUxVA&s=10', tiktokId: '' },
];

/* ─── Social links ──────────────────────────────────────────────── */
const socialLinks = {
  instagram: 'https://www.instagram.com/dallasgrill_kiambu/',
  tiktok: 'https://www.tiktok.com/@_dallasgrill',
  facebook: 'https://www.facebook.com/p/Dallas-Grill-Kiambu-61576084894770/',
  googleReviews: 'https://www.google.com/search?q=Dallas+Grill+Kiambu+reviews',
};

/* ─── Notification Toast ────────────────────────────────────────── */
function Toast({ message, type, onClose }: { message: string; type: 'success' | 'info'; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-toast-in" style={{ ...inter }}>
      <div style={{ 
        backgroundColor: type === 'success' ? '#25D366' : CHARCOAL,
        color: '#ffffff',
        padding: '14px 24px',
        borderRadius: 100,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        fontSize: '0.85rem',
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }}>
        {type === 'success' ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
        {message}
      </div>
    </div>
  );
}

/* ─── Image Modal ────────────────────────────────────────────────── */
function ImageModal({ photo, onClose }: { photo: any; onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(socialLinks.instagram);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={onClose}>
      <div className="relative max-w-3xl w-full" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-12 right-0 p-2 text-white/60 hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>
        
        <div className="rounded-2xl overflow-hidden bg-black">
          <img src={photo.src} alt={photo.alt} className="w-full max-h-[70vh] object-contain" />
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-white text-sm" style={inter}>{photo.caption}</p>
            <p className="text-white/40 text-xs mt-1" style={inter}>
              <Heart className="w-3 h-3 inline mr-1 fill-current" /> {photo.likes} likes
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleCopyLink} className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-semibold transition-colors" style={inter}>
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Share'}
            </button>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#FF5B22] hover:bg-[#E04E1B] text-white rounded-full text-xs font-semibold transition-colors" style={inter}>
              <Instagram className="w-3.5 h-3.5" />
              View on Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Video Modal ────────────────────────────────────────────────── */
function VideoModal({ video, onClose }: { video: any; onClose: () => void }) {
  useEffect(() => {
    if (video.tiktokId && !document.querySelector('script[src="https://www.tiktok.com/embed.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.tiktok.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, [video]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={onClose}>
      <div className="relative max-w-lg w-full" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-12 right-0 p-2 text-white/60 hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>
        <div className="aspect-[9/16] bg-black rounded-2xl overflow-hidden">
          {video.tiktokId ? (
            <blockquote className="tiktok-embed w-full h-full" cite={video.url} data-video-id={video.tiktokId}>
              <section><a href={video.url} target="_blank" rel="noopener noreferrer">@_dallasgrill</a></section>
            </blockquote>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4">
              <Play className="w-16 h-16 text-white/30" />
              <p className="text-white/50 text-sm" style={inter}>Watch on TikTok</p>
            </div>
          )}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-semibold" style={inter}>{video.title}</p>
            <p className="text-white/40 text-xs mt-1" style={inter}><Eye className="w-3 h-3 inline mr-1" />{video.views} · <ThumbsUp className="w-3 h-3 inline mr-1" />{video.likes}</p>
          </div>
          <a href={video.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-semibold transition-colors" style={inter}><ExternalLink className="w-3.5 h-3.5" />Watch on TikTok</a>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
/*  MAIN COMPONENT                                                  */
/* ═══════════════════════════════════════════════════════════════ */

export function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [hoveredPhoto, setHoveredPhoto] = useState<string | null>(null);

  const handleFollowInstagram = () => {
    window.open(socialLinks.instagram, '_blank');
    setToast({ message: 'Opening Instagram — follow @dallasgrill_kiambu!', type: 'info' });
  };

  const handleFollowTikTok = () => {
    window.open(socialLinks.tiktok, '_blank');
    setToast({ message: 'Opening TikTok — follow @_dallasgrill!', type: 'info' });
  };

  const handleLeaveReview = () => {
    window.open(socialLinks.googleReviews, '_blank');
    setToast({ message: 'Thank you for sharing your experience!', type: 'success' });
  };

  const handleTagToFeature = () => {
    navigator.clipboard.writeText('@dallasgrill_kiambu');
    setToast({ message: '@dallasgrill_kiambu copied to clipboard!', type: 'success' });
  };

  const openWhatsApp = () => {
    window.open(`https://wa.me/254117623326?text=${encodeURIComponent("Hello Dallas Grill! I'd like to place an order.")}`, '_blank');
  };

  return (
    <div style={{ backgroundColor: CREAM }} className="dark:bg-[#0A0A0A]">

      {/* ════════════════════════════════════════════════════════════
          HERO
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CHARCOAL, padding: 'clamp(5rem, 10vw, 9rem) 1.5rem clamp(4rem, 8vw, 7rem) 1.5rem', textAlign: 'center' }}>
        <div className="max-w-3xl mx-auto">
          
          <h1 style={{ ...bebas, fontSize: 'clamp(2.8rem, 8vw, 7rem)', lineHeight: 0.9, color: '#ffffff', marginBottom: 'clamp(12px, 2vw, 20px)' }}>
            FOLLOW THE<br /><span style={{ color: ORANGE }}>FLAVOR.</span>
          </h1>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.5)', fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7, marginBottom: 'clamp(32px, 4vw, 44px)' }}>
            Real food. Real people. Real moments. See what's cooking at Kiambu's best grill house.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={handleFollowInstagram} style={{ ...inter, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 'clamp(14px, 2vw, 18px) clamp(28px, 4vw, 44px)', backgroundColor: ORANGE, color: '#ffffff', fontWeight: 600, fontSize: 'clamp(0.72rem, 1.3vw, 0.82rem)', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s ease, transform 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#E04E1B'; e.currentTarget.style.transform = 'scale(1.02)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = ORANGE; e.currentTarget.style.transform = 'scale(1)'; }}>
              <Instagram className="w-4 h-4" />Follow on Instagram
            </button>
            <button onClick={handleFollowTikTok} style={{ ...inter, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 'clamp(14px, 2vw, 18px) clamp(28px, 4vw, 44px)', border: '1px solid rgba(255,255,255,0.3)', color: '#ffffff', fontWeight: 600, fontSize: 'clamp(0.72rem, 1.3vw, 0.82rem)', letterSpacing: '0.1em', textTransform: 'uppercase', background: 'transparent', cursor: 'pointer', transition: 'border-color 0.2s ease, color 0.2s ease, transform 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = ORANGE; e.currentTarget.style.color = ORANGE; e.currentTarget.style.transform = 'scale(1.02)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.transform = 'scale(1)'; }}>
              <Music className="w-4 h-4" />Follow on TikTok
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          INSTAGRAM SHOWCASE
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CREAM, padding: 'clamp(3rem, 6vw, 6rem) 1.5rem' }} className="dark:bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8 sm:mb-12">
            <div>
              <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 12 }}>Instagram</p>
              <h2 style={{ ...bebas, fontSize: 'clamp(2rem, 5vw, 4.5rem)', lineHeight: 0.9, color: CHARCOAL }} className="dark:text-white">
                LATEST FROM<br /><span style={{ color: ORANGE }}>@DALLASGRILL_KIAMBU</span>
              </h2>
            </div>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-gray-400 hover:text-[#FF5B22] transition-colors" style={inter}>
              View All <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {instagramPhotos.map((photo) => (
              <div
                key={photo.id}
                className="relative aspect-square overflow-hidden rounded-xl sm:rounded-2xl bg-gray-200 dark:bg-gray-800 cursor-pointer group"
                onClick={() => setSelectedPhoto(photo)}
                onMouseEnter={() => setHoveredPhoto(photo.id)}
                onMouseLeave={() => setHoveredPhoto(null)}
              >
                <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" loading="lazy" />
                <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 ${hoveredPhoto === photo.id ? 'opacity-100' : 'opacity-0'}`}>
                  <Heart className="w-6 h-6 text-white fill-white" />
                  <span className="text-white text-xs font-semibold" style={inter}>{photo.likes} likes</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5B22]" style={inter}>
              View All on Instagram <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          TIKTOK HIGHLIGHTS — Horizontal Scroll
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CHARCOAL, padding: 'clamp(3rem, 6vw, 6rem) 0', overflow: 'hidden' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 mb-8 sm:mb-12">
          <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 12 }}>TikTok</p>
          <h2 style={{ ...bebas, fontSize: 'clamp(2rem, 5vw, 4.5rem)', lineHeight: 0.9, color: '#ffffff' }}>
            WATCH THE<br /><span style={{ color: ORANGE }}>GRILL IN ACTION</span>
          </h2>
        </div>

        <div className="dg-conveyor dg-conveyor-left mb-3 sm:mb-4">
          <div className="dg-conveyor-track">
            {[...tiktokVideos, ...tiktokVideos].map((vid, i) => (
              <div key={`tt-${i}`} className="dg-conveyor-card" onClick={() => setSelectedVideo(vid)}>
                <div className="aspect-[9/16] sm:aspect-square overflow-hidden relative group cursor-pointer rounded-xl">
                  <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover dg-zoom-img" loading="lazy" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <Play className="w-10 h-10 sm:w-12 sm:h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-full text-[10px] sm:text-xs text-white font-semibold" style={inter}>TikTok</div>
                </div>
                <p className="text-white/60 text-[10px] sm:text-xs mt-2 px-1 truncate" style={inter}>{vid.title}</p>
                <p className="text-white/30 text-[9px] sm:text-[10px] px-1" style={inter}><Eye className="w-2.5 h-2.5 inline mr-1" />{vid.views}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 sm:mt-12 px-5">
          <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors" style={inter}>
            <Music className="w-4 h-4" /><span className="text-xs sm:text-sm font-semibold">86K+ TikTok · @_dallasgrill</span>
          </a>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          LEAVE A REVIEW CTA
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CREAM, padding: 'clamp(4rem, 7vw, 7rem) 1.5rem', textAlign: 'center' }} className="dark:bg-[#111111]">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (<Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />))}
          </div>
          <h2 style={{ ...bebas, fontSize: 'clamp(2.2rem, 5vw, 4.5rem)', lineHeight: 0.9, color: CHARCOAL, marginBottom: 16 }} className="dark:text-white">
            LOVED YOUR MEAL?
          </h2>
          <p style={{ ...inter, color: '#666', fontSize: 'clamp(0.9rem, 1.2vw, 1rem)', marginBottom: 32 }} className="dark:text-gray-400">
            Your review helps more people discover Kiambu's best grill house. It takes 30 seconds and means the world to us.
          </p>
          <button onClick={handleLeaveReview} style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 10, padding: 'clamp(14px, 2vw, 18px) clamp(32px, 5vw, 48px)', backgroundColor: ORANGE, color: '#ffffff', fontWeight: 700, fontSize: 'clamp(0.75rem, 1.3vw, 0.85rem)', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s ease, transform 0.2s ease' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#E04E1B'; e.currentTarget.style.transform = 'scale(1.02)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = ORANGE; e.currentTarget.style.transform = 'scale(1)'; }}>
            <Star className="w-4 h-4 fill-current" />Leave a Google Review
          </button>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          TAG TO BE FEATURED
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#0D0D0D', padding: 'clamp(4rem, 7vw, 6rem) 1.5rem', textAlign: 'center' }}>
        <div className="max-w-2xl mx-auto">
          <Camera className="w-8 h-8 text-[#FF5B22] mx-auto mb-6" />
          <h2 style={{ ...bebas, fontSize: 'clamp(2rem, 4.5vw, 4rem)', lineHeight: 0.9, color: '#ffffff', marginBottom: 16 }}>
            TAG US TO BE<br /><span style={{ color: ORANGE }}>FEATURED.</span>
          </h2>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.4)', fontSize: 'clamp(0.85rem, 1.1vw, 0.95rem)', marginBottom: 32 }}>
            Post your Dallas Grill moments on Instagram or TikTok, tag us, and we'll feature you in our gallery.
          </p>
          <button onClick={handleTagToFeature} style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, padding: 'clamp(12px, 2vw, 16px) clamp(24px, 4vw, 40px)', backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#ffffff', fontWeight: 600, fontSize: 'clamp(0.72rem, 1.2vw, 0.8rem)', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'border-color 0.2s ease, background-color 0.2s ease' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = ORANGE; e.currentTarget.style.backgroundColor = 'rgba(255,91,34,0.15)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'; }}>
            <Copy className="w-4 h-4" />Copy: @dallasgrill_kiambu
          </button>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          ORDER CTA
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CHARCOAL, padding: 'clamp(3rem, 6vw, 5rem) 1.5rem', textAlign: 'center' }}>
        <div className="max-w-xl mx-auto">
          <h2 style={{ ...bebas, fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 0.9, color: '#ffffff', marginBottom: 24 }}>HUNGRY YET?</h2>
          <button onClick={openWhatsApp} style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 10, padding: 'clamp(14px, 2vw, 18px) clamp(32px, 5vw, 48px)', backgroundColor: '#25D366', color: '#ffffff', fontWeight: 700, fontSize: 'clamp(0.75rem, 1.3vw, 0.85rem)', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s ease, transform 0.2s ease' }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1da85c'; e.currentTarget.style.transform = 'scale(1.02)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#25D366'; e.currentTarget.style.transform = 'scale(1)'; }}>
            <MessageCircle size={18} />Order on WhatsApp
          </button>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          FOOTER
          ════════════════════════════════════════════════════════════ */}
      <footer style={{ backgroundColor: '#0A0A0A', padding: 'clamp(2rem, 4vw, 3rem) 1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span style={{ ...bebas, fontSize: '1.3rem', color: '#ffffff', letterSpacing: '0.1em' }}>DALLAS GRILL</span>
            <span style={{ ...inter, fontSize: '0.6rem', color: ORANGE, letterSpacing: '0.3em', textTransform: 'uppercase' }}>#homeofresh</span>
          </div>
          <span style={{ ...inter, fontSize: '0.72rem', color: 'rgba(255,255,255,0.25)' }}>Kiambu CBD · 6 AM – 11 PM · Daily</span>
          <div className="flex items-center gap-4">
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors"><Music className="w-4 h-4" /></a>
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors"><Facebook className="w-4 h-4" /></a>
          </div>
        </div>
        <p style={{ ...inter, fontSize: '0.65rem', color: 'rgba(255,255,255,0.1)', textAlign: 'center', marginTop: 20 }}>&copy; {new Date().getFullYear()} Dallas Grill Kiambu. Made with fire in Kiambu, Kenya.</p>
      </footer>

      {/* ════════════════════════════════════════════════════════════
          MODALS
          ════════════════════════════════════════════════════════════ */}
      {selectedPhoto && <ImageModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />}
      {selectedVideo && <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* ════════════════════════════════════════════════════════════
          STYLES
          ════════════════════════════════════════════════════════════ */}
      <style>{`
        .dg-zoom-img { transition: transform 0.8s ease; }
        .dg-conveyor { position: relative; width: 100%; overflow: hidden; }
        .dg-conveyor-track { display: flex; gap: 0.75rem; width: max-content; }
        @media (min-width: 640px) { .dg-conveyor-track { gap: 1rem; } }
        .dg-conveyor-left .dg-conveyor-track { animation: dgScrollLeft 60s linear infinite; }
        .dg-conveyor:hover .dg-conveyor-track { animation-play-state: paused; }
        @keyframes dgScrollLeft { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .dg-conveyor-card { flex-shrink: 0; width: 200px; cursor: pointer; }
        @media (min-width: 640px) { .dg-conveyor-card { width: 260px; } }
        @media (min-width: 1024px) { .dg-conveyor-card { width: 300px; } }
        @keyframes toast-in { from { opacity: 0; transform: translate(-50%, -20px); } to { opacity: 1; transform: translate(-50%, 0); } }
        .animate-toast-in { animation: toast-in 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
}