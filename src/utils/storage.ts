import { MenuItem, AppSettings, defaultSettings, defaultMenuItems } from '../data/menuData';

const STORAGE_KEYS = {
  MENU_ITEMS: 'mobile_kitchen_menu',
  SETTINGS: 'mobile_kitchen_settings',
  CART: 'mobile_kitchen_cart',
  GALLERY: 'mobile_kitchen_gallery',
  ADMIN_PASSWORD: 'mobile_kitchen_admin_password',
};

const DATA_VERSION = 'dallas-grill-v2';

export const initializeStorage = () => {
  const storedVersion = localStorage.getItem('data_version');
  if (storedVersion !== DATA_VERSION) {
    localStorage.setItem(STORAGE_KEYS.MENU_ITEMS, JSON.stringify(defaultMenuItems));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaultSettings));
    localStorage.setItem(STORAGE_KEYS.ADMIN_PASSWORD, 'admin123');
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify([]));
    localStorage.setItem('data_version', DATA_VERSION);
    return;
  }
  if (!localStorage.getItem(STORAGE_KEYS.MENU_ITEMS)) {
    localStorage.setItem(STORAGE_KEYS.MENU_ITEMS, JSON.stringify(defaultMenuItems));
  }
  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaultSettings));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ADMIN_PASSWORD)) {
    localStorage.setItem(STORAGE_KEYS.ADMIN_PASSWORD, 'admin123');
  }
  if (!localStorage.getItem(STORAGE_KEYS.CART)) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.GALLERY)) {
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify([]));
  }
};

// Menu Items
export const getMenuItems = (): MenuItem[] => {
  const items = localStorage.getItem(STORAGE_KEYS.MENU_ITEMS);
  return items ? JSON.parse(items) : defaultMenuItems;
};

export const saveMenuItems = (items: MenuItem[]) => {
  localStorage.setItem(STORAGE_KEYS.MENU_ITEMS, JSON.stringify(items));
};

export const addMenuItem = (item: MenuItem) => {
  const items = getMenuItems();
  items.push(item);
  saveMenuItems(items);
};

export const updateMenuItem = (id: string, updatedItem: Partial<MenuItem>) => {
  const items = getMenuItems();
  const index = items.findIndex(item => item.id === id);
  if (index !== -1) {
    items[index] = { ...items[index], ...updatedItem };
    saveMenuItems(items);
  }
};

export const deleteMenuItem = (id: string) => {
  const items = getMenuItems();
  const filtered = items.filter(item => item.id !== id);
  saveMenuItems(filtered);
};

// Settings
export const getSettings = (): AppSettings => {
  const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return settings ? JSON.parse(settings) : defaultSettings;
};

export const saveSettings = (settings: AppSettings) => {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
};

// Cart
export interface CartItem extends MenuItem {
  quantity: number;
}

export const getCart = (): CartItem[] => {
  const cart = localStorage.getItem(STORAGE_KEYS.CART);
  return cart ? JSON.parse(cart) : [];
};

export const saveCart = (cart: CartItem[]) => {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
};

export const addToCart = (item: MenuItem) => {
  const cart = getCart();
  const existingItem = cart.find(cartItem => cartItem.id === item.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  
  saveCart(cart);
};

export const updateCartItemQuantity = (id: string, quantity: number) => {
  const cart = getCart();
  const item = cart.find(cartItem => cartItem.id === id);
  
  if (item) {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      item.quantity = quantity;
      saveCart(cart);
    }
  }
};

export const removeFromCart = (id: string) => {
  const cart = getCart();
  const filtered = cart.filter(item => item.id !== id);
  saveCart(filtered);
};

export const clearCart = () => {
  saveCart([]);
};

export const getCartTotal = (): number => {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const getCartCount = (): number => {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
};

// Gallery
export const getGalleryImages = (): string[] => {
  const gallery = localStorage.getItem(STORAGE_KEYS.GALLERY);
  return gallery ? JSON.parse(gallery) : [];
};

export const addGalleryImage = (imageUrl: string) => {
  const gallery = getGalleryImages();
  gallery.push(imageUrl);
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery));
};

export const deleteGalleryImage = (imageUrl: string) => {
  const gallery = getGalleryImages();
  const filtered = gallery.filter(img => img !== imageUrl);
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(filtered));
};

// Admin
export const checkAdminPassword = (password: string): boolean => {
  const storedPassword = localStorage.getItem(STORAGE_KEYS.ADMIN_PASSWORD);
  return password === storedPassword;
};

export const updateAdminPassword = (newPassword: string) => {
  localStorage.setItem(STORAGE_KEYS.ADMIN_PASSWORD, newPassword);
};