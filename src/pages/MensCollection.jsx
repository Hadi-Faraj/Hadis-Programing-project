import React from 'react';
import CollectionLayout from '../components/CollectionLayout';
import { PRODUCTS } from '../data/products';

const MEN_TABS = [
  { key: 'all', label: 'All' },
  { key: 'coats', label: 'Coats' },
  { key: 'trousers', label: 'Trousers' },
  { key: 'shirts', label: 'Shirts' },
  { key: 'knitwear', label: 'Knitwear' },
  { key: 'footwear', label: 'Footwear' },
  { key: 'accessories', label: 'Accessories' },
];

const FEATURED_BANNER = {
  title: 'The Tailored<br/><em>Overcoat</em>',
  desc: 'Crafted from a premium wool-cashmere blend, our flagship overcoat is cut for quiet authority. Structured shoulders, clean lapels, and a silhouette that speaks without raising its voice.',
  img: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80',
};

export default function MensCollection({ onAddCart, wishlist, toggleWishlist }) {
  const mensProducts = PRODUCTS.filter((p) => p.category === 'men');

  return (
    <CollectionLayout
      title="Men's Collection"
      heroImg="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1600&q=85"
      heroTitle="Men's<br/><em>Edit</em>"
      metaItems={[
        { value: 'SS 2026', label: 'Season' },
        { value: mensProducts.length, label: 'Pieces' },
        { value: 'New', label: 'Arrivals Weekly' },
      ]}
      filterTabs={MEN_TABS}
      products={mensProducts}
      onAddCart={onAddCart}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
      featuredBanner={FEATURED_BANNER}
    />
  );
}
