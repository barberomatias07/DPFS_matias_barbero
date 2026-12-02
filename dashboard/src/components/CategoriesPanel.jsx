function CategoriesPanel({ countByCategory }) {
  const entries = Object.entries(countByCategory || {});

  return (
    <div className="panel-card">
      <h2>Productos por Categoría</h2>
      <div className="categories-list">
        {entries.map(([categoryName, total]) => (
          <div key={categoryName} className="category-item">
            <span className="category-name">{categoryName}</span>
            <span className="category-count">
              {total} {total === 1 ? 'producto' : 'productos'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoriesPanel;