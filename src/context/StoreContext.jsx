import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { ToastProvider, useToast } from "./ToastContext";

const StoreContext = createContext(null);

function loadJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function StoreProviderInner({ children }) {
  const [cart, setCart] = useState(() => loadJSON("racecore_cart", []));
  const [wishlist, setWishlist] = useState(() => loadJSON("racecore_wishlist", []));
  const { showToast } = useToast();

  useEffect(() => {
    window.localStorage.setItem("racecore_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem("racecore_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Every handler is wrapped in useCallback so its reference stays stable
  // across renders. That, combined with memoizing the context value below,
  // means components consuming useStore only re-render when cart/wishlist
  // actually change — not on every StoreProvider render.
  const addToCart = useCallback(
    (product, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.id === product.id ? { ...i, qty: i.qty + qty } : i
          );
        }
        return [...prev, { id: product.id, qty }];
      });
      showToast(`${product.title} added to cart`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQty = useCallback(
    (id, qty) => {
      if (qty < 1) return removeFromCart(id);
      setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`${product.title} removed from wishlist`);
          return prev.filter((id) => id !== product.id);
        }
        showToast(`${product.title} added to wishlist`);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((id) => wishlist.includes(id), [wishlist]);

  const cartCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.qty, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartCount,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isWishlisted,
      showToast,
    }),
    [
      cart,
      wishlist,
      cartCount,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isWishlisted,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function StoreProvider({ children }) {
  return (
    <ToastProvider>
      <StoreProviderInner>{children}</StoreProviderInner>
    </ToastProvider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
