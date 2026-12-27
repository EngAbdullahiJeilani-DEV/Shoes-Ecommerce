import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { IMAGE_FALLBACK } from '../../data/products';

export default function AdminCategories() {
  const { categories, products, addCategory, updateCategory, deleteCategory } =
    useProducts();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', image: '' });
  const [error, setError] = useState('');

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', description: '', image: '/images/cat-sneakers.jpg' });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      description: cat.description || '',
      image: cat.image || '',
    });
    setError('');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Category name is required.');
      return;
    }
    if (editingId) {
      updateCategory(editingId, form);
    } else {
      addCategory(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
            Catalog Taxonomy
          </p>
          <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
            Categories ({categories.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="h-11 px-5 rounded-xl bg-[#D6FF00] text-[#111111] hover:bg-[#111111] hover:text-[#D6FF00] text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-neutral-200/80 overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#F4F4F4] overflow-hidden">
                <img
                  src={cat.image || IMAGE_FALLBACK}
                  alt={cat.name}
                  onError={(e) => {
                    e.currentTarget.src = IMAGE_FALLBACK;
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-extrabold text-[#111111]">
                      {cat.name}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F4F4F4] text-xs font-bold text-[#111111]">
                      {count} items
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#333333]/75">{cat.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    className="h-9 px-3.5 rounded-xl bg-[#F4F4F4] hover:bg-[#111111] hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCategory(cat.id)}
                    className="h-9 px-3.5 rounded-xl bg-red-50 hover:bg-red-600 hover:text-white text-red-600 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs"
          />
          <form
            onSubmit={handleSave}
            className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-black text-[#111111]">
                {editingId ? 'Edit Category' : 'Add Category'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#F4F4F4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white border border-transparent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white border border-transparent focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                Image URL
              </label>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white border border-transparent focus:outline-none"
              />
            </div>
            {error && <p className="text-xs font-bold text-red-600">{error}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-10 px-4 rounded-xl border border-neutral-300 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-10 px-5 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-black uppercase cursor-pointer"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
