import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingCart,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Bell,
  Plus,
  ChevronRight,
} from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';

const ADMIN_GROUPS = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Reports', to: '/admin/reports', icon: BarChart3 },
    ],
  },
  {
    title: 'Store Operations',
    items: [
      { label: 'Products', to: '/admin/products', icon: Package },
      { label: 'Categories', to: '/admin/categories', icon: Layers },
      { label: 'Orders', to: '/admin/orders', icon: ShoppingCart, badgeKey: 'pendingOrders' },
      { label: 'Payments', to: '/admin/payments', icon: CreditCard, badgeKey: 'pendingPayments' },
      { label: 'Customers', to: '/admin/customers', icon: Users },
    ],
  },
  {
    title: 'System',
    items: [{ label: 'Settings', to: '/admin/settings', icon: Settings }],
  },
];

const PAGE_META = {
  '/admin/dashboard': { title: 'Executive Overview', subtitle: 'Real-time store metrics & sales analytics' },
  '/admin/products': { title: 'Product Inventory', subtitle: 'Manage footwear catalog, stock, variants & pricing' },
  '/admin/categories': { title: 'Category Management', subtitle: 'Organize storefront collections & taxonomy' },
  '/admin/orders': { title: 'Order Fulfillment', subtitle: 'Track customer orders and update statuses' },
  '/admin/customers': { title: 'Customer Directory', subtitle: 'Registered buyers and lifetime order history' },
  '/admin/payments': { title: 'Payment Verification', subtitle: 'Review EVC Plus, eDahab, ZAAD & Jeeb references' },
  '/admin/reports': { title: 'Analytics & Reports', subtitle: 'Date-filtered revenue and product performance' },
  '/admin/settings': { title: 'Store Settings', subtitle: 'Configure announcements, delivery fees & recipients' },
};

export default function AdminLayout() {
  const { currentUser, logout } = useAuth();
  const { orders } = useOrders();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
  const pendingPayments = orders.filter(
    (o) => o.paymentStatus === 'Pending Verification'
  ).length;
  const totalAlerts = pendingOrders + pendingPayments;

  const badgeCounts = {
    pendingOrders,
    pendingPayments,
  };

  const meta = PAGE_META[pathname] || {
    title: 'Admin Console',
    subtitle: 'Manage MAVRO storefront operations',
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#111111] text-white border-r border-white/10">
      {/* Brand Header */}
      <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
        <Logo to="/admin/dashboard" variant="dark" size="sm" />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Grouped Navigation */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-6">
        {ADMIN_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map(({ label, to, icon: Icon, badgeKey }) => {
                const count = badgeKey ? badgeCounts[badgeKey] : 0;
                return (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-[#D6FF00] text-[#111111] shadow-sm'
                          : 'text-white/70 hover:bg-white/8 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon className="w-4.5 h-4.5 shrink-0" />
                          <span className="truncate">{label}</span>
                        </span>
                        {count > 0 && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black shrink-0 ${
                              isActive
                                ? 'bg-[#111111] text-[#D6FF00]'
                                : 'bg-[#D6FF00]/15 text-[#D6FF00] border border-[#D6FF00]/30'
                            }`}
                          >
                            {count}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Profile & Actions */}
      <div className="p-4 border-t border-white/10 space-y-3">
        <div className="p-3 rounded-2xl bg-white/5 border border-white/8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D6FF00] text-[#111111] font-display text-xs font-black flex items-center justify-center shrink-0">
            AD
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-xs font-bold text-white truncate">
              {currentUser?.fullName || 'MAVRO Admin'}
            </p>
            <p className="text-[10px] text-white/50 truncate">
              Super Administrator
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/"
            className="h-9 px-3 rounded-xl bg-white/5 hover:bg-white/12 text-[11px] font-bold text-white/80 flex items-center justify-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Store
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="h-9 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-[11px] font-bold text-red-400 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-[#111111]/65 backdrop-blur-xs"
          />
          <aside className="relative w-72 max-w-[84vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-18 bg-white/95 backdrop-blur-md border-b border-neutral-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 rounded-xl hover:bg-[#F4F4F4] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#333333]/55">
                <span>Admin</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-[#111111] truncate">{meta.title}</span>
              </div>
              <p className="hidden sm:block text-xs text-[#333333]/65 truncate">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F4F4F4] border border-neutral-200/80 text-[11px] font-bold text-[#111111]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D6FF00] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#111111]" />
              </span>
              Demo Console
            </span>

            <Link
              to="/admin/payments"
              aria-label={`${totalAlerts} pending alerts`}
              className="relative w-10 h-10 rounded-xl bg-[#F4F4F4] hover:bg-[#111111] hover:text-[#D6FF00] text-[#111111] flex items-center justify-center transition-colors"
            >
              <Bell className="w-4.5 h-4.5" />
              {totalAlerts > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D6FF00] text-[#111111] text-[10px] font-black flex items-center justify-center border border-[#111111]">
                  {totalAlerts}
                </span>
              )}
            </Link>

            <Link
              to="/admin/products"
              className="hidden sm:inline-flex h-10 px-4 rounded-xl bg-[#111111] text-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#111111] text-xs font-extrabold uppercase tracking-wider items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Products
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
