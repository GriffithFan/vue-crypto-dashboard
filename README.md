# Vue Crypto Dashboard

[![CI](https://github.com/GriffithFan/vue-crypto-dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/GriffithFan/vue-crypto-dashboard/actions/workflows/ci.yml)

Panel de precios de criptomonedas sobre la API pública de CoinGecko. Proyecto de
práctica con Vue 3 y TypeScript.

## Qué hace

- **Listado de mercado** con precio, variación y capitalización, y buscador.
- **Ficha por moneda** con gráfico de precio histórico (24 h, 7 d, 30 d, 1 año) hecho
  con Chart.js.
- **Watchlist propia**, que se guarda en `localStorage` y sobrevive al recargar.
- **Monedas en tendencia** y estadísticas generales del mercado.
- **Refresco automático** cada 60 segundos, con un limitador que espacia las llamadas
  1,5 s para no chocar contra el límite de la API pública.

## Qué no tiene (todavía)

CoinGecko público no ofrece WebSocket, así que la actualización es por *polling*, no
*push*. Tampoco hay modo claro/oscuro ni soporte offline: la interfaz es oscura fija.

## Stack

Vue 3 (Composition API) · TypeScript · Pinia · Vue Router · Chart.js · Tailwind CSS · Vite

## Cómo correrlo

```bash
npm install
npm run dev        # servidor de desarrollo
npm run build      # chequeo de tipos + build de producción
npm run lint
```

No hace falta clave de API: CoinGecko tiene un plan público sin autenticación.

## Estructura

```
src/
  components/crypto/   tarjetas, buscador, tendencias, estadísticas
  components/charts/   gráfico de precio
  components/ui/       botones, badges, spinner
  composables/         refresco automático, formateo, búsqueda
  stores/crypto.ts     estado y watchlist (Pinia)
  services/api.ts      cliente de CoinGecko con limitador de llamadas
  views/               inicio, detalle, watchlist, acerca de
```

## Licencia

MIT. Ver [LICENSE](LICENSE).
