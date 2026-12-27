export const DEFAULT_DELIVERY_FEE = 8;
export const FREE_DELIVERY_THRESHOLD = 150;

export function calculateCartTotals(items, deliveryType = 'delivery', deliveryFee = DEFAULT_DELIVERY_FEE, freeThreshold = FREE_DELIVERY_THRESHOLD) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  const itemCount = items.reduce((sum, item) => sum + Number(item.quantity), 0);
  const shipping =
    deliveryType === 'pickup' || items.length === 0 || subtotal >= freeThreshold
      ? 0
      : Number(deliveryFee);
  const total = subtotal + shipping;
  return { subtotal, shipping, total, itemCount };
}

export function getBestSellerIds(orders, limit = 8) {
  const tally = {};
  orders.forEach((order) => {
    if (order.status === 'Cancelled') return;
    (order.items || []).forEach((item) => {
      tally[item.productId] = (tally[item.productId] || 0) + Number(item.quantity || 1);
    });
  });
  return Object.entries(tally)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id, sold]) => ({ id, sold }));
}

export function computeMonthlyStats(orders) {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const map = new Map();

  // Seed last 6 months relative to orders (or 2026 Jul–Dec)
  const baseMonths = [
    { key: '2026-07', label: 'Jul' },
    { key: '2026-08', label: 'Aug' },
    { key: '2026-09', label: 'Sep' },
    { key: '2026-10', label: 'Oct' },
    { key: '2026-11', label: 'Nov' },
    { key: '2026-12', label: 'Dec' },
  ];
  baseMonths.forEach(({ key, label }) => {
    map.set(key, { month: label, orders: 0, revenue: 0 });
  });

  orders.forEach((order) => {
    if (order.status === 'Cancelled') return;
    const d = new Date(order.createdAt);
    if (Number.isNaN(d.getTime())) return;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (!map.has(key)) {
      map.set(key, { month: monthNames[d.getMonth()], orders: 0, revenue: 0 });
    }
    const entry = map.get(key);
    entry.orders += 1;
    entry.revenue += Number(order.total || 0);
  });

  return Array.from(map.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([, val]) => ({
      ...val,
      revenue: Math.round(val.revenue * 100) / 100,
    }));
}

export function computeOrderStatusCounts(orders) {
  const statuses = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const counts = statuses.map((name) => ({ name, value: 0 }));
  orders.forEach((order) => {
    const found = counts.find((c) => c.name === order.status);
    if (found) found.value += 1;
  });
  return counts.filter((c) => c.value > 0);
}

export function computeCategoryInventory(products) {
  const map = {};
  products.forEach((p) => {
    const cat = p.category || 'Other';
    if (!map[cat]) map[cat] = { category: cat, products: 0, stock: 0 };
    map[cat].products += 1;
    map[cat].stock += Number(p.stock || 0);
  });
  return Object.values(map);
}

export function computeCustomerGrowth(users) {
  const customers = users.filter((u) => u.role === 'customer');
  const months = [
    { key: '2026-07', label: 'Jul' },
    { key: '2026-08', label: 'Aug' },
    { key: '2026-09', label: 'Sep' },
    { key: '2026-10', label: 'Oct' },
    { key: '2026-11', label: 'Nov' },
    { key: '2026-12', label: 'Dec' },
  ];
  let cumulative = 0;
  return months.map(({ key, label }) => {
    const newCount = customers.filter((c) => (c.createdAt || '').startsWith(key)).length;
    cumulative += newCount;
    return { month: label, newCustomers: newCount, totalCustomers: cumulative };
  });
}

export function computePaymentMethodCounts(orders) {
  const methods = ['EVC Plus', 'eDahab', 'ZAAD', 'Jeeb'];
  const map = {};
  methods.forEach((m) => {
    map[m] = { method: m, count: 0, amount: 0 };
  });
  orders.forEach((order) => {
    const m = order.paymentMethod || 'EVC Plus';
    if (!map[m]) map[m] = { method: m, count: 0, amount: 0 };
    map[m].count += 1;
    map[m].amount += Number(order.total || 0);
  });
  return Object.values(map);
}
