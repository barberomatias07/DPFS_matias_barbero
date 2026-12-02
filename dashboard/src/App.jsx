import { useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header';
import MetricCard from './components/MetricCard';
import LastProductPanel from './components/LastProductPanel';
import CategoriesPanel from './components/CategoriesPanel';
import ProductsListPanel from './components/ProductsListPanel';

function App() {
  const [usersData, setUsersData] = useState(null);
  const [productsData, setProductsData] = useState(null);
  const [lastProduct, setLastProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [resUsers, resProducts] = await Promise.all([
          fetch('http://localhost:3000/api/users'),
          fetch('http://localhost:3000/api/products')
        ]);

        if (!resUsers.ok || !resProducts.ok) {
          throw new Error('Error en la respuesta de la API');
        }

        const usersJson = await resUsers.json();
        const productsJson = await resProducts.json();

        setUsersData(usersJson);
        setProductsData(productsJson);

        if (productsJson.products && productsJson.products.length > 0) {
          const newest = productsJson.products[productsJson.products.length - 1];
          const resLast = await fetch(newest.detail);
          if (resLast.ok) {
            const lastDetail = await resLast.json();
            setLastProduct(lastDetail);
          }
        }
      } catch (err) {
        console.error(err);
        setError('No se pudo conectar con http://localhost:3000. Verificá que Express y MySQL estén encendidos.');
      }
    };

    fetchDashboardData();
  }, []);

  if (error) {
    return <div className="feedback-box feedback-error">{error}</div>;
  }

  if (!usersData || !productsData) {
    return <div className="feedback-box">Cargando tablero de Cultura Nacional...</div>;
  }

  const totalCategories = Object.keys(productsData.countByCategory || {}).length;

  return (
    <div className="dashboard-container">
      <Header />

      {/* Paneles de Totales */}
      <section className="metrics-grid">
        <MetricCard title="Total de Productos" value={productsData.count} />
        <MetricCard title="Total de Usuarios" value={usersData.count} />
        <MetricCard title="Total de Categorías" value={totalCategories} />
      </section>

      {/* Último Producto + Categorías */}
      <section className="panels-grid">
        <LastProductPanel product={lastProduct} />
        <CategoriesPanel countByCategory={productsData.countByCategory} />
      </section>

      {/* Listado de Productos */}
      <section>
        <ProductsListPanel products={productsData.products} />
      </section>
    </div>
  );
}

export default App;