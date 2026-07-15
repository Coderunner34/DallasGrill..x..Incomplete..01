import { useState, useEffect } from 'react';
import { 
  Lock, Unlock, Plus, Edit2, Trash2, Save, X,
  Phone, ExternalLink, AlertTriangle, Settings,
  Menu, BarChart3, ChevronRight, LogOut,
  Eye, EyeOff, Search, Flame, Award, Clock,
  Image, Home
} from 'lucide-react';
import { 
  checkAdminPassword, 
  getSettings, 
  saveSettings, 
  getMenuItems, 
  saveMenuItems,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem 
} from '../../utils/storage';
import { MenuItem, AppSettings } from '../../data/menuData';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';
import { Link } from 'react-router';

// ============================================================================
// MASTER LOCK SYSTEM
// ============================================================================
const MASTER_PASSWORD = 'bizwaziri2026';
const LOCK_STATE_KEY = 'app_global_lock';
const LOCK_MESSAGE_KEY = 'app_lock_message';
const LOCK_UNTIL_KEY = 'app_lock_until';

interface LockState {
  isLocked: boolean;
  message: string;
  until: string | null;
}

// ============================================================================
// MAIN ADMIN COMPONENT
// ============================================================================
export function Admin() {
  // ==========================================================================
  // AUTH STATE
  // ==========================================================================
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // ==========================================================================
  // APP STATE
  // ==========================================================================
  const [settings, setSettings] = useState<AppSettings>(getSettings());
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // ==========================================================================
  // EDIT STATE
  // ==========================================================================
  const [editingSettings, setEditingSettings] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [newItem, setNewItem] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // ==========================================================================
  // LOCK STATE
  // ==========================================================================
  const [lockState, setLockState] = useState<LockState>(() => {
    const stored = localStorage.getItem(LOCK_STATE_KEY);
    return stored ? JSON.parse(stored) : {
      isLocked: false,
      message: 'Your subscription has expired. Please renew.',
      until: null
    };
  });
  const [lockMessage, setLockMessage] = useState(lockState.message);
  const [lockDays, setLockDays] = useState(30);
  const [showLockPanel, setShowLockPanel] = useState(false);

  // ==========================================================================
  // EMERGENCY CONTACT
  // ==========================================================================
  const emergency = {
    phone: '0792 211 741',
    website: 'https://bizwaziri-clean.vercel.app/'
  };

  // ==========================================================================
  // LOAD DATA
  // ==========================================================================
  useEffect(() => {
    if (isAuthenticated) {
      setMenuItems(getMenuItems());
    }
  }, [isAuthenticated]);

  // ==========================================================================
  // FILTERED ITEMS
  // ==========================================================================
  const filteredItems = menuItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ==========================================================================
  // AUTH
  // ==========================================================================
  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      if (checkAdminPassword(password)) {
        setIsAuthenticated(true);
        toast.success('Welcome back');
      } else {
        toast.error('Incorrect password');
      }
      setIsLoading(false);
    }, 500);
  };

  // ==========================================================================
  // LOCK CONTROL
  // ==========================================================================
  const lockSite = () => {
    const until = new Date();
    until.setDate(until.getDate() + lockDays);
    
    const newState = {
      isLocked: true,
      message: lockMessage,
      until: until.toISOString()
    };
    
    localStorage.setItem(LOCK_STATE_KEY, JSON.stringify(newState));
    setLockState(newState);
    window.dispatchEvent(new Event('storage'));
    toast.success('Site locked');
    setShowLockPanel(false);
  };

  const unlockSite = () => {
    const newState = { isLocked: false, message: lockState.message, until: null };
    localStorage.setItem(LOCK_STATE_KEY, JSON.stringify(newState));
    setLockState(newState);
    window.dispatchEvent(new Event('storage'));
    toast.success('Site unlocked');
    setShowLockPanel(false);
  };

  // ==========================================================================
  // SETTINGS
  // ==========================================================================
  const handleSaveSettings = () => {
    saveSettings(settings);
    setEditingSettings(false);
    toast.success('Settings saved');
    window.dispatchEvent(new Event('storage'));
  };

  // ==========================================================================
  // MENU ITEMS
  // ==========================================================================
  const handleSaveItem = () => {
    if (!editingItem) return;

    if (editingItem.id.startsWith('new-')) {
      addMenuItem({ ...editingItem, id: `item-${Date.now()}` });
      toast.success('Item added');
    } else {
      updateMenuItem(editingItem.id, editingItem);
      toast.success('Item updated');
    }

    setEditingItem(null);
    setNewItem(false);
    setMenuItems(getMenuItems());
    window.dispatchEvent(new Event('storage'));
  };

  const handleDeleteItem = (id: string) => {
    if (window.confirm('Delete this item?')) {
      deleteMenuItem(id);
      setMenuItems(getMenuItems());
      toast.success('Item deleted');
      window.dispatchEvent(new Event('storage'));
    }
  };

  const startNewItem = () => {
    setEditingItem({
      id: `new-${Date.now()}`,
      name: '',
      description: '',
      price: 0,
      image: '',
      category: 'food',
      labels: [],
      prepTime: '15 min',
      dietary: [],
      nutrition: { calories: 0, protein: 0, carbs: 0, fats: 0 }
    });
    setNewItem(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingItem) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingItem({ ...editingItem, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleLabel = (label: string) => {
    if (!editingItem) return;
    const labels = editingItem.labels || [];
    setEditingItem({
      ...editingItem,
      labels: labels.includes(label) 
        ? labels.filter(l => l !== label) 
        : [...labels, label]
    });
  };

  // ==========================================================================
  // LOGIN SCREEN
  // ==========================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0A0A0A] flex items-center justify-center p-4">
        <Toaster position="top-center" />
        
        {/* Emergency Bar - Minimal */}
        <div className="fixed top-0 left-0 right-0 bg-[#FF6B35] text-white text-xs py-2 px-4 flex items-center justify-between">
          <span className="font-medium">⚠️ EMERGENCY</span>
          <div className="flex items-center gap-4">
            <a href={`tel:${emergency.phone.replace(/\s/g, '')}`} className="hover:underline">
              {emergency.phone}
            </a>
            <a href={emergency.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Bizwaziri
            </a>
          </div>
        </div>

        {/* Login Card - Clean */}
        <div className="w-full max-w-md mt-12">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#FF6B35] rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-serif text-3xl text-gray-900 dark:text-white">Admin</h1>
            <p className="text-sm text-gray-500 mt-1">Enter master password</p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="Password"
                className="w-full px-4 py-3 pr-12 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#FF6B35] text-sm"
                autoFocus
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full bg-[#FF6B35] hover:bg-[#E55A2B] text-white py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Please wait...' : 'Unlock'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // ADMIN PANEL
  // ==========================================================================
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0A0A0A]">
      <Toaster position="top-center" />
      
      {/* ==================================================================== */}
      {/* TOP BAR - Clean, minimal */}
      {/* ==================================================================== */}
      <div className="bg-white dark:bg-[#0A0A0A] border-b border-gray-100 dark:border-gray-900 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left - Logo & Title */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#FF6B35] rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">{settings.logo || '🍽️'}</span>
                </div>
                <span className="font-serif font-medium text-gray-900 dark:text-white">
                  {settings.name || 'Admin'}
                </span>
              </div>
              
              {/* Lock Status Dot */}
              <div className={`w-2 h-2 rounded-full ${lockState.isLocked ? 'bg-red-500' : 'bg-green-500'}`} />
            </div>

            {/* Right - Actions */}
            <div className="flex items-center gap-3">
              <Link 
                to="/" 
                className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
                title="Back to site"
              >
                <Home className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* EMERGENCY BAR - Only shows when site is locked */}
      {/* ==================================================================== */}
      {lockState.isLocked && (
        <div className="bg-red-500 text-white text-sm py-2 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            <span>Site is locked: {lockState.message}</span>
            {lockState.until && (
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded">
                Until {new Date(lockState.until).toLocaleDateString()}
              </span>
            )}
          </div>
          <button
            onClick={unlockSite}
            className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors"
          >
            Unlock
          </button>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MAIN CONTENT */}
      {/* ==================================================================== */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* ================================================================ */}
        {/* TABS - Clean */}
        {/* ================================================================ */}
        <div className="flex items-center gap-1 border-b border-gray-100 dark:border-gray-900 mb-8">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 text-sm font-medium transition-colors relative ${
              activeTab === 'dashboard'
                ? 'text-[#FF6B35] border-b-2 border-[#FF6B35]'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`px-4 py-2 text-sm font-medium transition-colors relative ${
              activeTab === 'menu'
                ? 'text-[#FF6B35] border-b-2 border-[#FF6B35]'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 text-sm font-medium transition-colors relative ${
              activeTab === 'settings'
                ? 'text-[#FF6B35] border-b-2 border-[#FF6B35]'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Settings
          </button>
          <button
            onClick={() => setActiveTab('lock')}
            className={`px-4 py-2 text-sm font-medium transition-colors relative ${
              activeTab === 'lock'
                ? 'text-[#FF6B35] border-b-2 border-[#FF6B35]'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Lock
          </button>
        </div>

        {/* ================================================================ */}
        {/* DASHBOARD TAB */}
        {/* ================================================================ */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-gray-900 dark:text-white">Dashboard</h2>
              <p className="text-sm text-gray-500 mt-1">{menuItems.length} menu items</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-[#0A0A0A] border border-gray-100 dark:border-gray-900 rounded-xl p-5">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total Items</p>
                <p className="text-3xl font-serif text-gray-900 dark:text-white">{menuItems.length}</p>
              </div>
              <div className="bg-white dark:bg-[#0A0A0A] border border-gray-100 dark:border-gray-900 rounded-xl p-5">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Food</p>
                <p className="text-3xl font-serif text-gray-900 dark:text-white">
                  {menuItems.filter(i => i.category === 'food').length}
                </p>
              </div>
              <div className="bg-white dark:bg-[#0A0A0A] border border-gray-100 dark:border-gray-900 rounded-xl p-5">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Drinks</p>
                <p className="text-3xl font-serif text-gray-900 dark:text-white">
                  {menuItems.filter(i => i.category === 'drinks').length}
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0A0A0A] border border-gray-100 dark:border-gray-900 rounded-xl p-6">
              <h3 className="font-medium text-gray-900 dark:text-white mb-4">Popular Items</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {menuItems.filter(item => item.labels?.includes('Popular')).slice(0, 4).map(item => (
                  <div key={item.id} className="relative">
                    <div className="aspect-square rounded-lg bg-gray-100 dark:bg-gray-900 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute top-2 left-2">
                      <span className="bg-white/90 dark:bg-black/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <Flame className="w-3 h-3 text-[#FF6B35]" />
                        Popular
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white mt-2">{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* MENU TAB */}
        {/* ================================================================ */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl text-gray-900 dark:text-white">Menu Manager</h2>
                <p className="text-sm text-gray-500 mt-1">{filteredItems.length} items</p>
              </div>
              <button
                onClick={startNewItem}
                className="flex items-center gap-2 px-4 py-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#E55A2B] transition-colors text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                Add Item
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#FF6B35]"
              />
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <div key={item.id} className="bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
                  <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-900 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {item.labels?.includes('Popular') && (
                      <div className="absolute top-2 left-2">
                        <span className="bg-white/90 dark:bg-black/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <Flame className="w-3 h-3 text-[#FF6B35]" />
                          Popular
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-gray-900 dark:text-white">{item.name}</h3>
                      <span className="font-medium text-gray-900 dark:text-white">KES {item.price}</span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-3">{item.description}</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingItem(item)}
                        className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg text-xs font-medium transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="px-3 py-2 bg-red-50 dark:bg-red-950/30 text-red-600 hover:bg-red-100 dark:hover:bg-red-950/50 rounded-lg text-xs font-medium transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No items found</p>
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* SETTINGS TAB */}
        {/* ================================================================ */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-gray-900 dark:text-white">Settings</h2>
              {editingSettings ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSaveSettings}
                    className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg text-sm font-medium hover:bg-[#E55A2B] transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setSettings(getSettings());
                      setEditingSettings(false);
                    }}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setEditingSettings(true)}
                  className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
                >
                  Edit
                </button>
              )}
            </div>

            <div className="bg-white dark:bg-[#0A0A0A] border border-gray-100 dark:border-gray-900 rounded-xl p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">Name</label>
                  <input
                    type="text"
                    value={settings.name}
                    onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                    disabled={!editingSettings}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg disabled:opacity-50 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">Logo</label>
                  <input
                    type="text"
                    value={settings.logo}
                    onChange={(e) => setSettings({ ...settings, logo: e.target.value })}
                    disabled={!editingSettings}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg disabled:opacity-50 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">WhatsApp</label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    disabled={!editingSettings}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg disabled:opacity-50 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">Phone</label>
                  <input
                    type="text"
                    value={settings.mpesaNumber}
                    onChange={(e) => setSettings({ ...settings, mpesaNumber: e.target.value })}
                    disabled={!editingSettings}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg disabled:opacity-50 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">Location</label>
                  <input
                    type="text"
                    value={settings.location}
                    onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                    disabled={!editingSettings}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg disabled:opacity-50 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">Hours</label>
                  <input
                    type="text"
                    value={settings.operatingHours}
                    onChange={(e) => setSettings({ ...settings, operatingHours: e.target.value })}
                    disabled={!editingSettings}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg disabled:opacity-50 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* LOCK TAB - Clean Control */}
        {/* ================================================================ */}
        {activeTab === 'lock' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-gray-900 dark:text-white">Lock Control</h2>
              <p className="text-sm text-gray-500 mt-1">Affects all users immediately</p>
            </div>

            {/* Status Card */}
            <div className={`rounded-xl p-6 border ${
              lockState.isLocked 
                ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900'
                : 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  lockState.isLocked ? 'bg-red-500' : 'bg-green-500'
                }`}>
                  {lockState.isLocked 
                    ? <Lock className="w-6 h-6 text-white" />
                    : <Unlock className="w-6 h-6 text-white" />
                  }
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    {lockState.isLocked ? 'Site is locked' : 'Site is active'}
                  </h3>
                  {lockState.isLocked && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {lockState.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Lock/Unlock Controls */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Lock Card */}
              <div className="bg-white dark:bg-[#0A0A0A] border border-gray-100 dark:border-gray-900 rounded-xl p-6">
                <Lock className="w-6 h-6 text-red-500 mb-4" />
                <h3 className="font-medium text-gray-900 dark:text-white mb-1">Lock Site</h3>
                <p className="text-sm text-gray-500 mb-4">Block all user access</p>
                
                <div className="space-y-4">
                  <textarea
                    value={lockMessage}
                    onChange={(e) => setLockMessage(e.target.value)}
                    placeholder="Lock message..."
                    rows={2}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                  />
                  <select
                    value={lockDays}
                    onChange={(e) => setLockDays(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                  >
                    <option value="1">1 day</option>
                    <option value="7">7 days</option>
                    <option value="30">30 days</option>
                    <option value="90">90 days</option>
                  </select>
                  <button
                    onClick={lockSite}
                    disabled={lockState.isLocked}
                    className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                  >
                    Lock Now
                  </button>
                </div>
              </div>

              {/* Unlock Card */}
              <div className="bg-white dark:bg-[#0A0A0A] border border-gray-100 dark:border-gray-900 rounded-xl p-6">
                <Unlock className="w-6 h-6 text-green-500 mb-4" />
                <h3 className="font-medium text-gray-900 dark:text-white mb-1">Unlock Site</h3>
                <p className="text-sm text-gray-500 mb-4">Restore access immediately</p>
                
                <button
                  onClick={unlockSite}
                  disabled={!lockState.isLocked}
                  className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                >
                  Unlock Now
                </button>
              </div>
            </div>

            {/* Emergency Contact - Minimal */}
            <div className="bg-[#FF6B35]/5 border border-[#FF6B35]/20 rounded-xl p-5">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#FF6B35]" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Need help? <a href={`tel:${emergency.phone.replace(/\s/g, '')}`} className="font-medium text-[#FF6B35] hover:underline">{emergency.phone}</a>
                </span>
                <span className="text-gray-300 dark:text-gray-700">|</span>
                <a href={emergency.website} target="_blank" rel="noopener noreferrer" className="text-sm text-[#FF6B35] hover:underline flex items-center gap-1">
                  Bizwaziri
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* EDIT ITEM MODAL - Clean */}
      {/* ==================================================================== */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setEditingItem(null)} />
          
          <div className="relative bg-white dark:bg-[#0A0A0A] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-[#FF6B35] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl text-white">
                  {newItem ? 'Add Item' : 'Edit Item'}
                </h3>
                <button onClick={() => setEditingItem(null)} className="text-white/80 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              <div className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Name *</label>
                    <input
                      type="text"
                      value={editingItem.name}
                      onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                      placeholder="Item name"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Price *</label>
                    <input
                      type="number"
                      value={editingItem.price}
                      onChange={(e) => setEditingItem({ ...editingItem, price: Number(e.target.value) })}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Description</label>
                  <textarea
                    value={editingItem.description}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                    placeholder="Describe your dish..."
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Category</label>
                    <select
                      value={editingItem.category}
                      onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                    >
                      <option value="food">Food</option>
                      <option value="drinks">Drinks</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Prep Time</label>
                    <input
                      type="text"
                      value={editingItem.prepTime}
                      onChange={(e) => setEditingItem({ ...editingItem, prepTime: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                      placeholder="15 min"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Image</label>
                  <div className="flex items-center gap-3">
                    <label className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                        <Image className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {editingItem.image ? 'Change' : 'Upload'}
                        </span>
                      </div>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    {editingItem.image && (
                      <img src={editingItem.image} alt="Preview" className="w-12 h-12 rounded-lg object-cover" />
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-2 block">Labels</label>
                  <div className="flex gap-2">
                    {['Popular', 'Chef Special'].map((label) => (
                      <button
                        key={label}
                        onClick={() => toggleLabel(label)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                          editingItem.labels?.includes(label)
                            ? 'bg-[#FF6B35] text-white'
                            : 'bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {label === 'Popular' && <Flame className="w-3 h-3 inline mr-1" />}
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex gap-3">
                  <button
                    onClick={handleSaveItem}
                    disabled={!editingItem.name || !editingItem.price}
                    className="flex-1 px-6 py-3 bg-[#FF6B35] hover:bg-[#E55A2B] text-white rounded-lg font-medium transition-colors disabled:opacity-50"
                  >
                    {newItem ? 'Add Item' : 'Save Changes'}
                  </button>
                  <button
                    onClick={() => setEditingItem(null)}
                    className="px-6 py-3 border border-gray-200 dark:border-gray-700 rounded-lg font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}