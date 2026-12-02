import { MenuItem } from '../utils/storage';

export type Rail = {
  id: string;
  kicker: string;
  heading: string;
  predicate: (item: MenuItem) => boolean;
  viewAllHref: string;
  /** Only show this rail between these local hours, e.g. [6, 11) */
  hours?: [number, number];
};

/**
 * Curated rails — each one is *coherent*: kicker, heading, and cards agree.
 * Order matters: the first matching rail is the deterministic first paint.
 * Time-aware rails are filtered at runtime via `hours`.
 */
export const RAILS: Rail[] = [
  {
    id: 'fan-favs',
    kicker: 'Fan Favorites',
    heading: "Everyone's ordering this",
    predicate: (i) => i.labels?.includes('Popular') === true && i.available !== false,
    viewAllHref: '/menu',
  },
  {
    id: 'sweet-crispy',
    kicker: 'Sweet & Crispy',
    heading: 'What Kiambu is snacking on',
    predicate: (i) =>
      i.available !== false &&
      (i.category === 'bites' ||
        i.category === 'sweets' ||
        i.category === 'coffee' ||
        i.category === 'beverages' ||
        i.labels?.some((l) => /sweet|snack|juice|ice|shawarma/i.test(l)) === true),
    viewAllHref: '/menu?category=bites',
  },
  {
    id: 'straight-off-grill',
    kicker: 'Straight off the Grill',
    heading: 'Charcoal-fired, always fresh',
    predicate: (i) =>
      i.available !== false &&
      ['beef', 'goat', 'chicken', 'fish'].includes(i.category),
    viewAllHref: '/menu?category=beef',
    hours: [11, 22],
  },
  {
    id: 'sharing',
    kicker: 'Perfect for Sharing',
    heading: 'Built for the table',
    predicate: (i) => i.available !== false && i.category === 'platters',
    viewAllHref: '/menu?category=platters',
    hours: [17, 23],
  },
  {
    id: 'breakfast',
    kicker: 'Breakfast O’Clock',
    heading: 'Start strong',
    predicate: (i) => i.available !== false && i.category === 'breakfast',
    viewAllHref: '/menu?category=breakfast',
    hours: [6, 11],
  },
  {
    id: 'under-500',
    kicker: 'Under KES 500',
    heading: 'Big flavour, small spend',
    predicate: (i) => i.available !== false && i.price < 500,
    viewAllHref: '/menu',
  },
  {
    id: 'new',
    kicker: 'New on the Menu',
    heading: 'Fresh additions',
    predicate: (i) => i.available !== false && i.labels?.includes('New') === true,
    viewAllHref: '/menu',
  },
];