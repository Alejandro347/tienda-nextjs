# Añil, tienda en Next.js

Tienda de productos salvadoreños hecha con Next.js 16 y TypeScript. Consume la [API de e-commerce](https://github.com/Alejandro347/ecommerce-api/tree/tienda) (Laravel 12, JWT y Stripe).

![Catálogo](docs/compra/1-catalogo.png)

## Cómo ejecutarla

Necesitas Node.js 20.9 o superior, pnpm y la API funcionando.

1. Descarga la API desde la rama `tienda`, que incluye las imágenes y la página de pago de Stripe. Sigue su [README](https://github.com/Alejandro347/ecommerce-api/tree/tienda#readme) para instalarla y poner tu clave de prueba de Stripe:

   ```bash
   git clone -b tienda https://github.com/Alejandro347/ecommerce-api.git
   ```

2. Con la API encendida, descarga la tienda:

   ```bash
   git clone https://github.com/Alejandro347/tienda-nextjs.git
   cd tienda-nextjs
   pnpm install
   cp .env.example .env.local
   ```

3. Revisa `.env.local`:

   | Variable | Valor |
   |---|---|
   | `BASE_URL` | Dirección de la API, sin `/api` al final. Por defecto, `http://localhost:8000` |

4. Compila e inicia la tienda, y abre http://localhost:3000:

   ```bash
   pnpm build
   pnpm start
   ```

   Para programar usa `pnpm dev`.

Puedes entrar con `cliente@example.com` y la clave `password`. Para pagar en modo de prueba usa la tarjeta `4242 4242 4242 4242`, una fecha futura y cualquier CVC. La `4000 0000 0000 0002` simula un rechazo.

Si la tienda no usa el puerto 3000, cambia `FRONTEND_URL` en el `.env` de la API: es adonde Stripe regresa al cliente.

## Rutas

| Ruta | Contenido | Acceso |
|---|---|---|
| `/` | Catálogo con búsqueda y páginas | Público |
| `/productos/[id]` | Detalle del producto | Público |
| `/carrito` | Carrito | Público |
| `/registro` | Crear cuenta | Público |
| `/entrar` | Iniciar sesión | Público |
| `/checkout/[id]` | Resumen y pago del pedido | Con sesión |
| `/checkout/[id]/confirmacion` | Confirmación de la compra | Con sesión |
| `/pedidos` | Historial de compras | Con sesión |

## Cómo funciona

- **Lecturas:** los Server Components piden los datos a la API. El navegador nunca se comunica con ella.
- **Cambios:** las Server Actions de `src/lib/acciones-*.ts` inician sesión, crean pedidos, los pagan y los cancelan.
- **Sesión:** el token se guarda en una cookie `httpOnly`. `src/proxy.ts` (el middleware de Next.js 16) protege las rutas privadas, renueva la cookie antes de que venza y la borra si ya no sirve.
- **Carrito:** usa Zustand y se conserva en `localStorage`.
- **Pago:** la API crea la página de pago y la tienda redirige a Stripe. Al volver, la API le pregunta a Stripe si se pagó.
- **Datos al día:** después de crear o cancelar un pedido se usan `revalidateTag` (existencias) y `revalidatePath` (historial).
- **Esperas y errores:** hay `loading.tsx` en el catálogo, el producto y el checkout; `error.tsx` con botón para reintentar en el catálogo, el checkout y el historial; y `Suspense` en el historial y en los productos relacionados.

## Endpoints que consume

| Endpoint | Uso |
|---|---|
| `POST /api/auth/register`, `login`, `refresh`, `logout` | Sesión |
| `GET /api/products`, `GET /api/products/{id}` | Catálogo |
| `POST /api/orders`, `GET /api/orders`, `GET /api/orders/{id}` | Pedidos |
| `POST /api/orders/{id}/cancel` | Cancelar un pedido |
| `POST /api/orders/{id}/checkout` | Abrir la página de pago |
| `POST /api/orders/{id}/checkout/confirm` | Confirmar el pago |

Capturas de Swagger: [endpoints](docs/swagger/1-endpoints.png), [productos](docs/swagger/2-productos.png), [detalle](docs/swagger/3-producto.png), [crear orden](docs/swagger/4-crear-orden.png) e [historial](docs/swagger/5-historial.png).

## Flujo de compra

| Producto | Carrito |
|---|---|
| ![Producto](docs/compra/2-producto.png) | ![Carrito](docs/compra/3-carrito.png) |
| **Inicio de sesión** | **Checkout** |
| ![Inicio de sesión](docs/compra/4-inicio-de-sesion.png) | ![Checkout](docs/compra/5-checkout.png) |
| **Confirmación (Stripe simulado)** | **Historial (Stripe simulado)** |
| ![Confirmación](docs/compra/6-confirmacion-stripe-simulado.png) | ![Historial](docs/compra/7-historial-stripe-simulado.png) |

El pago se probó con respuestas simuladas de Stripe, no con una cuenta real. Para pagar en la página de Stripe hace falta una clave de prueba en el `.env` de la API.

## Lighthouse

Medido en la versión de producción, en un equipo local:

| Página | Rendimiento | Accesibilidad | Prácticas recomendadas | SEO | LCP |
|---|---|---|---|---|---|
| Catálogo, celular | 100 | 100 | 100 | 100 | 1.1 s |
| Catálogo, escritorio | 100 | 100 | 100 | 100 | 0.3 s |
| Producto, celular | 100 | 100 | 100 | 100 | 1.3 s |

![Lighthouse del catálogo en celular](docs/lighthouse/catalogo-movil.png)

Los informes completos están en [`docs/lighthouse`](docs/lighthouse).
