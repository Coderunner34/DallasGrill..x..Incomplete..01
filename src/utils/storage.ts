
import {
  AppSettings,
  defaultSettings,
  defaultMenuItems,
} from '../data/menuData';

import type { MenuItem } from '../data/menuData';

export type { MenuItem };

/* =========================================================
   DALLAS GRILL — CENTRAL STORAGE SERVICE
   =========================================================

   Features:
   - Safe localStorage access
   - JSON parsing protection
   - Non-destructive version migrations
   - Menu management
   - Cart management
   - Restaurant settings
   - Gallery management
   - Customer records
   - Order history
   - Dalia session storage
   - Storage change notifications
   - Data export and import

   NOTE:
   localStorage is browser/device-specific.
   Production-wide synchronisation requires a backend.
   ========================================================= */


/* =========================================================
   1. STORAGE CONFIGURATION
   ========================================================= */

const STORAGE_KEYS = {
  MENU_ITEMS: 'mobile_kitchen_menu',
  SETTINGS: 'mobile_kitchen_settings',
  CART: 'mobile_kitchen_cart',
  GALLERY: 'mobile_kitchen_gallery',
  ADMIN_PASSWORD: 'mobile_kitchen_admin_password',

  CUSTOMERS: 'dg_customers',
  ORDERS: 'dg_orders',
  DALIA_SESSIONS: 'dg_dalia_sessions',
  DALIA_PREFERENCES: 'dg_dalia_preferences',
  ACTIVITY_LOG: 'dg_activity_log',

  DATA_VERSION: 'data_version',
};

const DATA_VERSION = 'dallas-grill-v85';

const STORAGE_CHANGE_EVENT = 'dallas-grill-storage-change';


/* =========================================================
   2. SHARED TYPES
   ========================================================= */

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface StoredOrder {
  id: string;
  createdAt: string;
  updatedAt?: string;
  status?: string;
  customerId?: string;
  customerName?: string;
  customerPhone?: string;
  items?: CartItem[];
  subtotal?: number;
  deliveryFee?: number;
  total?: number;
  paymentMethod?: string;
  paymentStatus?: string;
  orderType?: string;
  scheduledAt?: string;
  deliveryAddress?: string;
  [key: string]: unknown;
}

export interface StoredCustomer {
  id: string;
  name?: string;
  phone: string;
  email?: string;
  addresses?: string[];
  preferences?: Record<string, unknown>;
  createdAt?: string;
  updatedAt: string;
  [key: string]: unknown;
}

export interface ActivityRecord {
  id: string;
  action: string;
  description?: string;
  createdAt: string;
  [key: string]: unknown;
}

export interface DaliaSession {
  id: string;
  messages?: unknown[];
  createdAt?: string;
  updatedAt: string;
  [key: string]: unknown;
}

export interface DaliaPreferences {
  [key: string]: unknown;
}


/* =========================================================
   3. SAFE STORAGE ACCESS
   ========================================================= */

const getStorage = (): Storage | null => {
  try {
    if (typeof window === 'undefined') {
      return null;
    }

    return window.localStorage;
  } catch (error) {
    console.error('Dallas Grill: Storage is unavailable.', error);
    return null;
  }
};


const notifyStorageChange = (key: string): void => {
  try {
    if (typeof window === 'undefined') return;

    window.dispatchEvent(
      new CustomEvent(STORAGE_CHANGE_EVENT, {
        detail: { key },
      })
    );
  } catch (error) {
    console.warn('Dallas Grill: Could not notify storage listeners.', error);
  }
};


const readRaw = (key: string): string | null => {
  const storage = getStorage();

  if (!storage) return null;

  try {
    return storage.getItem(key);
  } catch (error) {
    console.error(`Dallas Grill: Could not read ${key}.`, error);
    return null;
  }
};


const writeRaw = (key: string, value: string): boolean => {
  const storage = getStorage();

  if (!storage) return false;

  try {
    storage.setItem(key, value);
    notifyStorageChange(key);
    return true;
  } catch (error) {
    console.error(`Dallas Grill: Could not save ${key}.`, error);
    return false;
  }
};


const removeRaw = (key: string): boolean => {
  const storage = getStorage();

  if (!storage) return false;

  try {
    storage.removeItem(key);
    notifyStorageChange(key);
    return true;
  } catch (error) {
    console.error(`Dallas Grill: Could not remove ${key}.`, error);
    return false;
  }
};


/* =========================================================
   4. SAFE JSON HELPERS
   ========================================================= */

const readJSON = <T>(
  key: string,
  fallback: T
): T => {
  const raw = readRaw(key);

  if (!raw) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Dallas Grill: Invalid JSON in ${key}.`, error);
    return fallback;
  }
};


const writeJSON = <T>(
  key: string,
  value: T
): boolean => {
  try {
    const serialized = JSON.stringify(value);

    if (serialized === undefined) {
      return false;
    }

    return writeRaw(key, serialized);
  } catch (error) {
    console.error(`Dallas Grill: Could not serialize ${key}.`, error);
    return false;
  }
};


const isRecord = (
  value: unknown
): value is Record<string, unknown> => {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
};


const isArray = <T>(value: unknown): value is T[] => {
  return Array.isArray(value);
};


const createId = (prefix: string): string => {
  const randomPart =
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  return `${prefix}_${randomPart}`;
};


const getCurrentTimestamp = (): string => {
  return new Date().toISOString();
};


/* =========================================================
   5. STORAGE INITIALIZATION AND MIGRATIONS
   ========================================================= */

export const initializeStorage = (): void => {
  const storage = getStorage();

  if (!storage) return;

  try {
    /*
     * IMPORTANT:
     * A version change must NEVER automatically erase
     * the restaurant's existing menu, settings or records.
     *
     * Only missing data is initialized.
     */

    const menu = readRaw(STORAGE_KEYS.MENU_ITEMS);

    if (!menu) {
      writeJSON(STORAGE_KEYS.MENU_ITEMS, defaultMenuItems);
    }

    const settings = readRaw(STORAGE_KEYS.SETTINGS);

    if (!settings) {
      writeJSON(STORAGE_KEYS.SETTINGS, defaultSettings);
    }

    const cart = readRaw(STORAGE_KEYS.CART);

    if (!cart) {
      writeJSON(STORAGE_KEYS.CART, []);
    }

    const gallery = readRaw(STORAGE_KEYS.GALLERY);

    if (!gallery) {
      writeJSON(STORAGE_KEYS.GALLERY, []);
    }

    const customers = readRaw(STORAGE_KEYS.CUSTOMERS);

    if (!customers) {
      writeJSON(STORAGE_KEYS.CUSTOMERS, []);
    }

    const orders = readRaw(STORAGE_KEYS.ORDERS);

    if (!orders) {
      writeJSON(STORAGE_KEYS.ORDERS, []);
    }

    const sessions = readRaw(STORAGE_KEYS.DALIA_SESSIONS);

    if (!sessions) {
      writeJSON(STORAGE_KEYS.DALIA_SESSIONS, []);
    }

    const preferences = readRaw(STORAGE_KEYS.DALIA_PREFERENCES);

    if (!preferences) {
      writeJSON(STORAGE_KEYS.DALIA_PREFERENCES, {});
    }

    const activity = readRaw(STORAGE_KEYS.ACTIVITY_LOG);

    if (!activity) {
      writeJSON(STORAGE_KEYS.ACTIVITY_LOG, []);
    }

    /*
     * Preserve an existing legacy password.
     *
     * The default is retained for compatibility with
     * older versions of the application. It is NOT secure
     * authentication for a deployed admin dashboard.
     */

    const adminPassword = readRaw(STORAGE_KEYS.ADMIN_PASSWORD);

    if (!adminPassword) {
      writeRaw(STORAGE_KEYS.ADMIN_PASSWORD, 'admin123');
    }

    /*
     * Record the new version without resetting data.
     */

    writeRaw(STORAGE_KEYS.DATA_VERSION, DATA_VERSION);

  } catch (error) {
    console.error('Dallas Grill: Initialization failed.', error);
  }
};


/* =========================================================
   6. MENU MANAGEMENT
   ========================================================= */

export const getMenuItems = (): MenuItem[] => {
  const items = readJSON<unknown>(
    STORAGE_KEYS.MENU_ITEMS,
    defaultMenuItems
  );

  if (!isArray<MenuItem>(items)) {
    return defaultMenuItems;
  }

  return items;
};


export const saveMenuItems = (items: MenuItem[]): boolean => {
  if (!Array.isArray(items)) {
    console.error('Dallas Grill: Menu items must be an array.');
    return false;
  }

  return writeJSON(STORAGE_KEYS.MENU_ITEMS, items);
};


export const addMenuItem = (item: MenuItem): boolean => {
  if (!item || !item.id) {
    console.error('Dallas Grill: A menu item requires an ID.');
    return false;
  }

  const items = getMenuItems();

  const alreadyExists = items.some(
    existing => existing.id === item.id
  );

  if (alreadyExists) {
    console.warn(`Dallas Grill: Menu item ${item.id} already exists.`);
    return false;
  }

  return saveMenuItems([...items, item]);
};


export const updateMenuItem = (
  id: string,
  updatedItem: Partial<MenuItem>
): boolean => {
  if (!id) return false;

  const items = getMenuItems();

  const index = items.findIndex(item => item.id === id);

  if (index === -1) return false;

  const updatedItems = [...items];

  updatedItems[index] = {
    ...updatedItems[index],
    ...updatedItem,
    id: updatedItems[index].id,
  };

  return saveMenuItems(updatedItems);
};


export const deleteMenuItem = (id: string): boolean => {
  if (!id) return false;

  const items = getMenuItems();

  return saveMenuItems(
    items.filter(item => item.id !== id)
  );
};


export const getMenuItemById = (
  id: string
): MenuItem | undefined => {
  return getMenuItems().find(item => item.id === id);
};


export const getAvailableMenuItems = (): MenuItem[] => {
  return getMenuItems().filter(item => {
    const record = item as unknown as Record<string, unknown>;

    return (
      record.isAvailable !== false &&
      record.available !== false &&
      record.isActive !== false
    );
  });
};


/* =========================================================
   7. RESTAURANT SETTINGS
   ========================================================= */

export const getSettings = (): AppSettings => {
  const savedSettings = readJSON<unknown>(
    STORAGE_KEYS.SETTINGS,
    defaultSettings
  );

  if (!isRecord(savedSettings)) {
    return defaultSettings;
  }

  /*
   * Merge saved settings with defaults.
   * This allows newly introduced settings to receive
   * default values without deleting existing settings.
   */

  return {
    ...defaultSettings,
    ...savedSettings,
  } as AppSettings;
};


export const saveSettings = (
  settings: AppSettings
): boolean => {
  if (!isRecord(settings)) {
    console.error('Dallas Grill: Invalid settings.');
    return false;
  }

  return writeJSON(STORAGE_KEYS.SETTINGS, settings);
};


export const updateSettings = (
  updates: Partial<AppSettings>
): boolean => {
  const currentSettings = getSettings();

  const updatedSettings = {
    ...currentSettings,
    ...updates,
  };

  return saveSettings(updatedSettings);
};


/* =========================================================
   8. CART MANAGEMENT
   ========================================================= */

const getCartSignature = (item: MenuItem): string => {
  /*
   * Customisations are included so two differently
   * customised meals do not automatically merge.
   */

  const record = item as unknown as Record<string, unknown>;

  const spice = record.selectedSpice ?? null;
  const addOns = record.selectedAddOns ?? null;
  const extras = record.extras ?? null;

  return JSON.stringify({
    id: item.id,
    spice,
    addOns,
    extras,
  });
};


export const getCart = (): CartItem[] => {
  const cart = readJSON<unknown>(
    STORAGE_KEYS.CART,
    []
  );

  if (!isArray<CartItem>(cart)) {
    return [];
  }

  return cart.filter(item => {
    return (
      isRecord(item) &&
      typeof item.id === 'string' &&
      typeof item.quantity === 'number' &&
      Number.isFinite(item.quantity) &&
      item.quantity > 0
    );
  });
};


export const saveCart = (cart: CartItem[]): boolean => {
  if (!Array.isArray(cart)) {
    console.error('Dallas Grill: Cart must be an array.');
    return false;
  }

  return writeJSON(STORAGE_KEYS.CART, cart);
};


export const addToCart = (item: MenuItem): boolean => {
  if (!item || !item.id) {
    console.error('Dallas Grill: Invalid cart item.');
    return false;
  }

  const cart = getCart();

  const signature = getCartSignature(item);

  const existingIndex = cart.findIndex(cartItem => {
    return getCartSignature(cartItem) === signature;
  });

  if (existingIndex !== -1) {
    const updatedCart = [...cart];

    updatedCart[existingIndex] = {
      ...updatedCart[existingIndex],
      quantity: updatedCart[existingIndex].quantity + 1,
    };

    return saveCart(updatedCart);
  }

  return saveCart([
    ...cart,
    {
      ...item,
      quantity: 1,
    },
  ]);
};


export const updateCartItemQuantity = (
  id: string,
  quantity: number
): boolean => {
  if (!id || !Number.isFinite(quantity)) {
    return false;
  }

  if (quantity <= 0) {
    return removeFromCart(id);
  }

  const cart = getCart();

  const updatedCart = cart.map(item => {
    if (item.id === id) {
      return {
        ...item,
        quantity: Math.floor(quantity),
      };
    }

    return item;
  });

  return saveCart(updatedCart);
};


export const removeFromCart = (id: string): boolean => {
  if (!id) return false;

  const cart = getCart();

  return saveCart(
    cart.filter(item => item.id !== id)
  );
};


export const clearCart = (): boolean => {
  return saveCart([]);
};


export const getCartTotal = (): number => {
  return getCart().reduce((total, item) => {
    const price = Number(item.price);
    const quantity = Number(item.quantity);

    if (!Number.isFinite(price) || !Number.isFinite(quantity)) {
      return total;
    }

    return total + price * quantity;
  }, 0);
};


export const getCartCount = (): number => {
  return getCart().reduce((count, item) => {
    return count + item.quantity;
  }, 0);
};


/* =========================================================
   9. GALLERY MANAGEMENT
   ========================================================= */

export const getGalleryImages = (): string[] => {
  const gallery = readJSON<unknown>(
    STORAGE_KEYS.GALLERY,
    []
  );

  if (!isArray<string>(gallery)) {
    return [];
  }

  return gallery.filter(
    image => typeof image === 'string'
  );
};


export const saveGalleryImages = (
  images: string[]
): boolean => {
  if (!Array.isArray(images)) return false;

  return writeJSON(STORAGE_KEYS.GALLERY, images);
};


export const addGalleryImage = (
  imageUrl: string
): boolean => {
  if (!imageUrl || typeof imageUrl !== 'string') {
    return false;
  }

  const gallery = getGalleryImages();

  if (gallery.includes(imageUrl)) {
    return false;
  }

  return saveGalleryImages([
    ...gallery,
    imageUrl,
  ]);
};


export const deleteGalleryImage = (
  imageUrl: string
): boolean => {
  const gallery = getGalleryImages();

  return saveGalleryImages(
    gallery.filter(image => image !== imageUrl)
  );
};


/* =========================================================
   10. CUSTOMER MANAGEMENT
   ========================================================= */

export const getCustomers = (): StoredCustomer[] => {
  const customers = readJSON<unknown>(
    STORAGE_KEYS.CUSTOMERS,
    []
  );

  if (!isArray<StoredCustomer>(customers)) {
    return [];
  }

  return customers.filter(customer => {
    return (
      isRecord(customer) &&
      typeof customer.id === 'string' &&
      typeof customer.phone === 'string'
    );
  });
};


export const getCustomerByPhone = (
  phone: string
): StoredCustomer | undefined => {
  const normalizedPhone = phone.replace(/\s+/g, '');

  return getCustomers().find(customer => {
    return customer.phone.replace(/\s+/g, '') === normalizedPhone;
  });
};


export const getCustomerById = (
  id: string
): StoredCustomer | undefined => {
  return getCustomers().find(customer => customer.id === id);
};


export const saveCustomer = (
  customer: Partial<StoredCustomer> & { phone: string }
): StoredCustomer | null => {
  if (!customer.phone || !customer.phone.trim()) {
    console.error('Dallas Grill: Customer phone is required.');
    return null;
  }

  const customers = getCustomers();

  const normalizedPhone = customer.phone.replace(/\s+/g, '');

  const existingIndex = customers.findIndex(existing => {
    return existing.phone.replace(/\s+/g, '') === normalizedPhone;
  });

  const now = getCurrentTimestamp();

  let savedCustomer: StoredCustomer;

  if (existingIndex !== -1) {
    const existing = customers[existingIndex];

    savedCustomer = {
      ...existing,
      ...customer,
      id: existing.id,
      phone: customer.phone,
      updatedAt: now,
    };

    customers[existingIndex] = savedCustomer;
  } else {
    savedCustomer = {
      ...customer,
      id: customer.id || createId('customer'),
      phone: customer.phone,
      createdAt: now,
      updatedAt: now,
    };

    customers.push(savedCustomer);
  }

  const success = writeJSON(
    STORAGE_KEYS.CUSTOMERS,
    customers
  );

  return success ? savedCustomer : null;
};


export const deleteCustomer = (id: string): boolean => {
  const customers = getCustomers();

  return writeJSON(
    STORAGE_KEYS.CUSTOMERS,
    customers.filter(customer => customer.id !== id)
  );
};


/* =========================================================
   11. ORDER MANAGEMENT
   ========================================================= */

export const getOrders = (): StoredOrder[] => {
  const orders = readJSON<unknown>(
    STORAGE_KEYS.ORDERS,
    []
  );

  if (!isArray<StoredOrder>(orders)) {
    return [];
  }

  return orders.filter(order => {
    return (
      isRecord(order) &&
      typeof order.id === 'string'
    );
  });
};


export const getOrderById = (
  id: string
): StoredOrder | undefined => {
  return getOrders().find(order => order.id === id);
};


export const saveOrders = (
  orders: StoredOrder[]
): boolean => {
  if (!Array.isArray(orders)) return false;

  return writeJSON(STORAGE_KEYS.ORDERS, orders);
};


export const saveOrder = (
  order: Partial<StoredOrder>
): StoredOrder | null => {
  if (!order || typeof order !== 'object') {
    return null;
  }

  const now = getCurrentTimestamp();

  const savedOrder: StoredOrder = {
    ...order,
    id: order.id || createId('order'),
    createdAt: order.createdAt || now,
    updatedAt: now,
  };

  const orders = getOrders();

  const existingIndex = orders.findIndex(
    existing => existing.id === savedOrder.id
  );

  if (existingIndex !== -1) {
    orders[existingIndex] = {
      ...orders[existingIndex],
      ...savedOrder,
    };
  } else {
    orders.unshift(savedOrder);
  }

  const success = saveOrders(orders);

  return success ? savedOrder : null;
};


export const updateOrder = (
  id: string,
  updates: Partial<StoredOrder>
): boolean => {
  if (!id) return false;

  const orders = getOrders();

  const index = orders.findIndex(order => order.id === id);

  if (index === -1) return false;

  orders[index] = {
    ...orders[index],
    ...updates,
    id: orders[index].id,
    updatedAt: getCurrentTimestamp(),
  };

  return saveOrders(orders);
};


export const updateOrderStatus = (
  id: string,
  status: string
): boolean => {
  if (!status.trim()) return false;

  return updateOrder(id, { status });
};


export const getCustomerOrders = (
  customerId: string
): StoredOrder[] => {
  return getOrders().filter(
    order => order.customerId === customerId
  );
};


export const getOrdersByPhone = (
  phone: string
): StoredOrder[] => {
  const normalizedPhone = phone.replace(/\s+/g, '');

  return getOrders().filter(order => {
    return (
      typeof order.customerPhone === 'string' &&
      order.customerPhone.replace(/\s+/g, '') === normalizedPhone
    );
  });
};


export const deleteOrder = (id: string): boolean => {
  const orders = getOrders();

  return saveOrders(
    orders.filter(order => order.id !== id)
  );
};


/* =========================================================
   12. DALIA SESSION STORAGE
   ========================================================= */

export const getDaliaSessions = (): DaliaSession[] => {
  const sessions = readJSON<unknown>(
    STORAGE_KEYS.DALIA_SESSIONS,
    []
  );

  if (!isArray<DaliaSession>(sessions)) {
    return [];
  }

  return sessions.filter(session => {
    return (
      isRecord(session) &&
      typeof session.id === 'string'
    );
  });
};


export const getDaliaSession = (
  id: string
): DaliaSession | undefined => {
  return getDaliaSessions().find(
    session => session.id === id
  );
};


export const saveDaliaSession = (
  session: Partial<DaliaSession>
): DaliaSession | null => {
  if (!session) return null;

  const now = getCurrentTimestamp();

  const savedSession: DaliaSession = {
    ...session,
    id: session.id || createId('dalia'),
    updatedAt: now,
  };

  const sessions = getDaliaSessions();

  const index = sessions.findIndex(
    existing => existing.id === savedSession.id
  );

  if (index !== -1) {
    sessions[index] = {
      ...sessions[index],
      ...savedSession,
    };
  } else {
    sessions.unshift(savedSession);
  }

  const success = writeJSON(
    STORAGE_KEYS.DALIA_SESSIONS,
    sessions
  );

  return success ? savedSession : null;
};


export const deleteDaliaSession = (
  id: string
): boolean => {
  const sessions = getDaliaSessions();

  return writeJSON(
    STORAGE_KEYS.DALIA_SESSIONS,
    sessions.filter(session => session.id !== id)
  );
};


export const getDaliaPreferences = (): DaliaPreferences => {
  const preferences = readJSON<unknown>(
    STORAGE_KEYS.DALIA_PREFERENCES,
    {}
  );

  return isRecord(preferences) ? preferences : {};
};


export const saveDaliaPreferences = (
  preferences: DaliaPreferences
): boolean => {
  if (!isRecord(preferences)) return false;

  return writeJSON(
    STORAGE_KEYS.DALIA_PREFERENCES,
    preferences
  );
};


export const updateDaliaPreferences = (
  updates: DaliaPreferences
): boolean => {
  return saveDaliaPreferences({
    ...getDaliaPreferences(),
    ...updates,
  });
};


/* =========================================================
   13. ADMIN PASSWORD — LEGACY COMPATIBILITY
   ========================================================= */

/*
 * These functions are retained so older components continue
 * working. They are NOT secure authentication.
 *
 * A production admin system must authenticate on a backend.
 */

export const checkAdminPassword = (
  password: string
): boolean => {
  const storedPassword = readRaw(
    STORAGE_KEYS.ADMIN_PASSWORD
  );

  return Boolean(
    storedPassword &&
    password === storedPassword
  );
};


export const updateAdminPassword = (
  newPassword: string
): boolean => {
  if (!newPassword || newPassword.length < 8) {
    console.error(
      'Dallas Grill: Password must contain at least 8 characters.'
    );

    return false;
  }

  return writeRaw(
    STORAGE_KEYS.ADMIN_PASSWORD,
    newPassword
  );
};


/* =========================================================
   14. ACTIVITY LOG
   ========================================================= */

export const getActivityLog = (): ActivityRecord[] => {
  const records = readJSON<unknown>(
    STORAGE_KEYS.ACTIVITY_LOG,
    []
  );

  if (!isArray<ActivityRecord>(records)) {
    return [];
  }

  return records.filter(record => {
    return (
      isRecord(record) &&
      typeof record.id === 'string' &&
      typeof record.action === 'string'
    );
  });
};


export const addActivityLog = (
  action: string,
  description?: string,
  extraData: Record<string, unknown> = {}
): ActivityRecord | null => {
  if (!action.trim()) return null;

  const record: ActivityRecord = {
    ...extraData,
    id: createId('activity'),
    action,
    description,
    createdAt: getCurrentTimestamp(),
  };

  const records = getActivityLog();

  records.unshift(record);

  /*
   * Keep the most recent 500 records on this device.
   */

  const success = writeJSON(
    STORAGE_KEYS.ACTIVITY_LOG,
    records.slice(0, 500)
  );

  return success ? record : null;
};


/* =========================================================
   15. STORAGE CHANGE LISTENERS
   ========================================================= */

/*
 * Subscribe to changes made through this storage service.
 *
 * Example:
 *
 * const unsubscribe = subscribeToStorageChanges((key) => {
 *   console.log('Storage changed:', key);
 * });
 *
 * unsubscribe();
 */

export const subscribeToStorageChanges = (
  callback: (key: string) => void
): (() => void) => {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleCustomChange = (event: Event): void => {
    const customEvent = event as CustomEvent<{ key?: string }>;

    if (customEvent.detail?.key) {
      callback(customEvent.detail.key);
    }
  };

  const handleBrowserStorageChange = (
    event: StorageEvent
  ): void => {
    if (event.key) {
      callback(event.key);
    }
  };

  window.addEventListener(
    STORAGE_CHANGE_EVENT,
    handleCustomChange
  );

  window.addEventListener(
    'storage',
    handleBrowserStorageChange
  );

  return () => {
    window.removeEventListener(
      STORAGE_CHANGE_EVENT,
      handleCustomChange
    );

    window.removeEventListener(
      'storage',
      handleBrowserStorageChange
    );
  };
};


/* =========================================================
   16. DATA EXPORT AND RESTORE
   ========================================================= */

export interface DallasGrillBackup {
  version: string;
  exportedAt: string;
  menuItems: MenuItem[];
  settings: AppSettings;
  cart: CartItem[];
  gallery: string[];
  customers: StoredCustomer[];
  orders: StoredOrder[];
  daliaSessions: DaliaSession[];
  daliaPreferences: DaliaPreferences;
  activityLog: ActivityRecord[];
}


export const exportAllData = (): DallasGrillBackup => {
  return {
    version: DATA_VERSION,
    exportedAt: getCurrentTimestamp(),

    menuItems: getMenuItems(),
    settings: getSettings(),
    cart: getCart(),
    gallery: getGalleryImages(),

    customers: getCustomers(),
    orders: getOrders(),

    daliaSessions: getDaliaSessions(),
    daliaPreferences: getDaliaPreferences(),

    activityLog: getActivityLog(),
  };
};


export const restoreAllData = (
  backup: Partial<DallasGrillBackup>
): boolean => {
  if (!isRecord(backup)) {
    console.error('Dallas Grill: Invalid backup file.');
    return false;
  }

  /*
   * Validate all supplied collections before writing.
   * Missing fields are left unchanged.
   */

  const writes: Array<{
    key: string;
    value: unknown;
    valid: boolean;
  }> = [];

  if (backup.menuItems !== undefined) {
    writes.push({
      key: STORAGE_KEYS.MENU_ITEMS,
      value: backup.menuItems,
      valid: Array.isArray(backup.menuItems),
    });
  }

  if (backup.settings !== undefined) {
    writes.push({
      key: STORAGE_KEYS.SETTINGS,
      value: backup.settings,
      valid: isRecord(backup.settings),
    });
  }

  if (backup.cart !== undefined) {
    writes.push({
      key: STORAGE_KEYS.CART,
      value: backup.cart,
      valid: Array.isArray(backup.cart),
    });
  }

  if (backup.gallery !== undefined) {
    writes.push({
      key: STORAGE_KEYS.GALLERY,
      value: backup.gallery,
      valid: Array.isArray(backup.gallery),
    });
  }

  if (backup.customers !== undefined) {
    writes.push({
      key: STORAGE_KEYS.CUSTOMERS,
      value: backup.customers,
      valid: Array.isArray(backup.customers),
    });
  }

  if (backup.orders !== undefined) {
    writes.push({
      key: STORAGE_KEYS.ORDERS,
      value: backup.orders,
      valid: Array.isArray(backup.orders),
    });
  }

  if (backup.daliaSessions !== undefined) {
    writes.push({
      key: STORAGE_KEYS.DALIA_SESSIONS,
      value: backup.daliaSessions,
      valid: Array.isArray(backup.daliaSessions),
    });
  }

  if (backup.daliaPreferences !== undefined) {
    writes.push({
      key: STORAGE_KEYS.DALIA_PREFERENCES,
      value: backup.daliaPreferences,
      valid: isRecord(backup.daliaPreferences),
    });
  }

  if (backup.activityLog !== undefined) {
    writes.push({
      key: STORAGE_KEYS.ACTIVITY_LOG,
      value: backup.activityLog,
      valid: Array.isArray(backup.activityLog),
    });
  }

  if (writes.some(write => !write.valid)) {
    console.error(
      'Dallas Grill: Backup contains invalid data. Nothing was restored.'
    );

    return false;
  }

  /*
   * Validate everything first, then perform the writes.
   */

  for (const write of writes) {
    const success = writeJSON(write.key, write.value);

    if (!success) {
      console.error(
        `Dallas Grill: Could not restore ${write.key}.`
      );

      return false;
    }
  }

  return true;
};


/* =========================================================
   17. STORAGE INFORMATION
   ========================================================= */

export const getStorageVersion = (): string | null => {
  return readRaw(STORAGE_KEYS.DATA_VERSION);
};


export const getStorageStatus = () => {
  const storage = getStorage();

  if (!storage) {
    return {
      available: false,
      version: null,
    };
  }

  return {
    available: true,
    version: getStorageVersion(),
  };
};


/* =========================================================
   18. INITIALIZE STORAGE
   ========================================================= */

/*
 * Call initializeStorage() once when the application starts.
 * It is safe to call more than once.
 */

