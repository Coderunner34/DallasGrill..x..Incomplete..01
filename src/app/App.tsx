
import { useState, useEffect, useCallback } from 'react';
import { RouterProvider } from 'react-router';

import { router } from './routes';

import { CartProvider } from '../context/CartContext';
import { OrderModeProvider } from '../context/OrderModeContext';

import dallasLogo from '../imports/dallasGrill.png';

const SPLASH_STORAGE_KEY = 'dg_splash_v1';

function hasSeenSplash(): boolean {
  try {
    return sessionStorage.getItem(SPLASH_STORAGE_KEY) === '1';
  } catch {
    // If browser storage is unavailable, show the splash normally.
    return false;
  }
}

function SplashScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1700);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2300);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading Dallas Grill"
      aria-live="polite"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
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
        alt="Dallas Grill logo"
        width={110}
        height={110}
        fetchPriority="high"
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

      <div
        aria-hidden="true"
        style={{
          marginTop: 48,
          width: 180,
          height: 2,
          backgroundColor: '#2a2a2a',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: '100%',
            backgroundColor: '#FF5B22',
            transformOrigin: 'left',
            animation: 'dgProgress 1.6s ease-in-out forwards',
          }}
        />
      </div>

      <style>
        {`
          @keyframes dgProgress {
            from {
              transform: scaleX(0);
            }
            to {
              transform: scaleX(1);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              transition-duration: 0.01ms !important;
            }
          }
        `}
      </style>
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(
    () => !hasSeenSplash()
  );

  const handleComplete = useCallback(() => {
    try {
      sessionStorage.setItem(SPLASH_STORAGE_KEY, '1');
    } catch {
      // The app should still work if session storage is unavailable.
    }

    setShowSplash(false);
  }, []);

  return (
    <CartProvider>
      <OrderModeProvider>
        {showSplash && (
          <SplashScreen onComplete={handleComplete} />
        )}

        <RouterProvider router={router} />
      </OrderModeProvider>
    </CartProvider>
  );
}
