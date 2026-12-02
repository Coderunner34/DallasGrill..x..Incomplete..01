import React from 'react';

// The Bold, Geometric Display Font (Headers, Prices)
export const displayFont: React.CSSProperties = {
  fontFamily: "'Outfit', sans-serif",
  fontWeight: 800, // Extra bold for that Uber Eats feel
  letterSpacing: '-0.02em', // Tight letter spacing looks premium
};

// The Clean, Friendly UI Font (Body, Buttons, Labels)
export const bodyFont: React.CSSProperties = {
  fontFamily: "'Manrope', sans-serif",
  fontWeight: 500,
};

// You can keep these if you don't want to change every file immediately, 
// but point them to the new fonts so the whole app updates instantly.
export const bebas = displayFont; 
export const inter = bodyFont;