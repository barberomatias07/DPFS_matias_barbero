function LastProductPanel({ product }) {
  if (!product) {
    return (
      <div className="panel-card">
        <h2>Último Producto Creado</h2>
        <p style={{ color: '#999' }}>No hay productos cargados todavía.</p>
      </div>
    );
  }

  return (
    <div className="panel-card">
      <h2>Último Producto Creado</h2>
      <div className="last-product-content">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="last-product-img"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/180x180/222222/ffffff?text=Sin+Imagen';
          }}
        />
        <div className="last-product-info">
          <h3>{product.name}</h3>
          <div className="product-meta">
            <span className="price-tag">
              ${Number(product.price).toLocaleString('es-AR')}
            </span>
            {product.categories && product.categories.length > 0 && (
              <span className="category-tag">{product.categories[0].name}</span>
            )}
            {product.sizes && product.sizes.length > 0 && (
              <span className="category-tag">
                Talles: {product.sizes.map((s) => s.name).join(', ')}
              </span>
            )}
          </div>
          <p className="last-product-desc">{product.description}</p>
        </div>
      </div>
    </div>
  );
}

export default LastProductPanel;