import React from 'react';
import CollectionLayout from '../components/CollectionLayout';
import { PRODUCTS } from '../data/products';

const ACC_TABS = [
  { key: 'all', label: 'All' },
  { key: 'bags', label: 'Bags' },
  { key: 'belts', label: 'Belts' },
  { key: 'jewellery', label: 'Jewellery' },
  { key: 'wallets', label: 'Wallets' },
];

const FEATURED_BANNER = {
  title: 'The Pebble<br/><em>Leather Tote</em>',
  desc: "Hand-stitched from full-grain pebble leather, our signature tote moves effortlessly from office to weekend. Unlined for lightness, structured for longevity. The only bag you'll need.",
  img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
};

export default function Accessories({ onAddCart, wishlist, toggleWishlist }) {
  const accProducts = PRODUCTS.filter((p) => p.category === 'accessories');

  return (
    <CollectionLayout
      title="Accessories"
      heroImg="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1600&q=85"
      heroTitle="The Finishing<br/><em>Touch</em>"
      metaItems={[
        { value: 'SS 2026', label: 'Season' },
        { value: accProducts.length, label: 'Pieces' },
        { value: 'Leather', label: 'Crafted' },
      ]}
      filterTabs={ACC_TABS}
      products={accProducts}
      onAddCart={onAddCart}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
      featuredBanner={FEATURED_BANNER}
    />
  );
}
