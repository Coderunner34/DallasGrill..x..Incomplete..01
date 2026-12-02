// src/app/pages/Checkout.tsx
import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate, Link } from 'react-router';
import {
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Phone,
  User,
  CreditCard,
  ChevronLeft,
  AlertCircle,
  MessageCircle,
  Plus,
  Minus,
  ArrowRight,
  Clock,
  Calendar,
  Navigation,
  CloudRain,
  Sun,
  Cloud,
  Timer,
  UtensilsCrossed,
  ShoppingBag,
  Truck,
  History,
  Sparkles,
  LocateFixed,
  Copy,
  Check,
  X,
  RefreshCw,
  MapPinned,
  Wallet,
  Bell,
  Info,
  Coffee,
  PackageCheck,
  ClipboardList,
} from 'lucide-react';

import { useCart } from '../../context/CartContext';
import { useOrderMode, OrderMode } from '../../context/OrderModeContext';
import { getMenuItems, MenuItem } from '../../utils/storage';
import { toast } from 'sonner';

const ORANGE = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const CREAM = '#F8F6F3';

const inter: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
};

const bebas: React.CSSProperties = {
  fontFamily: "'Bebas Neue', sans-serif",
};

const WHATSAPP_NUMBER = '254117623326';
const WHATSAPP_DISPLAY = '0117 623326';
const MPESA_TILL = '3534818';

const CUSTOMER_STORAGE_KEY = 'dg_customer';
const CHECKOUT_DRAFT_KEY = 'dg_checkout_draft';
const ORDER_HISTORY_KEY = 'dg_orders';
const NOTIFICATION_KEY = 'dg_checkout_notifications';

type DeliveryZone = {
  id: number;
  name: string;
  distance: string;
  fee: number;
  eta: string;
};

type CustomerDetails = {
  name: string;
  phone: string;
  address: string;
  landmark: string;
};

type DeliveryPin = {
  latitude: number;
  longitude: number;
  accuracy: number;
  capturedAt: string;
};

type WeatherData = {
  temperature: number;
  apparentTemperature: number;
  precipitationProbability: number;
  weatherCode: number;
  windSpeed: number;
  description: string;
  isRainy: boolean;
  isLoading: boolean;
  updatedAt?: string;
};

type OrderRecord = {
  id: string;
  date: string;
  status: string;
  name: string;
  phone: string;
  mode: string;
  address?: string;
  landmark?: string;
  zone?: string;
  paymentMethod: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  scheduledFor: string;
  notes: string;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
    selectedSpice?: string;
    selectedAddOns?: string[];
  }>;
};

type CheckoutDraft = {
  name: string;
  phone: string;
  address: string;
  landmark: string;
  notes: string;
  zone: number;
  paymentMethod: string;
  scheduledMode: 'asap' | 'scheduled';
  scheduledDateTime: string;
  pin: DeliveryPin | null;
};

const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 0,
    name: 'Zone 1',
    distance: '0–2 km',
    fee: 0,
    eta: '15–25 min',
  },
  {
    id: 1,
    name: 'Zone 2',
    distance: '2–5 km',
    fee: 50,
    eta: '20–35 min',
  },
  {
    id: 2,
    name: 'Zone 3',
    distance: '5–10 km',
    fee: 100,
    eta: '30–45 min',
  },
  {
    id: 3,
    name: 'Zone 4',
    distance: '10–15 km',
    fee: 150,
    eta: '40–55 min',
  },
  {
    id: 4,
    name: 'Zone 5',
    distance: '15–20 km',
    fee: 200,
    eta: '50–70 min',
  },
];

const PAYMENT_METHODS = [
  {
    id: 'mpesa',
    label: 'M-Pesa',
    description: 'Pay using the Dallas Grill Till number',
    icon: Phone,
  },
  {
    id: 'cash',
    label: 'Cash',
    description: 'Pay when your order is received',
    icon: Wallet,
  },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable or full. Checkout should still work.
  }
}

function money(value: number): string {
  return `KES ${Number(value || 0).toLocaleString('en-KE')}`;
}

function getLocalDateTimeValue(date = new Date()): string {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function formatDateTime(value: string): string {
  if (!value) return 'Not scheduled';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString('en-KE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function normalisePhone(phone: string): string {
  let value = phone.replace(/[^\d+]/g, '');

  if (value.startsWith('+')) value = value.slice(1);
  if (value.startsWith('0')) value = `254${value.slice(1)}`;
  if (value.startsWith('7') || value.startsWith('1')) {
    value = `254${value}`;
  }

  return value;
}

function validKenyanPhone(phone: string): boolean {
  const value = normalisePhone(phone);
  return /^254[17]\d{8}$/.test(value);
}

function getWeatherDescription(code: number): string {
  if (code === 0) return 'Clear skies';
  if ([1, 2].includes(code)) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if ([45, 48].includes(code)) return 'Misty conditions';
  if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle';
  if ([61, 63, 65, 66, 67].includes(code)) return 'Rain';
  if ([71, 73, 75, 77].includes(code)) return 'Snow';
  if ([80, 81, 82].includes(code)) return 'Rain showers';
  if ([85, 86].includes(code)) return 'Snow showers';
  if ([95, 96, 99].includes(code)) return 'Thunderstorms';

  return 'Current local conditions';
}

function isRainCode(code: number): boolean {
  return [
    51, 53, 55, 56, 57,
    61, 63, 65, 66, 67,
    80, 81, 82, 95, 96, 99,
  ].includes(code);
}

function makeOrderId(): string {
  const date = new Date();
  const datePart = date
    .toISOString()
    .replace(/[-:TZ.]/g, '')
    .slice(2, 12);

  const randomPart = Math.floor(100 + Math.random() * 900);

  return `DG-${datePart}-${randomPart}`;
}

function getItemCategory(item: MenuItem | {
  name: string;
  category?: string;
}): string {
  const category = 'category' in item ? item.category : '';
  return `${category || ''} ${item.name}`.toLowerCase();
}

function getRecommendations(
  cart: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
    category?: string;
  }>,
  menu: MenuItem[],
  weather: WeatherData | null,
  subtotal: number,
): Array<{ item: MenuItem; reason: string }> {
  if (!cart.length) return [];

  const cartIds = new Set(cart.map(item => String(item.id)));

  const cartText = cart
    .map(item => getItemCategory(item))
    .join(' ');

  const hasMeat =
    /nyama|mbuzi|goat|beef|chicken|pork|mutton|steak|choma|sausage|fish/.test(
      cartText,
    );

  const hasStarch =
    /ugali|chips|fries|rice|potato|chapati|mukimo|matoke|spaghetti/.test(
      cartText,
    );

  const hasDrink =
    /juice|soda|water|coffee|tea|drink|milkshake|smoothie|beverage|cappuccino|latte/.test(
      cartText,
    );

  const hasVegetable =
    /kachumbari|vegetable|greens|salad|sukuma|spinach/.test(cartText);

  const hasDessert =
    /dessert|ice cream|cake|sweet|pudding/.test(cartText);

  const available = menu.filter(
    item =>
      item.available !== false &&
      !cartIds.has(String(item.id)),
  );

  const recommendations: Array<{
    item: MenuItem;
    reason: string;
    priority: number;
  }> = [];

  const addMatches = (
    test: (item: MenuItem) => boolean,
    reason: string,
    priority: number,
    limit = 2,
  ) => {
    const matches = available.filter(test).slice(0, limit);

    matches.forEach(item => {
      if (!recommendations.some(rec => rec.item.id === item.id)) {
        recommendations.push({ item, reason, priority });
      }
    });
  };

  // Complete the meal first.
  if (hasMeat && !hasStarch) {
    addMatches(
      item => /ugali|chips|fries|rice|potato|chapati|mukimo/.test(
        getItemCategory(item),
      ),
      'A good accompaniment for your meal',
      1,
      2,
    );
  }

  // Drinks are a separate recommendation, not a forced add-on.
  if (!hasDrink) {
    addMatches(
      item => /juice|soda|water|coffee|tea|milkshake|smoothie|beverage/.test(
        getItemCategory(item),
      ),
      'A drink to go with your order',
      2,
      2,
    );
  }

  if (hasMeat && !hasVegetable) {
    addMatches(
      item => /kachumbari|vegetable|greens|salad|sukuma|spinach/.test(
        getItemCategory(item),
      ),
      'Add something fresh on the side',
      3,
      1,
    );
  }

  if (weather?.isRainy && !hasDrink) {
    addMatches(
      item => /tea|coffee|hot chocolate|soup/.test(getItemCategory(item)),
      'Something warm for the weather',
      4,
      1,
    );
  }

  if (subtotal >= 1000 && !hasDessert) {
    addMatches(
      item => /dessert|ice cream|cake|sweet|pudding/.test(
        getItemCategory(item),
      ),
      'Finish your meal with something sweet',
      5,
      1,
    );
  }

  // If the menu has no suitable completion items, use popular items.
  if (recommendations.length < 2) {
    addMatches(
      item => {
        const labels = (item as MenuItem & { labels?: string[] }).labels || [];
        return labels.some(label =>
          label.toLowerCase().includes('popular'),
        );
      },
      'Popular with other customers',
      6,
      3,
    );
  }

  return recommendations
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 4)
    .map(({ item, reason }) => ({ item, reason }));
}

export function Checkout() {
  const { cart, total, clearCart, addToCart } = useCart();
  const {
    orderData,
    setOrderData,
    clearOrderMode,
  } = useOrderMode();

  const navigate = useNavigate();

  const savedCustomer = readStorage<CustomerDetails>(
    CUSTOMER_STORAGE_KEY,
    {
      name: '',
      phone: '',
      address: '',
      landmark: '',
    },
  );

  const savedDraft = readStorage<CheckoutDraft | null>(
    CHECKOUT_DRAFT_KEY,
    null,
  );

  // ---------------------------------------------------------------
  // CUSTOMER AND CHECKOUT STATE
  // ---------------------------------------------------------------

  const [name, setName] = useState(
    savedDraft?.name || savedCustomer.name || '',
  );

  const [phone, setPhone] = useState(
    savedDraft?.phone || savedCustomer.phone || '',
  );

  const [address, setAddress] = useState(
    savedDraft?.address || orderData?.address || savedCustomer.address || '',
  );

  const [landmark, setLandmark] = useState(
    savedDraft?.landmark || savedCustomer.landmark || '',
  );

  const [notes, setNotes] = useState(savedDraft?.notes || '');

  const [zone, setZone] = useState(savedDraft?.zone ?? 0);

  const [paymentMethod, setPaymentMethod] = useState(
    savedDraft?.paymentMethod || 'mpesa',
  );

  const [scheduledMode, setScheduledMode] = useState<'asap' | 'scheduled'>(
    savedDraft?.scheduledMode || 'asap',
  );

  const [scheduledDateTime, setScheduledDateTime] = useState(
    savedDraft?.scheduledDateTime || '',
  );

  const [pin, setPin] = useState<DeliveryPin | null>(
    savedDraft?.pin || null,
  );

  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [locationLabel, setLocationLabel] = useState('');

  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<OrderRecord | null>(
    null,
  );

  const [errorMessage, setErrorMessage] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [showLocationMap, setShowLocationMap] = useState(false);
  const [showDaliaTip, setShowDaliaTip] = useState(true);
  const [copiedTill, setCopiedTill] = useState(false);

  const [pastOrders, setPastOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(ORDER_HISTORY_KEY, []),
  );

  const [notificationsEnabled, setNotificationsEnabled] = useState(
    () => localStorage.getItem(NOTIFICATION_KEY) === 'true',
  );

  const [weather, setWeather] = useState<WeatherData | null>(null);

  const [weatherError, setWeatherError] = useState(false);

  const orderType: OrderMode = orderData?.mode || 'dine-in';

  const allMenuItems = useMemo(() => getMenuItems(), []);

  // ---------------------------------------------------------------
  // REDIRECT IF CART IS EMPTY
  // ---------------------------------------------------------------

  useEffect(() => {
    if (cart.length === 0 && !submittedOrder) {
      navigate('/cart');
    }
  }, [cart.length, navigate, submittedOrder]);

  // ---------------------------------------------------------------
  // AUTO-SAVE CUSTOMER DETAILS AND CHECKOUT DRAFT
  // ---------------------------------------------------------------

  useEffect(() => {
    const customer: CustomerDetails = {
      name,
      phone,
      address,
      landmark,
    };

    saveStorage(CUSTOMER_STORAGE_KEY, customer);
  }, [name, phone, address, landmark]);

  useEffect(() => {
    const draft: CheckoutDraft = {
      name,
      phone,
      address,
      landmark,
      notes,
      zone,
      paymentMethod,
      scheduledMode,
      scheduledDateTime,
      pin,
    };

    const timer = window.setTimeout(() => {
      saveStorage(CHECKOUT_DRAFT_KEY, draft);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [
    name,
    phone,
    address,
    landmark,
    notes,
    zone,
    paymentMethod,
    scheduledMode,
    scheduledDateTime,
    pin,
  ]);

  // ---------------------------------------------------------------
  // ORDER MODE SYNC
  // ---------------------------------------------------------------

  const changeOrderMode = useCallback(
    (mode: OrderMode) => {
      setOrderData({
        ...orderData,
        mode,
      });

      setErrorMessage('');

      if (mode !== 'delivery') {
        setLocationError('');
      }

      toast.success(
        mode === 'delivery'
          ? 'Delivery selected'
          : mode === 'takeaway'
            ? 'Takeaway selected'
            : 'Dine-in selected',
      );
    },
    [orderData, setOrderData],
  );

  // ---------------------------------------------------------------
  // REAL WEATHER DATA
  // Open-Meteo: uses the delivery pin when available, otherwise Kiambu.
  // ---------------------------------------------------------------

  useEffect(() => {
    let cancelled = false;

    const latitude = pin?.latitude ?? -1.1714;
    const longitude = pin?.longitude ?? 36.8356;

    const loadWeather = async () => {
      setWeather(prev =>
        prev
          ? { ...prev, isLoading: true }
          : null,
      );

      try {
        const url =
          `https://api.open-meteo.com/v1/forecast` +
          `?latitude=${latitude}` +
          `&longitude=${longitude}` +
          `&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m` +
          `&hourly=precipitation_probability` +
          `&forecast_days=1` +
          `&timezone=Africa%2FNairobi`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error('Weather service unavailable');
        }

        const data = await response.json();

        if (cancelled) return;

        const current = data.current;
        const precipitationProbability =
          data.hourly?.precipitation_probability?.[0] ?? 0;

        const code = Number(current.weather_code);

        setWeather({
          temperature: Number(current.temperature_2m),
          apparentTemperature: Number(current.apparent_temperature),
          precipitationProbability: Number(precipitationProbability),
          weatherCode: code,
          windSpeed: Number(current.wind_speed_10m),
          description: getWeatherDescription(code),
          isRainy: isRainCode(code),
          isLoading: false,
          updatedAt: current.time,
        });

        setWeatherError(false);
      } catch {
        if (cancelled) return;

        setWeatherError(true);
        setWeather(prev =>
          prev
            ? { ...prev, isLoading: false }
            : null,
        );
      }
    };

    loadWeather();

    return () => {
      cancelled = true;
    };
  }, [pin?.latitude, pin?.longitude]);

  // ---------------------------------------------------------------
  // DELIVERY FEES
  // Fees are selected from the configured zones.
  // The GPS pin is shared with the restaurant but does not silently
  // calculate a road distance or override the customer's zone choice.
  // ---------------------------------------------------------------

  const selectedZone = DELIVERY_ZONES[zone] || DELIVERY_ZONES[0];

  const deliveryFee =
    orderType === 'delivery'
      ? selectedZone.fee
      : 0;

  const grandTotal = total + deliveryFee;

  // ---------------------------------------------------------------
  // CONTEXT-AWARE MEAL RECOMMENDATIONS
  // ---------------------------------------------------------------

  const recommendations = useMemo(
    () =>
      getRecommendations(
        cart,
        allMenuItems,
        weather,
        total,
      ),
    [cart, allMenuItems, weather, total],
  );

  // ---------------------------------------------------------------
  // DALIA CHECKOUT GUIDANCE
  // This is transparent rule-based guidance using the live cart.
  // It does not claim to be a remote AI response.
  // ---------------------------------------------------------------

  const daliaAdvice = useMemo(() => {
    const text = cart
      .map(item => `${item.name} ${(item as { category?: string }).category || ''}`)
      .join(' ')
      .toLowerCase();

    const hasMeat =
      /nyama|mbuzi|goat|beef|chicken|pork|choma|steak/.test(text);

    const hasStarch =
      /ugali|chips|fries|rice|chapati|potato/.test(text);

    const hasDrink =
      /juice|soda|water|coffee|tea|drink|milkshake|smoothie/.test(text);

    if (orderType === 'delivery' && !address.trim()) {
      return 'You have selected delivery. Add your estate, building or street so the team knows where to bring your order.';
    }

    if (hasMeat && !hasStarch) {
      return 'You have a meat-based order. Would you like to add ugali, chips or rice to complete the meal?';
    }

    if (!hasDrink) {
      return 'Would you like a drink with your meal? You can add juice, soda, water or coffee below.';
    }

    if (weather?.isRainy) {
      return 'Rain is expected around your location. Please double-check your delivery instructions and contact number.';
    }

    if (scheduledMode === 'scheduled' && scheduledDateTime) {
      return `Your order is set for ${formatDateTime(scheduledDateTime)}. The restaurant will confirm the requested time.`;
    }

    return 'Your order is taking shape. Review the items, delivery details and payment method before sending it to Dallas Grill.';
  }, [
    cart,
    orderType,
    address,
    weather,
    scheduledMode,
    scheduledDateTime,
  ]);

  // ---------------------------------------------------------------
  // CURRENT LOCATION
  // ---------------------------------------------------------------

  const captureLocation = useCallback(() => {
    setLocationError('');
    setIsLocating(true);

    if (!navigator.geolocation) {
      setIsLocating(false);
      setLocationError(
        'Your browser does not support location sharing. Enter your address manually.',
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      position => {
        const newPin: DeliveryPin = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          capturedAt: new Date().toISOString(),
        };

        setPin(newPin);
        setShowLocationMap(true);
        setIsLocating(false);

        const mapsUrl =
          `https://www.google.com/maps?q=${newPin.latitude},${newPin.longitude}`;

        setLocationLabel('Location pinned successfully');

        // Keep a usable map link in the address field if it is empty.
        if (!address.trim()) {
          setAddress('Location pinned. Please add estate/building details.');
        }

        toast.success('Your delivery location has been pinned');

        // Store the link for the order message.
        saveStorage('dg_last_delivery_pin', {
          ...newPin,
          mapsUrl,
        });
      },
      error => {
        setIsLocating(false);

        if (error.code === error.PERMISSION_DENIED) {
          setLocationError(
            'Location permission was declined. You can still enter your delivery address manually.',
          );
        } else if (error.code === error.TIMEOUT) {
          setLocationError(
            'Location request timed out. Try again or enter your address manually.',
          );
        } else {
          setLocationError(
            'We could not get your location. Check your device settings and try again.',
          );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  }, [address]);

  // ---------------------------------------------------------------
  // NOTIFICATION PERMISSION
  // ---------------------------------------------------------------

  const enableNotifications = async () => {
    if (!('Notification' in window)) {
      toast.error('This browser does not support notifications.');
      return;
    }

    try {
      const permission = await Notification.requestPermission();

      if (permission === 'granted') {
        setNotificationsEnabled(true);
        localStorage.setItem(NOTIFICATION_KEY, 'true');

        new Notification('Dallas Grill', {
          body: 'Checkout notifications are enabled on this device.',
        });

        toast.success('Notifications enabled');
      } else {
        setNotificationsEnabled(false);
        localStorage.setItem(NOTIFICATION_KEY, 'false');
        toast.error('Notification permission was not granted');
      }
    } catch {
      toast.error('Could not enable notifications');
    }
  };

  // ---------------------------------------------------------------
  // PAYMENT DETAILS
  // ---------------------------------------------------------------

  const copyTillNumber = async () => {
    try {
      await navigator.clipboard.writeText(MPESA_TILL);
      setCopiedTill(true);
      toast.success('Till number copied');

      window.setTimeout(() => setCopiedTill(false), 2000);
    } catch {
      toast.error(`Dallas Grill Till: ${MPESA_TILL}`);
    }
  };

  // ---------------------------------------------------------------
  // REORDER FROM LOCAL ORDER HISTORY
  // ---------------------------------------------------------------

  const reorder = useCallback(
    (order: OrderRecord) => {
      const menu = getMenuItems();

      let added = 0;

      order.items.forEach(previousItem => {
        const product = menu.find(
          item => String(item.id) === String(previousItem.id),
        );

        if (product && product.available !== false) {
          for (let i = 0; i < previousItem.quantity; i += 1) {
            addToCart(product);
          }

          added += previousItem.quantity;
        }
      });

      setShowHistory(false);

      if (added > 0) {
        toast.success(`${added} item(s) added to your cart`);
        navigate('/cart');
      } else {
        toast.error(
          'Those items are no longer available. Please browse the current menu.',
        );
      }
    },
    [addToCart, navigate],
  );

  // ---------------------------------------------------------------
  // VALIDATION
  // ---------------------------------------------------------------

  const validateCheckout = (): boolean => {
    if (!name.trim() || name.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      setStep(1);
      return false;
    }

    if (!validKenyanPhone(phone)) {
      setErrorMessage(
        'Enter a valid Kenyan mobile number, for example 0712 345 678.',
      );
      setStep(1);
      return false;
    }

    if (orderType === 'delivery') {
      if (!address.trim() || address.trim().length < 5) {
        setErrorMessage(
          'Please enter your estate, building, street or delivery address.',
        );
        setStep(1);
        return false;
      }

      if (zone < 0 || zone >= DELIVERY_ZONES.length) {
        setErrorMessage('Please choose a delivery zone.');
        setStep(1);
        return false;
      }
    }

    if (scheduledMode === 'scheduled') {
      if (!scheduledDateTime) {
        setErrorMessage('Choose the date and time for your order.');
        setStep(1);
        return false;
      }

      const selectedDate = new Date(scheduledDateTime);

      if (
        Number.isNaN(selectedDate.getTime()) ||
        selectedDate.getTime() <= Date.now()
      ) {
        setErrorMessage('Your scheduled time must be in the future.');
        setStep(1);
        return false;
      }
    }

    if (!cart.length) {
      setErrorMessage('Your cart is empty.');
      return false;
    }

    setErrorMessage('');
    return true;
  };

  // ---------------------------------------------------------------
  // ORDER MESSAGE
  // ---------------------------------------------------------------

  const buildWhatsAppMessage = (order: OrderRecord): string => {
    const lines = order.items.map(item => {
      let line =
        `${item.quantity} × ${item.name} — ` +
        money(item.price * item.quantity);

      if (item.selectedSpice) {
        line += `\n  Spice: ${item.selectedSpice}`;
      }

      if (item.selectedAddOns?.length) {
        line += `\n  Add-ons: ${item.selectedAddOns.join(', ')}`;
      }

      return line;
    });

    const typeLabel =
      order.mode === 'delivery'
        ? 'DELIVERY'
        : order.mode === 'takeaway'
          ? 'TAKEAWAY'
          : 'DINE-IN';

    const paymentLabel =
      order.paymentMethod === 'mpesa'
        ? `M-Pesa Till ${MPESA_TILL}`
        : 'Cash';

    const scheduleLabel =
      order.scheduledFor === 'ASAP'
        ? 'As soon as possible'
        : formatDateTime(order.scheduledFor);

    let message = `*DALLAS GRILL — NEW ORDER*\n`;
    message += `Order reference: *${order.id}*\n\n`;

    message += `*CUSTOMER DETAILS*\n`;
    message += `Name: ${order.name}\n`;
    message += `Phone: ${order.phone}\n`;
    message += `Order type: ${typeLabel}\n`;

    if (order.mode === 'delivery') {
      message += `Address: ${order.address || 'Not provided'}\n`;

      if (order.landmark) {
        message += `Landmark: ${order.landmark}\n`;
      }

      message += `Zone: ${order.zone || 'Not selected'}\n`;
      message += `Delivery fee: ${money(order.deliveryFee)}\n`;

      if (pin) {
        message +=
          `Map pin: https://www.google.com/maps?q=${pin.latitude},${pin.longitude}\n`;
        message += `Pin accuracy: approximately ${Math.round(pin.accuracy)} metres\n`;
      }
    }

    if (order.mode === 'dine-in' && orderData?.tableNumber) {
      message += `Table: ${orderData.tableNumber}\n`;
    }

    message += `Requested time: ${scheduleLabel}\n`;
    message += `Payment preference: ${paymentLabel}\n\n`;

    message += `*ORDER ITEMS*\n`;
    message += `${lines.join('\n')}\n\n`;

    message += `Subtotal: ${money(order.subtotal)}\n`;

    if (order.mode === 'delivery') {
      message += `Delivery: ${money(order.deliveryFee)}\n`;
    }

    message += `*TOTAL: ${money(order.total)}*\n`;

    if (order.notes.trim()) {
      message += `\nSpecial instructions: ${order.notes}\n`;
    }

    message +=
      `\nPlease confirm item availability, the requested time and the order total.`;

    if (order.paymentMethod === 'mpesa') {
      message +=
        `\nThe customer has selected M-Pesa. Payment is not yet verified.`;
    }

    return message;
  };

  // ---------------------------------------------------------------
  // PLACE ORDER
  // ---------------------------------------------------------------

  const handlePlaceOrder = useCallback(() => {
    if (isProcessing) return;

    if (!validateCheckout()) return;

    setIsProcessing(true);
    setErrorMessage('');

    const orderId = makeOrderId();

    const order: OrderRecord = {
      id: orderId,
      date: new Date().toISOString(),
      status: 'Awaiting restaurant confirmation',
      name: name.trim(),
      phone: phone.trim(),
      mode: orderType,
      address: orderType === 'delivery' ? address.trim() : '',
      landmark: orderType === 'delivery' ? landmark.trim() : '',
      zone:
        orderType === 'delivery'
          ? `${selectedZone.name} (${selectedZone.distance})`
          : '',
      paymentMethod,
      subtotal: total,
      deliveryFee,
      total: grandTotal,
      scheduledFor:
        scheduledMode === 'scheduled'
          ? scheduledDateTime
          : 'ASAP',
      notes,
      items: cart.map(item => ({
        id: String(item.id),
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        selectedSpice: item.selectedSpice,
        selectedAddOns: item.selectedAddOns,
      })),
    };

    const message = buildWhatsAppMessage(order);

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // Save the order as pending, not confirmed.
    const nextHistory = [
      order,
      ...pastOrders.filter(existing => existing.id !== order.id),
    ].slice(0, 30);

    saveStorage(ORDER_HISTORY_KEY, nextHistory);
    saveStorage('dg_last_order', order);

    setPastOrders(nextHistory);
    setSubmittedOrder(order);

    // Open WhatsApp after the order is saved locally.
    const whatsappWindow = window.open(
      whatsappUrl,
      '_blank',
      'noopener,noreferrer',
    );

    if (!whatsappWindow) {
      setErrorMessage(
        'Your order has been saved on this device, but your browser blocked the WhatsApp window. Use the button below to open WhatsApp.',
      );
    }

    setIsProcessing(false);
  }, [
    isProcessing,
    name,
    phone,
    orderType,
    address,
    landmark,
    paymentMethod,
    total,
    deliveryFee,
    grandTotal,
    scheduledMode,
    scheduledDateTime,
    notes,
    cart,
    selectedZone,
    pastOrders,
    pin,
    orderData,
  ]);

  // ---------------------------------------------------------------
  // FINISH CHECKOUT
  // ---------------------------------------------------------------

  const finishCheckout = () => {
    clearCart();
    clearOrderMode();

    try {
      localStorage.removeItem(CHECKOUT_DRAFT_KEY);
    } catch {
      // No action needed.
    }

    navigate('/');
  };

  // ---------------------------------------------------------------
  // REOPEN WHATSAPP
  // ---------------------------------------------------------------

  const reopenWhatsApp = () => {
    if (!submittedOrder) return;

    const message = buildWhatsAppMessage(submittedOrder);

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  // ---------------------------------------------------------------
  // SUCCESS / AWAITING CONFIRMATION SCREEN
  // ---------------------------------------------------------------

  if (submittedOrder) {
    return (
      <div className="min-h-screen bg-[#F8F6F3] flex items-center justify-center px-4 py-10">
        <div className="bg-white max-w-xl w-full rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
          <div className="p-8 sm:p-10 text-center">
            <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-9 h-9 text-[#FF5B22]" />
            </div>

            <p
              className="text-xs font-bold tracking-[0.2em] text-[#FF5B22] uppercase mb-3"
              style={inter}
            >
              Awaiting confirmation
            </p>

            <h1
              className="text-4xl text-[#1A1A1A] mb-3"
              style={bebas}
            >
              YOUR ORDER IS READY
            </h1>

            <p className="text-sm text-gray-500 leading-relaxed" style={inter}>
              Your order details have been prepared. Send the message in
              WhatsApp so Dallas Grill can confirm availability, payment and
              your requested time.
            </p>

            <div className="mt-7 bg-[#F8F6F3] rounded-2xl p-5 text-left">
              <div className="flex justify-between gap-4 mb-3">
                <span className="text-xs text-gray-500" style={inter}>
                  Order reference
                </span>
                <strong className="text-sm" style={inter}>
                  {submittedOrder.id}
                </strong>
              </div>

              <div className="flex justify-between gap-4 mb-3">
                <span className="text-xs text-gray-500" style={inter}>
                  Order type
                </span>
                <strong className="text-sm capitalize" style={inter}>
                  {submittedOrder.mode}
                </strong>
              </div>

              <div className="flex justify-between gap-4 mb-3">
                <span className="text-xs text-gray-500" style={inter}>
                  Requested time
                </span>
                <strong className="text-sm text-right" style={inter}>
                  {submittedOrder.scheduledFor === 'ASAP'
                    ? 'As soon as possible'
                    : formatDateTime(submittedOrder.scheduledFor)}
                </strong>
              </div>

              <div className="flex justify-between gap-4 pt-3 border-t border-gray-200">
                <span className="text-xs text-gray-500" style={inter}>
                  Total
                </span>
                <strong className="text-lg text-[#FF5B22]" style={bebas}>
                  {money(submittedOrder.total)}
                </strong>
              </div>
            </div>

            <div className="mt-5 p-4 rounded-xl border border-orange-100 bg-orange-50 text-left">
              <div className="flex gap-2 items-start">
                <Info className="w-4 h-4 text-[#FF5B22] mt-0.5" />
                <p className="text-xs text-gray-700 leading-relaxed" style={inter}>
                  Opening WhatsApp does not mean the restaurant has accepted
                  the order. Your order remains pending until Dallas Grill
                  confirms it.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                onClick={reopenWhatsApp}
                className="w-full py-4 rounded-xl bg-[#25D366] text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#1da85c] transition-colors"
                style={inter}
              >
                <MessageCircle className="w-5 h-5" />
                Open WhatsApp again
              </button>

              <button
                onClick={finishCheckout}
                className="w-full py-4 rounded-xl bg-[#1A1A1A] text-white font-bold text-sm hover:bg-black transition-colors"
                style={inter}
              >
                Finish
              </button>

              <button
                onClick={() => {
                  setSubmittedOrder(null);
                  setShowHistory(true);
                }}
                className="w-full py-3 rounded-xl text-gray-500 text-sm font-semibold hover:bg-gray-50"
                style={inter}
              >
                View order history
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------
  // MAIN CHECKOUT
  // ---------------------------------------------------------------

  if (!cart.length) return null;

  return (
    <div className="min-h-screen bg-[#F8F6F3] py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* PAGE HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <Link
              to="/cart"
              className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#FF5B22] mb-3"
              style={inter}
            >
              <ChevronLeft className="w-4 h-4" />
              Back to cart
            </Link>

            <h1 className="text-5xl text-[#1A1A1A]" style={bebas}>
              CHECKOUT
            </h1>

            <p className="text-sm text-gray-500 mt-1" style={inter}>
              Your meal, your way. Review everything before placing your order.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowHistory(true)}
              className="inline-flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:border-[#FF5B22] hover:text-[#FF5B22]"
              style={inter}
            >
              <History className="w-4 h-4" />
              Order history
            </button>
          </div>
        </div>

        {/* ORDER HISTORY MODAL */}
        {showHistory && (
          <div
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowHistory(false)}
          >
            <div
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden shadow-2xl"
              onClick={event => event.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <div>
                  <p
                    className="text-[10px] tracking-[0.18em] text-[#FF5B22] font-bold"
                    style={inter}
                  >
                    YOUR ACCOUNT ON THIS DEVICE
                  </p>
                  <h2 className="text-3xl text-[#1A1A1A]" style={bebas}>
                    ORDER HISTORY
                  </h2>
                </div>

                <button
                  onClick={() => setShowHistory(false)}
                  className="p-2 rounded-full hover:bg-gray-100"
                  aria-label="Close order history"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[65vh]">
                {pastOrders.length === 0 ? (
                  <div className="text-center py-12">
                    <History className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-gray-800" style={inter}>
                      No previous orders
                    </h3>
                    <p className="text-sm text-gray-500 mt-1" style={inter}>
                      Your submitted orders will appear here on this device.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pastOrders.map(order => (
                      <article
                        key={order.id}
                        className="border border-gray-100 rounded-xl p-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                          <div>
                            <p className="text-sm font-bold text-gray-900" style={inter}>
                              {order.id}
                            </p>

                            <p className="text-xs text-gray-400 mt-1" style={inter}>
                              {new Date(order.date).toLocaleString('en-KE')}
                            </p>

                            <span className="inline-flex mt-2 px-2 py-1 rounded-full bg-orange-50 text-[#D94B19] text-[10px] font-bold">
                              {order.status}
                            </span>
                          </div>

                          <div className="sm:text-right">
                            <p className="text-xl text-[#FF5B22]" style={bebas}>
                              {money(order.total)}
                            </p>

                            <button
                              onClick={() => reorder(order)}
                              className="mt-2 text-xs font-bold text-[#FF5B22] hover:underline"
                              style={inter}
                            >
                              Order these items again
                            </button>
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <p className="text-xs text-gray-600 leading-relaxed" style={inter}>
                            {order.items
                              .map(item => `${item.quantity} × ${item.name}`)
                              .join(', ')}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                <p className="text-[10px] text-gray-400 mt-6 leading-relaxed" style={inter}>
                  Order history is currently stored in this browser. It is not
                  synchronised across devices and does not prove that an order
                  was paid for or completed.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP INDICATOR */}
        <div className="flex items-center gap-3 mb-7">
          <div className="flex items-center gap-2">
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step === 1
                  ? 'bg-[#FF5B22] text-white'
                  : 'bg-green-100 text-green-700'
              }`}
              style={inter}
            >
              {step > 1 ? <Check className="w-4 h-4" /> : '1'}
            </span>
            <span className="text-xs font-bold text-gray-700" style={inter}>
              Your details
            </span>
          </div>

          <div className="h-px bg-gray-300 w-10" />

          <div className="flex items-center gap-2">
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step === 2
                  ? 'bg-[#FF5B22] text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
              style={inter}
            >
              2
            </span>
            <span className="text-xs font-bold text-gray-700" style={inter}>
              Review and pay
            </span>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid xl:grid-cols-12 gap-7 items-start">

          {/* LEFT COLUMN */}
          <div className="xl:col-span-8 space-y-6">

            {/* ORDER TYPE SELECTOR */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <p className="text-[10px] tracking-[0.18em] font-bold text-[#FF5B22]" style={inter}>
                    HOW WOULD YOU LIKE YOUR ORDER?
                  </p>
                  <h2 className="text-2xl text-[#1A1A1A] mt-1" style={bebas}>
                    CHOOSE ORDER TYPE
                  </h2>
                </div>

                <ClipboardList className="w-6 h-6 text-gray-300" />
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <button
                  onClick={() => changeOrderMode('dine-in')}
                  className={`p-3 sm:p-4 rounded-xl border text-left transition-all ${
                    orderType === 'dine-in'
                      ? 'border-[#FF5B22] bg-orange-50 ring-1 ring-[#FF5B22]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <UtensilsCrossed
                    className={`w-5 h-5 mb-3 ${
                      orderType === 'dine-in'
                        ? 'text-[#FF5B22]'
                        : 'text-gray-400'
                    }`}
                  />
                  <p className="text-xs sm:text-sm font-bold text-gray-900" style={inter}>
                    Dine in
                  </p>
                  <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                    Eat at the restaurant
                  </p>
                </button>

                <button
                  onClick={() => changeOrderMode('takeaway')}
                  className={`p-3 sm:p-4 rounded-xl border text-left transition-all ${
                    orderType === 'takeaway'
                      ? 'border-[#FF5B22] bg-orange-50 ring-1 ring-[#FF5B22]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <ShoppingBag
                    className={`w-5 h-5 mb-3 ${
                      orderType === 'takeaway'
                        ? 'text-[#FF5B22]'
                        : 'text-gray-400'
                    }`}
                  />
                  <p className="text-xs sm:text-sm font-bold text-gray-900" style={inter}>
                    Takeaway
                  </p>
                  <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                    Collect your order
                  </p>
                </button>

                <button
                  onClick={() => changeOrderMode('delivery')}
                  className={`p-3 sm:p-4 rounded-xl border text-left transition-all ${
                    orderType === 'delivery'
                      ? 'border-[#FF5B22] bg-orange-50 ring-1 ring-[#FF5B22]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Truck
                    className={`w-5 h-5 mb-3 ${
                      orderType === 'delivery'
                        ? 'text-[#FF5B22]'
                        : 'text-gray-400'
                    }`}
                  />
                  <p className="text-xs sm:text-sm font-bold text-gray-900" style={inter}>
                    Delivery
                  </p>
                  <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                    Bring it to me
                  </p>
                </button>
              </div>

              {orderType === 'dine-in' && orderData?.tableNumber && (
                <div className="mt-4 p-3 rounded-xl bg-gray-50 flex items-center gap-2">
                  <UtensilsCrossed className="w-4 h-4 text-[#FF5B22]" />
                  <p className="text-xs text-gray-600" style={inter}>
                    Your selected table: <strong>{orderData.tableNumber}</strong>
                  </p>
                </div>
              )}

              {orderType === 'takeaway' && (
                <div className="mt-4 p-3 rounded-xl bg-gray-50 flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-[#FF5B22]" />
                  <p className="text-xs text-gray-600" style={inter}>
                    Your order will be prepared for collection at Dallas Grill.
                  </p>
                </div>
              )}
            </section>

            {/* WEATHER */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                    {weather?.isRainy ? (
                      <CloudRain className="w-5 h-5 text-blue-600" />
                    ) : weather && weather.weatherCode <= 2 ? (
                      <Sun className="w-5 h-5 text-orange-500" />
                    ) : (
                      <Cloud className="w-5 h-5 text-gray-500" />
                    )}
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold" style={inter}>
                      LOCAL WEATHER
                    </p>

                    {weather ? (
                      <>
                        <p className="text-sm font-bold text-gray-900 mt-1" style={inter}>
                          Kiambu · {weather.description}
                        </p>

                        <p className="text-xs text-gray-500 mt-1" style={inter}>
                          {Math.round(weather.temperature)}°C
                          {' · '}
                          Feels like {Math.round(weather.apparentTemperature)}°C
                          {' · '}
                          Rain chance {weather.precipitationProbability}%
                        </p>
                      </>
                    ) : (
                      <p className="text-sm text-gray-600 mt-1" style={inter}>
                        {weatherError
                          ? 'Weather information is temporarily unavailable.'
                          : 'Checking current weather conditions…'}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setPin(current => current ? { ...current } : null);
                    toast.info('Weather refreshes when your delivery location changes.');
                  }}
                  className="p-2 rounded-lg hover:bg-gray-100 text-gray-400"
                  aria-label="Weather information"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              {weather?.isRainy && (
                <div className="mt-4 p-3 rounded-xl bg-blue-50 border border-blue-100">
                  <p className="text-xs text-blue-800 leading-relaxed" style={inter}>
                    Rain is showing in the current weather data. Add a clear
                    landmark and keep your phone nearby so the delivery team
                    can reach you.
                  </p>
                </div>
              )}
            </section>

            {/* CUSTOMER DETAILS */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center">
                  <User className="w-4 h-4 text-[#FF5B22]" />
                </div>

                <div>
                  <h2 className="text-2xl text-[#1A1A1A]" style={bebas}>
                    YOUR DETAILS
                  </h2>
                  <p className="text-[10px] text-gray-400" style={inter}>
                    Saved automatically on this device
                  </p>
                </div>

                <div className="ml-auto flex items-center gap-1 text-[10px] text-green-600 font-semibold">
                  <CheckCircle2 className="w-3 h-3" />
                  Auto-save on
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2" style={inter}>
                    Full name *
                  </label>

                  <input
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-[#FF5B22]"
                    style={inter}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2" style={inter}>
                    Mobile number *
                  </label>

                  <input
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={event => setPhone(event.target.value)}
                    placeholder="0712 345 678"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-[#FF5B22]"
                    style={inter}
                  />

                  <p className="text-[10px] text-gray-400 mt-1" style={inter}>
                    Used for order coordination and delivery.
                  </p>
                </div>
              </div>

              {/* DELIVERY ADDRESS */}
              {orderType === 'delivery' && (
                <div className="mt-6 pt-5 border-t border-gray-100 space-y-4">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <label className="text-xs font-bold text-gray-500" style={inter}>
                        DELIVERY ADDRESS *
                      </label>

                      <button
                        onClick={captureLocation}
                        disabled={isLocating}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5B22] hover:underline disabled:opacity-50"
                        style={inter}
                      >
                        {isLocating ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <LocateFixed className="w-3.5 h-3.5" />
                        )}

                        {isLocating ? 'Finding location…' : 'Pin my location'}
                      </button>
                    </div>

                    <textarea
                      value={address}
                      onChange={event => setAddress(event.target.value)}
                      rows={2}
                      autoComplete="street-address"
                      placeholder="Estate, building, road or area"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-[#FF5B22] resize-none"
                      style={inter}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2" style={inter}>
                      LANDMARK / DELIVERY INSTRUCTIONS
                    </label>

                    <input
                      type="text"
                      value={landmark}
                      onChange={event => setLandmark(event.target.value)}
                      placeholder="e.g. Near the main gate, blue building"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-[#FF5B22]"
                      style={inter}
                    />
                  </div>

                  {locationError && (
                    <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                      <p className="text-xs text-red-700 leading-relaxed" style={inter}>
                        {locationError}
                      </p>
                    </div>
                  )}

                  {pin && (
                    <div className="rounded-xl border border-green-100 bg-green-50 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex gap-2">
                          <MapPinned className="w-5 h-5 text-green-700" />

                          <div>
                            <p className="text-xs font-bold text-green-800" style={inter}>
                              {locationLabel || 'Delivery location pinned'}
                            </p>

                            <p className="text-[10px] text-green-700 mt-1" style={inter}>
                              {pin.latitude.toFixed(6)}, {pin.longitude.toFixed(6)}
                              {' · '}
                              Accuracy about {Math.round(pin.accuracy)} m
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => setPin(null)}
                          className="text-xs text-green-800 underline"
                          style={inter}
                        >
                          Remove
                        </button>
                      </div>

                      <button
                        onClick={() => setShowLocationMap(!showLocationMap)}
                        className="mt-3 text-xs font-bold text-green-800 underline"
                        style={inter}
                      >
                        {showLocationMap ? 'Hide map' : 'View pinned location'}
                      </button>

                      {showLocationMap && (
                        <div className="mt-3 overflow-hidden rounded-xl border border-green-200">
                          <iframe
                            title="Your pinned delivery location"
                            src={`https://maps.google.com/maps?q=${pin.latitude},${pin.longitude}&z=16&output=embed`}
                            className="w-full h-52 border-0"
                            loading="lazy"
                          />

                          <a
                            href={`https://www.google.com/maps?q=${pin.latitude},${pin.longitude}`}
                            target="_blank"
                            rel="noreferrer"
                            className="block p-3 text-center text-xs font-bold text-green-800 bg-white"
                          >
                            Open in Google Maps
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {/* DELIVERY ZONES */}
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div>
                        <label className="text-xs font-bold text-gray-500" style={inter}>
                          DELIVERY ZONE *
                        </label>
                        <p className="text-[10px] text-gray-400 mt-1" style={inter}>
                          Select the zone that matches your delivery address.
                        </p>
                      </div>

                      <Truck className="w-5 h-5 text-[#FF5B22]" />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2">
                      {DELIVERY_ZONES.map(item => (
                        <button
                          key={item.id}
                          onClick={() => setZone(item.id)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            zone === item.id
                              ? 'border-[#FF5B22] bg-orange-50 ring-1 ring-[#FF5B22]'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex justify-between items-center gap-2">
                            <div>
                              <p className="text-xs font-bold text-gray-900" style={inter}>
                                {item.name}
                              </p>
                              <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                                {item.distance} · {item.eta}
                              </p>
                            </div>

                            <strong
                              className={`text-sm ${
                                item.fee === 0
                                  ? 'text-green-600'
                                  : 'text-gray-900'
                              }`}
                              style={inter}
                            >
                              {item.fee === 0 ? 'FREE' : money(item.fee)}
                            </strong>
                          </div>

                          {zone === item.id && (
                            <div className="flex items-center gap-1 mt-2 text-[10px] text-[#FF5B22] font-bold">
                              <Check className="w-3 h-3" />
                              Selected
                            </div>
                          )}
                        </button>
                      ))}
                    </div>

                    <p className="text-[10px] text-gray-400 mt-3 leading-relaxed" style={inter}>
                      These are the current configured delivery fee bands.
                      The pin helps the team locate you; it does not automatically
                      measure road distance. Confirm unusual or out-of-area
                      addresses with Dallas Grill.
                    </p>
                  </div>
                </div>
              )}

              {/* SCHEDULING */}
              <div className="mt-6 pt-5 border-t border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-[#FF5B22]" />
                  <label className="text-xs font-bold text-gray-500" style={inter}>
                    WHEN WOULD YOU LIKE YOUR ORDER?
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setScheduledMode('asap')}
                    className={`p-3 rounded-xl border text-left ${
                      scheduledMode === 'asap'
                        ? 'border-[#FF5B22] bg-orange-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4 text-[#FF5B22]" />
                      <span className="text-xs font-bold" style={inter}>
                        ASAP
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                      As soon as possible
                    </p>
                  </button>

                  <button
                    onClick={() => setScheduledMode('scheduled')}
                    className={`p-3 rounded-xl border text-left ${
                      scheduledMode === 'scheduled'
                        ? 'border-[#FF5B22] bg-orange-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#FF5B22]" />
                      <span className="text-xs font-bold" style={inter}>
                        Schedule
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                      Choose a date and time
                    </p>
                  </button>
                </div>

                {scheduledMode === 'scheduled' && (
                  <div className="mt-3">
                    <label className="block text-xs font-bold text-gray-500 mb-2" style={inter}>
                      REQUESTED DATE AND TIME
                    </label>

                    <input
                      type="datetime-local"
                      min={getLocalDateTimeValue()}
                      value={scheduledDateTime}
                      onChange={event => setScheduledDateTime(event.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-[#FF5B22]"
                      style={inter}
                    />

                    <p className="text-[10px] text-gray-400 mt-2" style={inter}>
                      This is your requested time. Dallas Grill will confirm
                      whether it can be accommodated.
                    </p>
                  </div>
                )}
              </div>

              {/* SPECIAL INSTRUCTIONS */}
              <div className="mt-6 pt-5 border-t border-gray-100">
                <label className="block text-xs font-bold text-gray-500 mb-2" style={inter}>
                  SPECIAL INSTRUCTIONS
                </label>

                <textarea
                  value={notes}
                  onChange={event => setNotes(event.target.value)}
                  rows={3}
                  placeholder="Food preferences, allergies, directions or other requests"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-[#FF5B22] resize-none"
                  style={inter}
                />
              </div>
            </section>

            {/* PAYMENT METHOD */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
                <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-[#FF5B22]" />
                </div>

                <div>
                  <h2 className="text-2xl text-[#1A1A1A]" style={bebas}>
                    PAYMENT METHOD
                  </h2>
                  <p className="text-[10px] text-gray-400" style={inter}>
                    Choose how you intend to pay
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {PAYMENT_METHODS.map(method => {
                  const IconComponent = method.icon;

                  return (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        paymentMethod === method.id
                          ? 'border-[#FF5B22] bg-orange-50 ring-1 ring-[#FF5B22]'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <IconComponent
                        className={`w-5 h-5 mb-3 ${
                          paymentMethod === method.id
                            ? 'text-[#FF5B22]'
                            : 'text-gray-400'
                        }`}
                      />

                      <p className="text-sm font-bold text-gray-900" style={inter}>
                        {method.label}
                      </p>

                      <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                        {method.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'mpesa' && (
                <div className="mt-4 p-4 bg-green-50 border border-green-100 rounded-xl">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-green-900" style={inter}>
                        LIPA NA M-PESA · BUY GOODS
                      </p>

                      <p className="text-[10px] text-green-800 mt-1" style={inter}>
                        Dallas Grill Till Number
                      </p>

                      <p className="text-2xl font-bold text-green-900 mt-2 tracking-wider" style={inter}>
                        {MPESA_TILL}
                      </p>
                    </div>

                    <button
                      onClick={copyTillNumber}
                      className="px-3 py-2 bg-white border border-green-200 rounded-lg text-xs font-bold text-green-800 flex items-center gap-1"
                      style={inter}
                    >
                      {copiedTill ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      {copiedTill ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="mt-4 pt-3 border-t border-green-200">
                    <p className="text-[11px] text-green-900 leading-relaxed" style={inter}>
                      Open M-Pesa, choose Lipa na M-Pesa, select Buy Goods,
                      enter the Till number and the order total. Keep your
                      transaction message for reference.
                    </p>

                    <p className="text-[10px] text-green-800 mt-2 leading-relaxed" style={inter}>
                      This checkout does not automatically verify M-Pesa
                      payments or send an STK Push. The restaurant must confirm
                      receipt of payment.
                    </p>
                  </div>
                </div>
              )}

              {paymentMethod === 'cash' && (
                <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-xl">
                  <div className="flex items-start gap-2">
                    <Wallet className="w-4 h-4 text-gray-600 mt-0.5" />
                    <p className="text-xs text-gray-600 leading-relaxed" style={inter}>
                      You have selected cash. For delivery, confirm with the
                      restaurant that cash payment is available for your
                      delivery location. For takeaway, pay when collecting.
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* DALIA GUIDANCE */}
            {showDaliaTip && (
              <section className="bg-white rounded-2xl border border-orange-100 shadow-sm p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                     
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[#FF5B22]" style={inter}>
                        DALIA · ORDER ASSISTANCE
                      </p>

                      <p className="text-sm text-gray-700 leading-relaxed mt-2" style={inter}>
                        {daliaAdvice}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowDaliaTip(false)}
                    className="p-1 text-gray-400 hover:text-gray-700"
                    aria-label="Dismiss Dalia advice"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </section>
            )}

            {/* SMART RECOMMENDATIONS */}
            {recommendations.length > 0 && (
              <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-2">
                  
                  <h2 className="text-2xl text-[#1A1A1A]" style={bebas}>
                    You might also like
                  </h2>
                </div>

                <p className="text-xs text-gray-500 mb-5" style={inter}>
                  Suggestions based on what you have selected. Add only what
                  you want.
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {recommendations.map(({ item, reason }) => (
                    <article
                      key={item.id}
                      className="flex gap-3 p-3 border border-gray-100 rounded-xl hover:border-orange-200 transition-colors"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-900" style={inter}>
                          {item.name}
                        </p>

                        <p className="text-[10px] text-gray-500 mt-1 leading-relaxed" style={inter}>
                          {reason}
                        </p>

                        <div className="flex items-center justify-between gap-2 mt-3">
                          <strong className="text-sm text-[#FF5B22]" style={inter}>
                            {money(item.price)}
                          </strong>

                          <button
                            onClick={() => {
                              addToCart(item);
                              toast.success(`${item.name} added to your order`);
                            }}
                            className="px-3 py-2 bg-[#1A1A1A] text-white rounded-lg text-[10px] font-bold flex items-center gap-1 hover:bg-[#FF5B22] transition-colors"
                            style={inter}
                          >
                            <Plus className="w-3 h-3" />
                            Add
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* NOTIFICATIONS */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-gray-500" />
                </div>

                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900" style={inter}>
                    Checkout notifications
                  </p>

                  <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                    Allow this browser to show notifications when the app
                    creates a notification.
                  </p>
                </div>

                <button
                  onClick={enableNotifications}
                  className={`px-3 py-2 rounded-lg text-xs font-bold ${
                    notificationsEnabled
                      ? 'bg-green-50 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                  style={inter}
                >
                  {notificationsEnabled ? 'Enabled' : 'Enable'}
                </button>
              </div>

              <p className="text-[10px] text-gray-400 mt-3 leading-relaxed" style={inter}>
                Live order-status notifications require the restaurant's
                ordering system or backend to send status updates. This
                browser-only checkout cannot know when staff accept or prepare
                an order.
              </p>
            </section>

            {/* ERROR */}
            {errorMessage && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <p className="text-sm text-red-700 leading-relaxed" style={inter}>
                  {errorMessage}
                </p>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN - ORDER SUMMARY */}
          <aside className="xl:col-span-4">
            <div className="bg-[#1A1A1A] text-white rounded-2xl p-6 shadow-xl xl:sticky xl:top-24">

              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[10px] tracking-[0.18em] text-gray-400 font-bold" style={inter}>
                    DALLAS GRILL
                  </p>

                  <h2 className="text-3xl mt-1" style={bebas}>
                    YOUR ORDER
                  </h2>
                </div>

                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                  {orderType === 'delivery' ? (
                    <Truck className="w-5 h-5 text-[#FF5B22]" />
                  ) : orderType === 'takeaway' ? (
                    <ShoppingBag className="w-5 h-5 text-[#FF5B22]" />
                  ) : (
                    <UtensilsCrossed className="w-5 h-5 text-[#FF5B22]" />
                  )}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 mb-5">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF5B22]" />

                  <div>
                    <p className="text-[10px] text-gray-400" style={inter}>
                      ORDER TYPE
                    </p>

                    <p className="text-xs font-bold mt-1" style={inter}>
                      {orderType === 'delivery'
                        ? 'Delivery'
                        : orderType === 'takeaway'
                          ? 'Takeaway'
                          : 'Dine in'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <Calendar className="w-4 h-4 text-[#FF5B22]" />

                  <div>
                    <p className="text-[10px] text-gray-400" style={inter}>
                      REQUESTED TIME
                    </p>

                    <p className="text-xs font-bold mt-1" style={inter}>
                      {scheduledMode === 'asap'
                        ? 'As soon as possible'
                        : scheduledDateTime
                          ? formatDateTime(scheduledDateTime)
                          : 'Choose your time'}
                    </p>
                  </div>
                </div>

                {orderType === 'delivery' && (
                  <div className="flex items-center gap-2 mt-4">
                    <MapPin className="w-4 h-4 text-[#FF5B22]" />

                    <div>
                      <p className="text-[10px] text-gray-400" style={inter}>
                        DELIVERY ZONE
                      </p>

                      <p className="text-xs font-bold mt-1" style={inter}>
                        {selectedZone.name} · {selectedZone.distance}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* ITEMS */}
              <div className="mb-5">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-xs font-bold text-gray-300" style={inter}>
                    ITEMS IN YOUR ORDER
                  </p>

                  <Link
                    to="/cart"
                    className="text-[10px] text-[#FF5B22] font-bold hover:underline"
                    style={inter}
                  >
                    Edit cart
                  </Link>
                </div>

                <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                  {cart.map(item => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3"
                    >
                      <div className="flex gap-2 min-w-0">
                        <span className="text-[#FF5B22] text-xs font-bold" style={inter}>
                          {item.quantity}×
                        </span>

                        <div className="min-w-0">
                          <p className="text-xs text-gray-200 font-semibold" style={inter}>
                            {item.name}
                          </p>

                          {item.selectedSpice && (
                            <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                              {item.selectedSpice}
                            </p>
                          )}

                          {item.selectedAddOns?.length ? (
                            <p className="text-[10px] text-gray-500 mt-1" style={inter}>
                              + {item.selectedAddOns.join(', ')}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <span className="text-xs font-semibold whitespace-nowrap" style={inter}>
                        {money(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* TOTALS */}
              <div className="border-t border-white/10 pt-4 space-y-3">
                <div className="flex justify-between text-xs text-gray-400" style={inter}>
                  <span>Food subtotal</span>
                  <span>{money(total)}</span>
                </div>

                {orderType === 'delivery' && (
                  <div className="flex justify-between text-xs text-gray-400" style={inter}>
                    <span>Delivery ({selectedZone.distance})</span>

                    <span className={deliveryFee === 0 ? 'text-green-400 font-bold' : ''}>
                      {deliveryFee === 0 ? 'FREE' : money(deliveryFee)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-end pt-4 border-t border-white/10">
                  <div>
                    <p className="text-[10px] tracking-widest text-gray-400" style={inter}>
                      TOTAL TO PAY
                    </p>

                    <p className="text-3xl text-[#FF5B22] mt-1" style={bebas}>
                      {money(grandTotal)}
                    </p>
                  </div>

                  <ShieldCheck className="w-6 h-6 text-gray-500 mb-1" />
                </div>
              </div>

              {/* PLACE ORDER */}
              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing || cart.length === 0}
                className="w-full mt-6 py-4 rounded-xl bg-[#FF5B22] text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-[#E04E1B] transition-colors disabled:opacity-50"
                style={inter}
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Preparing order…
                  </>
                ) : (
                  <>
                    Send order to WhatsApp
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 mt-4">
                <ShieldCheck className="w-3.5 h-3.5 text-gray-500" />

                <p className="text-[10px] text-gray-500 text-center" style={inter}>
                  Your details are saved on this device.
                </p>
              </div>

              <p className="text-[10px] text-gray-500 text-center mt-3 leading-relaxed" style={inter}>
                Your order is not confirmed until Dallas Grill responds.
                Payment is not verified by this checkout.
              </p>
            </div>
          </aside>
        </div>

        {/* FOOTER NOTE */}
        <div className="mt-8 text-center">
          <p className="text-[10px] text-gray-400" style={inter}>
            Need help with your order?{' '}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="text-[#FF5B22] font-bold"
            >
              WhatsApp Dallas Grill
            </a>
            {' · '}
            <a
              href={`tel:${WHATSAPP_DISPLAY.replace(/\s/g, '')}`}
              className="text-[#FF5B22] font-bold"
            >
              Call us
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}