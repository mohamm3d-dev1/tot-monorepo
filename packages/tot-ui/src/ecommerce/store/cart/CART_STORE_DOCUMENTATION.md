# Cart Store Documentation

## Overview
This document provides comprehensive documentation for the cart store system in the TOT-UI project. The cart system is built using **Zustand** (not Redux) and provides a lightweight state management solution for shopping cart functionality.

## Architecture

### Store Structure
```
src/ecommerce/
├── store/
│   ├── cart/
│   │   ├── slice.ts      # Cart Zustand slice with actions and state
│   │   ├── state.ts      # Cart state type definitions and initial values
│   │   └── index.ts      # Cart store exports
│   ├── store.ts          # Main Zustand store configuration
│   └── state.ts          # Root state type definitions
```

## Cart State

### State Interface
The cart state is defined in `src/ecommerce/store/cart/state.ts`:

```typescript
export interface CartState {
  cart: {
    default?: GDTO.ICartDTO;           // The actual cart data
    isLoaded: boolean;                 // Loading state flag
    changeDefaultCart: (action: GDTO.ICartDTO) => void;  // Update cart action
    reload: () => void;                // Reload cart action
    getGifts: (associatedProductId?: string) => {
      gifts?: Array<GDTO.IGiftItemTypeDTO>;
      availableGifts?: Array<GDTO.IGiftItemTypeDTO>;
    } | undefined;                    // Gift management
  };
}
```

### Initial Values
```typescript
export const initialValues: CartState = {
  cart: {
    isLoaded: false,
    changeDefaultCart: (action: GDTO.ICartDTO) => {},
    reload: () => {},
    getGifts: () => undefined,
  },
};
```

## Cart Actions

### Available Actions

#### `changeDefaultCart(action: GDTO.ICartDTO)`
Updates the default cart with new cart data.

**Parameters:**
- `action`: GDTO.ICartDTO object containing the new cart data

**Usage:**
```typescript
const { changeDefaultCart } = useCartStore((state) => state.cart);
changeDefaultCart(newCartData);
```

#### `reload()`
Triggers a reload of the cart data.

**Usage:**
```typescript
const { reload } = useCartStore((state) => state.cart);
reload();
```

#### `getGifts(associatedProductId?: string)`
Retrieves gift information for products.

**Parameters:**
- `associatedProductId` (optional): Specific product ID to filter gifts

**Returns:**
- Object containing `gifts` and `availableGifts` arrays, or `undefined`

**Usage:**
```typescript
const { getGifts } = useCartStore((state) => state.cart);
const gifts = getGifts('product-123');
```

## Store Usage

### Basic Usage
```typescript
import { useCartStore } from '@/ecommerce/store/cart';

function CartComponent() {
  const { default: cart, isLoaded } = useCartStore((state) => state.cart);

  if (!isLoaded) {
    return <div>Loading cart...</div>;
  }

  return (
    <div>
      {cart?.items?.map(item => (
        <div key={item.id}>
          <span>{item.name}</span>
          <span>Qty: {item.quantity}</span>
          <span>${item.price}</span>
        </div>
      ))}
    </div>
  );
}
```

### Updating Cart
```typescript
import { useCartStore } from '@/ecommerce/store/cart';

function AddToCartButton({ product }) {
  const { changeDefaultCart } = useCartStore((state) => state.cart);

  const handleAddToCart = () => {
    // Create new cart with added product
    const newCart = {
      ...currentCart,
      items: [...currentCart.items, newItem]
    };
    
    changeDefaultCart(newCart);
  };

  return <button onClick={handleAddToCart}>Add to Cart</button>;
}
```

## Integration with Store

### Main Store Configuration
The cart store is integrated into the main Zustand store in `src/ecommerce/store/store.ts`:

```typescript
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { cartSlice } from './cart/slice';

export const useStore = create(
  devtools(
    (set, get) => ({
      ...cartSlice(set, get),
      // other slices...
    }),
    {
      name: 'ecommerce-store',
    }
  )
);
```

### Hook Usage
Create specific hooks for cart operations:

```typescript
// Custom hook for cart operations
export const useCartStore = () => useStore((state) => state.cart);

// Hook for cart data
export const useCartData = () => useStore((state) => state.cart.default);

// Hook for loading state
export const useCartLoading = () => useStore((state) => state.cart.isLoaded);
```

## GDTO Types Reference

### ICartDTO Interface
The cart data structure uses GDTO (Generic Data Transfer Object) types:

```typescript
interface ICartDTO {
  id: string;
  items: Array<ICartItemDTO>;
  total: number;
  subtotal: number;
  tax: number;
  shipping: number;
  discounts: Array<IDiscountDTO>;
  gifts?: Array<IGiftItemTypeDTO>;
}

interface ICartItemDTO {
  id: string;
  productId: string;
  sku: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  attributes?: Record<string, string>;
}

interface IGiftItemTypeDTO {
  id: string;
  productId: string;
  name: string;
  image?: string;
  quantity: number;
}
```

## Best Practices

1. **State Updates**: Always use the provided actions to update state
2. **Loading States**: Check `isLoaded` before accessing cart data
3. **Gift Management**: Use `getGifts()` for gift-related functionality
4. **Type Safety**: Leverage TypeScript interfaces for type safety
5. **Performance**: Zustand provides optimized re-renders by default

## Common Patterns

### Cart Initialization
```typescript
import { useEffect } from 'react';
import { useCartStore } from '@/ecommerce/store/cart';

function CartInitializer() {
  const { default: cart, reload, isLoaded } = useCartStore((state) => state.cart);

  useEffect(() => {
    if (!isLoaded) {
      reload();
    }
  }, [isLoaded, reload]);

  return null;
}
```

### Cart Summary Component
```typescript
function CartSummary() {
  const cart = useCartStore((state) => state.cart.default);
  
  if (!cart) return null;

  return (
    <div>
      <h3>Cart Summary</h3>
      <p>Items: {cart.items.length}</p>
      <p>Total: ${cart.total}</p>
      <p>Gifts: {cart.gifts?.length || 0}</p>
    </div>
  );
}
```

## Troubleshooting

### Common Issues

1. **Cart not loading**: Ensure `reload()` is called when needed
2. **TypeScript errors**: Check GDTO type imports and usage
3. **State not updating**: Verify you're using the correct store methods

### Debug Mode
Enable Zustand devtools for debugging:
```typescript
// Already enabled in store configuration
export const useStore = create(
  devtools(/* ... */)
);
```

## API Reference

### Store Methods
| Method | Parameters | Description |
|--------|------------|-------------|
| `changeDefaultCart` | `GDTO.ICartDTO` | Update the entire cart |
| `reload` | none | Trigger cart reload |
| `getGifts` | `string?` | Get gift information |

### State Properties
| Property | Type | Description |
|----------|------|-------------|
| `default` | `GDTO.ICartDTO?` | The cart data |
| `isLoaded` | `boolean` | Loading state |
