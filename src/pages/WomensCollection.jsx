import React from 'react';
import CollectionLayout from '../components/CollectionLayout';
import { PRODUCTS } from '../data/products';

const WOMEN_TABS = [
  { key: 'all', label: 'All' },
  { key: 'dresses', label: 'Dresses' },
  { key: 'blazers', label: 'Blazers' },
  { key: 'knitwear', label: 'Knitwear' },
  { key: 'trousers', label: 'Trousers' },
  { key: 'footwear', label: 'Footwear' },
  { key: 'accessories', label: 'Accessories' },
];

const FEATURED_BANNER = {
  title: 'The Art of<br/><em>Effortless</em>',
  desc: 'Our spring collection captures the tension between structure and softness — tailored forms that breathe, fabrics that move with intention. Designed for women who define their own standards.',
  img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
};

export default function WomensCollection({ onAddCart, wishlist, toggleWishlist }) {
  const womenProducts = PRODUCTS.filter((p) => p.category === 'women');

  return (
    <CollectionLayout
      title="Women's Collection"
      heroImg="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&q=85"
      heroTitle="Women's<br/><em>Edit</em>"
      metaItems={[
        { value: 'SS 2026', label: 'Season' },
        { value: womenProducts.length, label: 'Pieces' },
        { value: 'New', label: 'Arrivals Weekly' },
      ]}
      filterTabs={WOMEN_TABS}
      products={womenProducts}
      onAddCart={onAddCart}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
      featuredBanner={FEATURED_BANNER}
    />
  );
}
