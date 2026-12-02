import { useEffect, useMemo, useRef, useState } from 'react';
import { MenuItem } from '../utils/storage';
import { Rail } from '../data/homeRails';
const ROTATE_MS = 25_000;
const FADE_MS = 300;
const MIN_ITEMS = 3;

export function useRotatingRail(
  menuItems: MenuItem[],
  rails: Rail[],
  sectionRef: React.RefObject<HTMLElement | null>
) {
  const [railIndex, setRailIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = useRef(false);

  // Detect reduced-motion once
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.current = mq.matches;
    const handler = (e: MediaQueryListEvent) => { reducedMotion.current = e.matches; };
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  // Filter rails by time-of-day
  const activeRails = useMemo(() => {
    const hour = new Date().getHours();
    return rails.filter((r) => {
      if (!r.hours) return true;
      const [start, end] = r.hours;
      return start < end ? hour >= start && hour < end : hour >= start || hour < end;
    });
  }, [rails]);

  // Pick the current rail; skip any that don't have at least MIN_ITEMS
  const { activeRail, railItems } = useMemo(() => {
    if (activeRails.length === 0) {
      return { activeRail: rails[0], railItems: [] as MenuItem[] };
    }
    for (let offset = 0; offset < activeRails.length; offset++) {
      const candidate = activeRails[(railIndex + offset) % activeRails.length];
      const items = menuItems.filter(candidate.predicate).slice(0, 3);
      if (items.length >= MIN_ITEMS) {
        return { activeRail: candidate, railItems: items };
      }
    }
    // Fallback: whatever the first rail yields, even if < MIN_ITEMS
    const fallback = activeRails[railIndex % activeRails.length];
    return {
      activeRail: fallback,
      railItems: menuItems.filter(fallback.predicate).slice(0, 3),
    };
  }, [activeRails, railIndex, menuItems, rails]);

  // Track section visibility
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting && entry.intersectionRatio >= 0.5),
      { threshold: [0, 0.5, 1] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionRef]);

  // Rotate only while visible AND not reduced-motion
  useEffect(() => {
    if (!isVisible || reducedMotion.current || activeRails.length <= 1) return;

    const interval = setInterval(() => {
      if (reducedMotion.current) return;
      if (reducedMotion.current) return;
      setIsLoading(true);
      const timeout = setTimeout(() => {
        setRailIndex((i) => (i + 1) % activeRails.length);
        setIsLoading(false);
      }, FADE_MS);
      // store the timeout so the cleanup below can clear it if needed
      (interval as any)._fadeTimeout = timeout;
    }, ROTATE_MS);

    return () => {
      clearInterval(interval);
      const t = (interval as any)._fadeTimeout as ReturnType<typeof setTimeout> | undefined;
      if (t) clearTimeout(t);
    };
  }, [isVisible, activeRails.length]);

  return { activeRail, railItems, isLoading };
}