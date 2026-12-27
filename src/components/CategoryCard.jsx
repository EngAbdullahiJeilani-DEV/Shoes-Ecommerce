import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGE_FALLBACK } from '../data/products';

export default function CategoryCard({ category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
    >
      <Link
        to={`/products?category=${encodeURIComponent(category.name)}`}
        className="group block rounded-2xl overflow-hidden bg-[#F4F4F4] border border-neutral-200/70 hover:border-[#111111]/25 transition-all duration-300 h-full flex flex-col"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F4F4F4]">
          <img
            src={category.image || IMAGE_FALLBACK}
            alt={category.name}
            onError={(e) => {
              e.currentTarget.src = IMAGE_FALLBACK;
            }}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/95 text-[#111111] text-[10px] font-bold uppercase tracking-wider shadow-sm">
              {category.name}
            </span>
          </div>
        </div>

        <div className="p-5 flex flex-col flex-1 justify-between bg-white">
          <div>
            <h3 className="font-display text-lg font-extrabold text-[#111111] group-hover:text-[#111111]">
              {category.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#333333]/80 line-clamp-2 leading-relaxed">
              {category.description}
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111111] group-hover:gap-2.5 transition-all">
            Explore Category
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
