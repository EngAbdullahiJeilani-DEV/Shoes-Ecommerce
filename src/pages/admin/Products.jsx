import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { formatCurrency } from '../../utils/format';
import { IMAGE_FALLBACK } from '../../data/products';

const EMPTY_FORM = {
  name: '',
  brand: 'Nike',
  category: 'Sneakers',
  price: '',
  previousPrice: '',
  quality: 'Premium',
  stock: '15',
  shortDescription: '',
  description: '',
  images: '/images/shoe-apex-runner.jpg',
  colors: 'Black, White',
  sizes: '39, 40, 41, 42, 43, 44, 45',
  featured: false,
  newArrival: true,
};

export default function AdminProducts() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useProducts();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = products.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const openAdd = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, category: categories[0]?.name || 'Sneakers' });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: String(product.price),
      previousPrice: product.previousPrice ? String(product.previousPrice) : '',
      quality: product.quality || 'Premium',
      stock: String(product.stock ?? 0),
      shortDescription: product.shortDescription || '',
      description: product.description || '',
      images: (product.images || []).join(', '),
      colors: (product.colors || []).join(', '),
      sizes: (product.sizes || [39, 40, 41, 42, 43, 44, 45]).join(', '),
      featured: Boolean(product.featured),
      newArrival: Boolean(product.newArrival),
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || Number(form.price) <= 0) {
      setError('Please enter a product name and valid price.');
      return;
    }

    const parsedImages = form.images
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedColors = form.colors
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedSizes = form.sizes
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n > 0);

    const payload = {
      name: form.name.trim(),
      brand: form.brand.trim() || 'MAVRO',
      category: form.category,
      price: Number(form.price),
      previousPrice: form.previousPrice ? Number(form.previousPrice) : null,
      quality: form.quality,
      stock: Math.max(0, Number(form.stock) || 0),
      shortDescription: form.shortDescription.trim() || form.name.trim(),
      description:
        form.description.trim() ||
        form.shortDescription.trim() ||
        'Premium footwear curated by MAVRO.',
      images: parsedImages.length > 0 ? parsedImages : [IMAGE_FALLBACK],
      colors: parsedColors.length > 0 ? parsedColors : ['Black'],
      sizes: parsedSizes.length > 0 ? parsedSizes : [39, 40, 41, 42, 43, 44, 45],
      featured: Boolean(form.featured),
      newArrival: Boolean(form.newArrival),
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  const handleUploadImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({
          ...prev,
          images: prev.images ? `${reader.result}, ${prev.images}` : reader.result,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
            Inventory Management
          </p>
          <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
            Products ({products.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="h-11 px-5 rounded-xl bg-[#D6FF00] text-[#111111] hover:bg-[#111111] hover:text-[#D6FF00] text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-[#333333]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products by name, brand, category..."
          className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-neutral-200 text-sm focus:border-[#111111] focus:outline-none"
        />
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F4F4F4] text-[11px] font-bold uppercase tracking-wider text-[#333333]/75">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-4 py-3.5">Brand</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Price</th>
                <th className="px-4 py-3.5">Stock</th>
                <th className="px-4 py-3.5">Flags</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-[#F4F4F4]/40">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3 min-w-[200px]">
                      <img
                        src={product.images?.[0] || IMAGE_FALLBACK}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.src = IMAGE_FALLBACK;
                        }}
                        className="w-11 h-11 rounded-xl object-cover bg-[#F4F4F4] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-[#111111] truncate">{product.name}</p>
                        <p className="text-[11px] text-[#333333]/60">{product.quality}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[#333333]">{product.brand}</td>
                  <td className="px-4 py-3.5 text-[#333333] whitespace-nowrap">{product.category}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span className="font-bold text-[#111111]">{formatCurrency(product.price)}</span>
                    {product.previousPrice && (
                      <span className="ml-1.5 text-xs text-neutral-400 line-through">
                        {formatCurrency(product.previousPrice)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        product.stock === 0
                          ? 'bg-red-100 text-red-700'
                          : product.stock <= 7
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <div className="flex gap-1.5">
                      {product.featured && (
                        <span className="px-2 py-0.5 rounded-full bg-[#111111] text-[#D6FF00] text-[10px] font-bold">
                          Featured
                        </span>
                      )}
                      {product.newArrival && (
                        <span className="px-2 py-0.5 rounded-full bg-[#D6FF00] text-[#111111] text-[10px] font-bold">
                          New
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(product)}
                        aria-label="Edit product"
                        className="p-2 rounded-lg hover:bg-[#F4F4F4] text-[#111111] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(product)}
                        aria-label="Delete product"
                        className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs"
          />
          <form
            onSubmit={handleSave}
            className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h2 className="font-display text-xl font-black text-[#111111]">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#F4F4F4] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm border border-transparent focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Brand
                </label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm border border-transparent focus:border-[#111111] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm border border-transparent focus:border-[#111111] focus:bg-white focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Quality Tier
                </label>
                <select
                  value={form.quality}
                  onChange={(e) => setForm({ ...form, quality: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm border border-transparent focus:border-[#111111] focus:bg-white focus:outline-none"
                >
                  <option>Premium</option>
                  <option>Performance</option>
                  <option>Signature</option>
                  <option>Everyday</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Price ($) *
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white focus:outline-none border border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Previous Price ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.previousPrice}
                  onChange={(e) => setForm({ ...form, previousPrice: e.target.value })}
                  placeholder="Optional discount"
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white focus:outline-none border border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white focus:outline-none border border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  Colors (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.colors}
                  onChange={(e) => setForm({ ...form, colors: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white focus:outline-none border border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Sizes (comma-separated EU sizes)
              </label>
              <input
                type="text"
                value={form.sizes}
                onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white focus:outline-none border border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Product Image URLs (comma-separated)
              </label>
              <input
                type="text"
                value={form.images}
                onChange={(e) => setForm({ ...form, images: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white focus:outline-none border border-transparent"
              />
              <label className="mt-2 inline-block text-xs font-bold text-[#111111] underline cursor-pointer">
                Or upload a local image file
                <input type="file" accept="image/*" onChange={handleUploadImage} className="hidden" />
              </label>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Short Description
              </label>
              <input
                type="text"
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white focus:outline-none border border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Full Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white focus:outline-none border border-transparent resize-none"
              />
            </div>

            <div className="flex flex-wrap gap-6 pt-1">
              <label className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="w-4 h-4 accent-[#111111]"
                />
                Mark as Featured
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.newArrival}
                  onChange={(e) => setForm({ ...form, newArrival: e.target.checked })}
                  className="w-4 h-4 accent-[#111111]"
                />
                Mark as New Arrival
              </label>
            </div>

            {error && <p className="text-xs font-bold text-red-600">{error}</p>}

            <div className="pt-3 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-11 px-5 rounded-xl border border-neutral-300 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-11 px-6 rounded-xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] text-[#111111] text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
              >
                {editingId ? 'Save Changes' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirm Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setDeleteTarget(null)}
            className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl text-center">
            <h3 className="font-display text-lg font-black text-[#111111]">
              Delete Product?
            </h3>
            <p className="mt-2 text-sm text-[#333333]/80">
              Remove <strong>{deleteTarget.name}</strong> from your store catalog?
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="h-10 rounded-xl border border-neutral-300 text-xs font-bold uppercase cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteProduct(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="h-10 rounded-xl bg-red-600 text-white text-xs font-bold uppercase cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
