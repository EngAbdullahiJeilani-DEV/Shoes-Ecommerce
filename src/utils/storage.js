export const STORAGE_KEYS = {
  PRODUCTS: 'mavro_products_v1',
  CATEGORIES: 'mavro_categories_v1',
  USERS: 'mavro_users_v1',
  CURRENT_USER: 'mavro_current_user_v1',
  CART: 'mavro_cart_v1',
  ORDERS: 'mavro_orders_v1',
  WISHLIST: 'mavro_wishlist_v1',
  NEWSLETTER: 'mavro_newsletter_v1',
  MESSAGES: 'mavro_contact_messages_v1',
  SETTINGS: 'mavro_settings_v1',
  PENDING_CART: 'mavro_pending_cart_v1',
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors in restricted environments
  }
}
