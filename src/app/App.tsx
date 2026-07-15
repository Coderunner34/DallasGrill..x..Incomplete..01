import { useState, useEffect, useCallback } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { CartProvider } from '../context/CartContext';
import dallasLogo from '@/imports/DallasLogo-2.png';

function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1700);
    const doneTimer = setTimeout(onComplete, 2300);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#1A1A1A',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s ease-out',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <img
        src={dallasLogo}
        alt="Dallas Grill"
        style={{
          width: 110,
          height: 110,
          objectFit: 'contain',
          borderRadius: '50%',
          marginBottom: 28,
        }}
      />
      <h1
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
          color: '#ffffff',
          letterSpacing: '0.18em',
          lineHeight: 1,
          margin: 0,
        }}
      >
        DALLAS GRILL
      </h1>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.65rem',
          color: '#FF5B22',
          letterSpacing: '0.45em',
          textTransform: 'uppercase',
          marginTop: 12,
        }}
      >
        Eat More. Spend Less.
      </p>

      {/* Progress bar */}
      <div
        style={{
          marginTop: 48,
          width: 180,
          height: 1,
          backgroundColor: '#2a2a2a',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            backgroundColor: '#FF5B22',
            animation: 'dgProgress 1.6s ease-in-out forwards',
          }}
        />
      </div>

      <style>{`
        @keyframes dgProgress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(
    !sessionStorage.getItem('dg_splash_v1')
  );

  const handleComplete = useCallback(() => {
    sessionStorage.setItem('dg_splash_v1', '1');
    setShowSplash(false);
  }, []);

  return (
    <CartProvider>
      {showSplash && <SplashScreen onComplete={handleComplete} />}
      <RouterProvider router={router} />
    </CartProvider>
  );
}
