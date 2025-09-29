## PIMJO - Premium Electronics Store (Admin + Storefront)

Next.js App Router project featuring an e-commerce storefront and an admin dashboard with authentication, role-based access, modular UI components, and a mock backend via in-memory APIs.

### Tech Stack
- Next.js 15 (App Router), TypeScript, React
- Tailwind CSS (dark mode via class strategy)
- NextAuth (Credentials + Google), JWT session strategy
- Zustand for client state (auth, cart, language, currency, favorites, search)

---

## Features

### Authentication & Authorization
- Login with credentials and Google OAuth.
- JWT-based sessions; role persisted in token and session.
- Admin-only routes protected by middleware: `'/dashboard/**'`, `'/products/**'`.
- `PrivateRoute` enforces client-side auth state.

### Dashboard
- Responsive header (mobile + desktop), search, notifications, profile menu, theme toggle.
- Collapsible sidebar with active state, mobile close, proper z-index.
- Dark mode toggle (persists), applies to all dashboard components.
- Users page: search, filter by role/status, table, role toggle, loading/error states.
- Orders page: filter by status/payment/date, table, formatting helpers.
- Products page: table shows image/name/variants/category/price/status; newest first.
- Product modal: extracted component with React Hook Form + Zod validation.
- Charts: bar/line charts with mobile horizontal scroll where needed.
- Statistics and KPI cards with mobile layout fixes.

### Storefront
- Global top bar with language/currency, auth-aware user menu.
- Navbar with mobile sidebar, actions, and profile menu.
- Cart sidebar, favorites popover, search popup.

### State & UX
- Global stores: `authStore`, `cartStore`, `favoritesStore`, `searchStore`, `languageStore`, `currencyStore`.
- Keyboard shortcut: focus search with ⌘/Ctrl + K.
- Outside-click handling for dropdowns/popovers.
- Mobile-first layouts; overflow handling and safe area spacing.

---

## API (Mock, In-Memory)

Base: `/api`

### Auth
- `POST /api/auth/[...nextauth]` – NextAuth entry.
- `GET /api/auth/session` – Session info.

### Users
- `GET /api/users` – List users.
- `PUT /api/users/:id` – Update user (e.g., role/status).

### Products
- `GET /api/products` – List products. Includes `variants`.
- `POST /api/products` – Create product: `{ name, category, price, stock, variants?, description?, image? }`.
- `GET /api/products/:id` – Get product by id.
- `PUT /api/products/:id` – Update product fields including `variants`.

### Orders
- `GET /api/orders` – List orders (mock data).

### Stats
- `GET /api/stats` – Dashboard KPIs.

Note: Data is held in-memory per server instance; restarting the dev server resets data.

---

## Key Files & Modules

### Auth
- `lib/auth.ts` – NextAuth configuration, providers, callbacks (jwt/session), role handling.
- `middleware.ts` – Protects `'/dashboard/**'` and `'/products/**'` and redirects non-admins.
- `types/next-auth.d.ts` – Module augmentation to include `user.id` and `user.role`.

### Dashboard Components
- `app/components/DashboardHeader.tsx` – Theme toggle, notifications, profile, search.
- `app/components/DashboardSidebar.tsx` – Collapsible sidebar with active item.
- `app/components/ProductsTable.tsx` + `ProductModal.tsx` – Product CRUD UI.
- `app/components/orders/*` – Orders filters and table.
- `app/components/users/*` – Users filters and table.
- `app/components/ChartCards.tsx`, `StatisticsCard.tsx`, `KPICards.tsx`, `MonthlyTargetCard.tsx`, `DataTableCards.tsx` – Cards and charts.

### Storefront Components
- `components/*` – Cart, favorites, notifications, search, i18n provider, etc.

### Stores
- `store/*.ts` – Zustand stores for app state.

---

## Development

### Prerequisites
- Node.js 18+
- Environment variables for NextAuth (Google OAuth, NEXTAUTH_SECRET)

### Setup
```bash
npm install
npm run dev
# http://localhost:3000
```

### Environment
Create `.env.local`:
```
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
NEXTAUTH_SECRET=...
```

---

## Design & Conventions
- Tailwind v4, dark mode via `html.dark` class.
- No `any` in code; strict TypeScript.
- Self-documenting naming; DRY and KISS principles.
- No console logs in production paths.

---

## Shortcuts & Tips
- Toggle theme in dashboard header (persists to localStorage).
- Search focus: ⌘/Ctrl + K.
- Mobile: popovers close on outside click; date pickers stay within viewport.

---

## Limitations
- APIs are mock/in-memory; not backed by a database.
- Images are static under `public/`.

---

## License
MIT
