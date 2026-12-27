import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

// Toast state lives in its own context, separate from StoreContext (cart /
// wishlist). Every add-to-cart or wishlist toggle fires a toast, and if that
// state lived in the same context as cart/wishlist, EVERY component reading
// cart/wishlist (header cart count, every product card's wishlist heart,
// etc.) would re-render each time a toast appeared or disappeared — even
// though none of that UI actually depends on the toast. Splitting it out
// means only the toast bubble itself re-renders on show/hide.
const ToastContext = createContext<{ showToast: (message: string) => void } | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  // useCallback keeps this function reference stable across renders, so
  // consumers (like StoreContext) that put it in their own memoized value
  // don't get a "changed" dependency just because the toast text changed.
  const showToast = useCallback((message: string) => {
    setToast({ message, id: Date.now() });
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast && (
        <div
          key={toast.id}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[2000] bg-[#111] border border-red text-white text-sm font-semibold tracking-wide px-6 py-3 rounded shadow-[0_10px_30px_rgba(0,0,0,0.6)] animate-[slideUp_0.3s_ease-out]"
        >
          <i className="fas fa-check-circle text-red mr-2"></i>
          {toast.message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
