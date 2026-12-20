import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { Currency, CURRENCIES } from "../data/data";

type Toast = { id: number; title: string; msg?: string };
export type SavedBooking = {
  ref: string; hotelId: string; hotelName: string; destination: string; country: string;
  roomId: string; roomName: string; roomCategory: string;
  checkin: string; checkout: string; nights: number;
  adults: number; children: number; rooms: number;
  addons: string[]; promoCode: string; total: number; currency: Currency;
  createdAt: string;
};
type Ctx = {
  theme: "light" | "dark"; toggleTheme: () => void;
  currency: Currency; setCurrency: (currency: Currency) => void;
  favorites: string[]; toggleFav: (key: string, label: string) => void; isFav: (key: string) => boolean;
  bookings: SavedBooking[]; addBooking: (booking: SavedBooking) => void; removeBooking: (ref: string) => void;
  recent: string[]; pushRecent: (hotelId: string) => void; clearRecent: () => void;
  toasts: Toast[]; toast: (title: string, msg?: string) => void; dismiss: (id: number) => void;
  resetDemo: () => void;
};
const AppCtx = createContext<Ctx | null>(null);

function load<T>(k: string, fb: T): T { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } }

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light"|"dark">(() => {
    const saved = (() => { try { return JSON.parse(localStorage.getItem("luxestay-theme") || "null"); } catch { return null; } })();
    if (saved === "light" || saved === "dark") return saved;
    // First visit: honour the operating system colour-scheme preference
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
    return "light";
  });
  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = load<Currency>("luxestay-currency", "USD");
    return CURRENCIES.some(item=>item.code===saved) ? saved : "USD";
  });
  const [favorites, setFavorites] = useState<string[]>(() => load("luxestay-favorites", []));
  const [bookings, setBookings] = useState<SavedBooking[]>(() => load<SavedBooking[]>("luxestay-bookings", []));
  const [recent, setRecent] = useState<string[]>(() => load<string[]>("luxestay-recent", []));
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("luxestay-theme", JSON.stringify(theme));
  }, [theme]);
  useEffect(() => { localStorage.setItem("luxestay-favorites", JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem("luxestay-currency", JSON.stringify(currency)); }, [currency]);
  useEffect(() => { localStorage.setItem("luxestay-bookings", JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem("luxestay-recent", JSON.stringify(recent)); }, [recent]);

  const toast = (title: string, msg?: string) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t.slice(-3), { id, title, msg }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3800);
  };
  const toggleFav = (key: string, label: string) => {
    setFavorites(f => {
      const has = f.includes(key);
      toast(has ? "Removed from wishlist" : "Saved to wishlist", label);
      return has ? f.filter(x => x !== key) : [...f, key];
    });
  };
  const addBooking = (booking: SavedBooking) => setBookings(list => [booking, ...list].slice(0, 20));
  const removeBooking = (ref: string) => {
    setBookings(list => list.filter(b => b.ref !== ref));
    toast("Demo reservation removed", ref);
  };
  const pushRecent = (hotelId: string) => setRecent(list => [hotelId, ...list.filter(id => id !== hotelId)].slice(0, 6));
  const clearRecent = () => { setRecent([]); toast("Recently viewed cleared"); };

  const resetDemo = () => {
    ["luxestay-favorites","luxestay-theme","luxestay-booking","luxestay-currency","luxestay-bookings","luxestay-recent"]
      .forEach(k => localStorage.removeItem(k));
    setFavorites([]); setTheme("light"); setCurrency("USD"); setBookings([]); setRecent([]);
    toast("Demo data reset", "Wishlist, bookings, recently viewed, theme and currency cleared.");
  };

  const value = useMemo(() => ({
    theme, toggleTheme: () => setTheme(t => t === "light" ? "dark" : "light"), currency, setCurrency,
    favorites, toggleFav, isFav: (k: string) => favorites.includes(k),
    bookings, addBooking, removeBooking,
    recent, pushRecent, clearRecent,
    toasts, toast, dismiss: (id: number) => setToasts(t => t.filter(x => x.id !== id)), resetDemo,
  }), [theme, currency, favorites, bookings, recent, toasts]);

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
export const useApp = () => { const c = useContext(AppCtx); if (!c) throw new Error("useApp outside provider"); return c; };
