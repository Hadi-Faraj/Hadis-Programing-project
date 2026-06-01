import React from 'react';

export default function ProductCard({ product, onAddCart, wishlist, toggleWishlist }) {
  const isWished = wishlist.has(product.id);

  const tagLabel = () => {
    if (product.discount) return product.discount;
    if (product.tag === 'new') return 'New';
    if (product.tag === 'limited') return 'Limited';
    return product.tag;
  };

  return (
    <div className="product-card">
      <div className="product-img-wrap">
        {product.tag && (
          <span className={`product-tag tag-${product.tag}`}>{tagLabel()}</span>
        )}
        <button
          className={`wishlist-btn${isWished ? ' wished' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <i className={`bi bi-heart${isWished ? '-fill' : ''}`}></i>
        </button>
        <img src={product.img} alt={product.name} loading="lazy" />
        <div className="product-actions">
          <button className="btn-quick-view">Quick View</button>
          <button className="btn-add-cart" onClick={() => onAddCart(product)}>
            <i className="bi bi-bag-plus me-1"></i>Add
          </button>
        </div>
      </div>
      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <p className="product-name">{product.name}</p>
        <div className="product-price">
          <span className="price-current">${product.price}</span>
          {product.origPrice && (
            <span className="price-original">${product.origPrice}</span>
          )}
        </div>
        {product.colors && (
          <div className="color-dots">
            {product.colors.map((c, i) => (
              <span
                key={i}
                className="color-dot"
                style={{
                  background: c,
                  borderColor: c === '#FFFFFF' ? '#999' : undefined,
                }}
                title={c}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
