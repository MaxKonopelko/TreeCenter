# 🌲 Tree Center UI — Component Library v2

A full-featured React component library modeled on [The Tree Center](https://www.thetreecenter.com), built with **Vite 5** + **Storybook 7** + **React Router 6**.

---

## 🚀 Quick Start

```bash
npm install

npm run dev        # Full app → http://localhost:5173
npm run storybook  # Component explorer → http://localhost:6006
npm run build      # Production build
```

---

## 📁 Project Structure

```
src/
├── tokens/                    # 🎨 Design tokens (colors, spacing, type…)
├── context/
│   └── AppContext.jsx          # Global cart + wishlist + toasts
├── hooks/
│   ├── useCart.js             # Cart CRUD + subtotal + count
│   ├── useWishlist.js         # Toggle + isWished
│   ├── useToast.js            # success / error / info
│   └── useLocalStorage.js     # Persists state across refreshes
├── components/
│   ├── atoms/                 # Button Badge StarRating Toggle Input Select Skeleton Toast
│   ├── molecules/             # ProductCard Breadcrumb FilterGroup ZonePicker SizeSelector QtySelector EmptyState
│   ├── organisms/             # Header NavBar CatalogSidebar ProductGrid CartSummary Footer LiveChat
│   └── pages/                 # Layout HomePage CategoryPage ProductPage CartPage AccountPage
├── data/
│   └── plants.js              # Mock data: PLANTS SIZES CATEGORIES
└── stories/                   # Storybook stories (atoms / molecules / organisms)
```

---

## 🎨 Design Tokens

```js
import { tokens as t } from '../../tokens';

// Colors
t.color.navy        // #1c2b3a — nav/footer
t.color.red         // #e8472a — CTAs, sale
t.color.teal        // #4a9a8c — active states
t.color.orange      // #d4611a — links

// Typography
t.font.serif        // Georgia (headings)
t.font.sans         // Helvetica Neue (body)
t.fontSize.base     // 13px
t.fontSize['5xl']   // 44px

// Spacing (4px grid)
t.space[4]          // 16px
t.space[8]          // 32px

// Shadows, radius, transitions, z-index…
t.shadow.md
t.radius.lg
t.transition.fast
t.z.sticky
```

---

## 🧩 Hooks

```js
import { useCart, useWishlist, useToast } from './src/hooks';

// Cart — persisted to localStorage
const { cart, addToCart, removeFromCart, updateQty, count, subtotal } = useCart();
addToCart({ ...plant, selectedSize: '5 Gallon', price: 54.50, qty: 2 });

// Wishlist — persisted to localStorage
const { toggle, isWished } = useWishlist();
toggle(plant.id);
isWished(plant.id); // → true | false

// Toast notifications
const toast = useToast();
toast.success('Plant added to cart! 🌲');
toast.error('Something went wrong');
toast.info('Item removed');
```

All hooks require `<AppProvider>` in the tree (already in `App.jsx`).

---

## 🧩 Component Quick Reference

### Atoms
```jsx
<Button variant="primary|secondary|navy|teal|ghost|link" size="xs|sm|md|lg|xl"
        fullWidth loading disabled type="button|submit" icon={<Icon/>}>
  Add to Cart
</Button>

<Badge label="Up to 22% off!" preset="sale|outOfStock|new|tag|topRated"/>
<StarRating rating={4.8} reviews={1923} size={14}/>
<Toggle on={true} onToggle={fn} label="Location"/>
<Input label="Email" type="email" placeholder="..." value={v} onChange={fn}/>
<Skeleton width="100%" height={120} radius={8}/>
<ToastContainer/>   {/* place once in Layout */}
```

### Molecules
```jsx
<ProductCard plant={plant}/>   {/* wishlist & navigation built-in */}
<Breadcrumb items={[{ label:'Home', onClick: fn }, { label:'Thuja Trees' }]}/>
<ZonePicker selected={[5,6]} onToggle={fn}/>
<SizeSelector sizes={SIZES} basePrice={19.50} selected={0} onSelect={fn}/>
<QtySelector value={2} onChange={fn} min={1} max={99}/>
<FilterGroup title="Growth Rate" options={['Slow','Medium','Fast']} defaultOpen/>
<EmptyState title="No results" message="..." action={fn} actionLabel="Clear Filters"/>
```

### Organisms
```jsx
<Header/>           {/* search + logo + cart badge — sticky */}
<NavBar/>           {/* nav links — active state from URL */}
<CatalogSidebar resultCount={14} sort={s} onSortChange={fn} zones={[]} onZoneToggle={fn}/>
<ProductGrid plants={plants} columns={4} loading emptyTitle="..." onEmptyAction={fn}/>
<CartSummary subtotal={89.50} onContinue={fn}/>
<Footer/>           {/* newsletter + links + social + payment */}
<LiveChat/>
```

### Pages (route-aware)
```jsx
// All pages use React Router hooks internally
<Route path="/"                element={<HomePage/>}/>
<Route path="/category/:catId" element={<CategoryPage/>}/>
<Route path="/product/:id"     element={<ProductPage/>}/>
<Route path="/cart"            element={<CartPage/>}/>
<Route path="/account"         element={<AccountPage/>}/>
```

---

## ➕ Adding a New Page

```jsx
// src/components/pages/BlogPage.jsx
import { useNavigate }  from 'react-router-dom';
import { tokens as t }  from '../../tokens';
import { Button }       from '../atoms/Button';
import { Breadcrumb }   from '../molecules/Breadcrumb';

export function BlogPage() {
  const navigate = useNavigate();
  return (
    <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`0 ${t.space[8]}px` }}>
      <Breadcrumb items={[{ label:'Home', onClick: () => navigate('/') }, { label:'Blog' }]}/>
      <h1 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['5xl'], color: t.color.dark }}>
        Plant Care Blog
      </h1>
      <Button variant="primary">Read Articles</Button>
    </div>
  );
}

// src/App.jsx — add route:
<Route path="/blog" element={<BlogPage/>}/>
```

---

## ✅ What's included (v2 improvements)

| Feature | Status |
|---------|--------|
| React Router 6 — real URLs | ✅ |
| Cart persisted to localStorage | ✅ |
| Wishlist persisted to localStorage | ✅ |
| `useCart` / `useWishlist` / `useToast` hooks | ✅ |
| Toast notification system | ✅ |
| Skeleton loading placeholders | ✅ |
| EmptyState component | ✅ |
| Footer (pixel-perfect, with newsletter) | ✅ |
| NavBar active state from URL | ✅ |
| Cart badge count in Header | ✅ |
| Sticky Header + NavBar | ✅ |
| Functional sort + zone filter in Catalog | ✅ |
| All magic numbers → tokens | ✅ |
| Storybook stories for all new components | ✅ |
| Build passes ✓ (256KB gzipped 78KB) | ✅ |
