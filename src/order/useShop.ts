import { useState, useMemo } from 'react';
import { CATALOG, calcShipping, TAX_RATE, FLAT_SHIPPING, fmt } from './catalog';
import type { Product } from './catalog';

export interface CustomerInfo {
  business: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  deliveryDate: string;
}

export interface LineItem extends Product {
  cases: number;
  lineTotal: number;
}

export interface PlacedOrder {
  number: string;
  placedAt: Date;
  info: CustomerInfo;
  lines: LineItem[];
  subtotal: number;
  shipping: number;
  taxAmt: number;
  total: number;
  taxRate: number;
}

export type Stage = 'shop' | 'checkout';

type QtyMap = Record<string, number>;

export interface ShopState {
  info: CustomerInfo;
  setInfo: (info: CustomerInfo) => void;
  qty: QtyMap;
  setQ: (id: string, v: string | number) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  search: string;
  setSearch: (s: string) => void;
  activeCat: string;
  setActiveCat: (c: string) => void;
  filtered: Product[];
  lineItems: LineItem[];
  subtotal: number;
  shipping: number;
  taxAmt: number;
  total: number;
  itemCount: number;
  placed: PlacedOrder | null;
  placeOrder: () => void;
  reset: () => void;
  tax: number;
  flatShip: number;
  stage: Stage;
  goToCheckout: () => void;
  backToShop: () => void;
  removeLine: (id: string) => void;
}

// Re-export for convenience in components
export { fmt };

export function useShop(): ShopState {
  const [info, setInfo] = useState<CustomerInfo>({
    business: "", name: "", phone: "", email: "", address: "", deliveryDate: "",
  });
  const [qty, setQty] = useState<QtyMap>({});
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const [stage, setStage] = useState<Stage>("shop");

  const tax = TAX_RATE;
  const flatShip = FLAT_SHIPPING;

  const setQ = (id: string, v: string | number) => {
    const n = Math.max(0, parseInt(String(v || 0), 10) || 0);
    setQty(prev => {
      const next = { ...prev };
      if (n === 0) delete next[id]; else next[id] = n;
      return next;
    });
  };

  const inc = (id: string) => setQ(id, (qty[id] || 0) + 1);
  const dec = (id: string) => setQ(id, Math.max(0, (qty[id] || 0) - 1));

  const filtered = useMemo<Product[]>(() => {
    const s = search.trim().toLowerCase();
    return CATALOG.filter(p =>
      (activeCat === "All" || p.cat === activeCat) &&
      (!s || p.name.toLowerCase().includes(s) || p.cat.toLowerCase().includes(s))
    );
  }, [search, activeCat]);

  const lineItems = useMemo<LineItem[]>(() => {
    return Object.entries(qty).map(([id, cases]) => {
      const p = CATALOG.find(x => x.id === id)!;
      return { ...p, cases, lineTotal: p.price * cases };
    });
  }, [qty]);

  const subtotal = lineItems.reduce((s, l) => s + l.lineTotal, 0);
  const shipping = calcShipping(info.deliveryDate);
  const taxAmt = subtotal * (tax / 100);
  const total = subtotal + shipping + taxAmt;
  const itemCount = lineItems.reduce((s, l) => s + l.cases, 0);

  function goToCheckout() {
    if (!info.business || !info.name || !info.phone || !info.email || !info.address || !info.deliveryDate) {
      alert("Please fill in business name, contact name, phone, email, address, and delivery date first.");
      return;
    }
    if (lineItems.length === 0) {
      alert("Please add at least one item to your order.");
      return;
    }
    setStage("checkout");
    window.scrollTo(0, 0);
  }

  function backToShop() {
    setStage("shop");
    window.scrollTo(0, 0);
  }

  function removeLine(id: string) {
    setQty(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function placeOrder() {
    if (!info.business || !info.name || !info.phone || !info.email || !info.address || !info.deliveryDate || lineItems.length === 0) {
      alert("Please fill all customer info and add at least one item.");
      return;
    }
    const num = "VG-" + new Date().getFullYear() + "-" + Math.floor(10000 + Math.random() * 90000);
    setPlaced({
      number: num,
      placedAt: new Date(),
      info: { ...info },
      lines: [...lineItems],
      subtotal, shipping, taxAmt, total, taxRate: tax,
    });
    window.scrollTo(0, 0);
  }

  function reset() {
    setPlaced(null);
    setStage("shop");
    setQty({});
    setInfo({ business: "", name: "", phone: "", email: "", address: "", deliveryDate: "" });
    setSearch("");
    setActiveCat("All");
  }

  return {
    info, setInfo, qty, setQ, inc, dec, search, setSearch,
    activeCat, setActiveCat, filtered, lineItems,
    subtotal, shipping, taxAmt, total, itemCount,
    placed, placeOrder, reset, tax, flatShip,
    stage, goToCheckout, backToShop, removeLine,
  };
}
