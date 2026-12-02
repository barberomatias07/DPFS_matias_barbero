# Cultura Nacional — Indumentaria y Memoria Popular

Proyecto final integrador desarrollado para el curso de **Programación Web Full Stack** de **Digital House**.

## Descripción del proyecto

**Cultura Nacional** (*"Nuestra patria es la calle"*) es un e-commerce dedicado al diseño y venta de indumentaria combativa, remeras estampadas con identidad histórica, social y cultural argentina, y diseños independientes. Además del catálogo principal (*Catálogo de Resistencia*), la plataforma incorpora una sección para personalizar prendas (*Creá tu remera*), novedades de diseño y la posibilidad de suscribirse a un periódico semanal de resistencia virtual.

### Público objetivo
El sitio está pensado para jóvenes y adultos interesados en la historia argentina, la cultura popular, la militancia social y la indumentaria urbana con estampas gráficas de autor, que buscan prendas con identidad propia o la posibilidad de estampar sus propios diseños.

---

## Sitios referentes

Para definir la estética visual oscura, la estructura del catálogo, la personalización de prendas y la experiencia de compra se tomaron como referencia los siguientes sitios:

* **[Flashcookie](https://www.flashcookie.com/)**: Referente principal por su modelo de negocio enfocado en remeras estampadas con diseños independientes y su flujo de personalización de prendas (inspiración directa para la sección *Creá tu remera*).
* **[King of the Kongo](https://www.kingofthekongo.com.ar/)**: Tomado como referencia estética por el uso de fondos oscuros, alto contraste tipográfico y la disposición limpia de las tarjetas de productos en la grilla principal.
* **[Redbubble](https://www.redbubble.com/)**: Referencia funcional en la visualización de estampas gráficas aplicadas sobre indumentaria y la organización de las vistas de detalle de producto.
* **[La Garganta Poderosa](https://lapoderosa.org.ar/)**: Referencia conceptual e identitaria por su enfoque en la memoria popular, la comunicación territorial y la integración de contenido editorial/periodístico junto al proyecto.
* **[Mercado Libre](https://www.mercadolibre.com.ar/)**: Referencia en usabilidad, claridad en la ficha de producto y simplicidad en el recorrido del carrito de compras.

---

## Funcionalidades principales

* **Tienda y catálogo:** Listado de productos destacados, novedades y vista de detalle individual con descripción, frase histórica, imagen y precio.
* **Gestión de productos (CRUD):** Creación, edición y eliminación de productos con carga de imágenes mediante `Multer`.
* **Usuarios y seguridad:** Registro, inicio de sesión, cierre de sesión, encriptación de contraseñas, manejo de sesiones y cookies (`express-session` / `cookie-parser`) y control de acceso mediante middlewares propios.
* **Validaciones:** Validaciones de formularios tanto del lado del cliente (front-end) como del servidor (back-end).
* **Carrito de compras:** Selección de productos y gestión de compra.
* **APIs REST:** Endpoints en formato JSON para consumo de datos de usuarios (`/api/users`) y productos (`/api/products`).
* **Dashboard administrativo:** Aplicación desarrollada en **React** (`/dashboard`) que consume las APIs propias para visualizar métricas generales, el último producto creado, categorías y el listado completo de productos.

---

## Tecnologías utilizadas

* **Back-end:** Node.js, Express
* **Motor de plantillas y Front-end:** EJS, HTML5, CSS3, JavaScript
* **Base de datos:** MySQL, Sequelize (ORM)
* **Dashboard:** React
* **Control de versiones:** Git y GitHub

---

## Instalación y ejecución en local

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/barberomatias07/DPFS_matias_barbero.git](https://github.com/barberomatias07/DPFS_matias_barbero.git)
   cd DPFS_matias_barbero