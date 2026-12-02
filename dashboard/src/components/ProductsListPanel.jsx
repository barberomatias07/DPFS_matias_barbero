function ProductsListPanel({ products }) {
  return (
    <div className="panel-card">
      <h2>Listado Completo de Productos ({products.length})</h2>
      <div className="table-wrapper">
        <table className="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Talles</th>
              <th>Precio</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod.id}>
                <td>#{prod.id}</td>
                <td><strong>{prod.name}</strong></td>
                <td>
                  {prod.categories && prod.categories.length > 0
                    ? prod.categories[0].name
                    : 'Sin categoría'}
                </td>
                <td>
                  <div className="sizes-list">
                    {prod.sizes && prod.sizes.length > 0 ? (
                      prod.sizes.map((size) => (
                        <span key={size} className="size-pill">{size}</span>
                      ))
                    ) : (
                      <span style={{ color: '#777' }}>Único</span>
                    )}
                  </div>
                </td>
                <td>${Number(prod.price).toLocaleString('es-AR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductsListPanel;