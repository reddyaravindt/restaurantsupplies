import { useMemo } from 'react';
import { useShop } from '../useShop';
import { CATEGORIES, fmt } from '../catalog';
import type { ShopState } from '../useShop';
import { BrandHeader } from './BrandHeader';
import { CustomerForm } from './CustomerForm';
import { Stepper } from './Stepper';
import { CheckoutScreen } from './CheckoutScreen';
import { InvoiceScreen } from './InvoiceScreen';

export function DirectionC() {
  const shop = useShop();

  const grouped = useMemo(() => {
    const map: Record<string, typeof shop.filtered> = {};
    shop.filtered.forEach(p => {
      (map[p.cat] = map[p.cat] || []).push(p);
    });
    return map;
  }, [shop.filtered]);

  if (shop.placed) return <InvoiceScreen shop={shop} />;
  if (shop.stage === "checkout") return <CheckoutScreen shop={shop} />;

  const cats = ["All", ...CATEGORIES];

  return (
    <div className="lined-paper" style={{ minHeight: "100%", padding: "32px 36px 140px" }}>
      <BrandHeader tagline="Order ticket · clipboard view" />

      <CustomerForm info={shop.info} setInfo={shop.setInfo} />

      <div style={{ height: 24 }} />

      {/* Sticky search + category tabs */}
      <div style={{
        position: "sticky", top: 0, zIndex: 5,
        background: "var(--paper)", padding: "10px 0",
        borderBottom: "1.5px solid var(--ink)",
      }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 10 }}>
          <div className="sk-box" style={{ flex: "1 1 280px", display: "flex", alignItems: "center", gap: 8, padding: "8px 14px" }}>
            <span style={{ fontFamily: "var(--mono)", color: "var(--ink-3)" }}>⌕</span>
            <input
              className="sk-input" style={{ border: "none", fontSize: 16 }}
              placeholder="Search products..." value={shop.search}
              onChange={(e) => shop.setSearch(e.target.value)}
            />
            {shop.search && (
              <button type="button" className="sk-btn small ghost" onClick={() => shop.setSearch("")}>clear</button>
            )}
          </div>
        </div>
        <div className="sk-tabs">
          {cats.map(c => (
            <button
              key={c}
              type="button"
              className={"sk-tab " + (shop.activeCat === c ? "active" : "")}
              onClick={() => shop.setActiveCat(c)}
            >{c}</button>
          ))}
        </div>
      </div>

      {/* Products grouped by category */}
      <div style={{ marginTop: 20 }}>
        {Object.entries(grouped).map(([cat, items]) => (
          <section key={cat} style={{ marginBottom: 28 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 8 }}>
              <h2 className="sk-handwritten" style={{ fontSize: 26, margin: 0 }}>{cat}</h2>
              <span className="sk-tag">{items.length} items</span>
              <div style={{ flex: 1, borderBottom: "1.5px dashed var(--rule)", marginBottom: 6 }} />
            </div>
            <div className="sk-box" style={{ padding: 0, overflow: "hidden" }}>
              {items.map((p, i) => {
                const q = shop.qty[p.id] || 0;
                return (
                  <div key={p.id} style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 80px 90px 130px 80px",
                    alignItems: "center", gap: 12,
                    padding: "10px 14px",
                    borderBottom: i < items.length - 1 ? "1px dashed var(--rule)" : "none",
                    background: q > 0 ? "rgba(214,90,42,0.06)" : "transparent",
                  }}>
                    <div style={{ fontSize: 15 }}>{p.name}</div>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)", textAlign: "right" }}>
                      {p.perCase}/cs
                    </span>
                    <span className="sk-price" style={{ textAlign: "right" }}>{fmt(p.price)}</span>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <Stepper
                        value={q}
                        onDec={() => shop.dec(p.id)}
                        onInc={() => shop.inc(p.id)}
                        onSet={(v) => shop.setQ(p.id, v)}
                      />
                    </div>
                    <span className="sk-price" style={{
                      textAlign: "right",
                      color: q > 0 ? "var(--accent)" : "var(--ink-3)",
                      fontSize: 15,
                    }}>
                      {q > 0 ? fmt(p.price * q) : "—"}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
        {shop.filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: 60, color: "var(--ink-3)", fontStyle: "italic" }}>
            ~ no products match ~
          </div>
        )}
      </div>

      <BottomTotals shop={shop} />
    </div>
  );
}

function BottomTotals({ shop }: { shop: ShopState }) {
  const { lineItems, subtotal, shipping, taxAmt, total, itemCount, goToCheckout, info, tax } = shop;
  const day = info.deliveryDate
    ? ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][new Date(info.deliveryDate + "T00:00:00").getDay()]
    : null;

  return (
    <div style={{
      position: "fixed", left: 0, right: 0, bottom: 0,
      background: "var(--paper)",
      borderTop: "2px solid var(--ink)",
      boxShadow: "0 -4px 0 0 var(--rule)",
      padding: "14px 36px",
      zIndex: 10,
    }}>
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 20, alignItems: "center" }}>
        <div>
          <div className="sk-handwritten" style={{ fontSize: 22 }}>Total due</div>
          <div className="sk-tag">{itemCount} items · {lineItems.length} SKUs</div>
        </div>
        <div className="sk-tag" style={{ textAlign: "left", lineHeight: 1.6 }}>
          <span style={{ marginRight: 12 }}>Subtotal {fmt(subtotal)}</span>
          <span style={{ marginRight: 12 }}>
            Shipping{" "}
            {shipping === 0
              ? <b style={{ color: "var(--accent)" }}>FREE ({day})</b>
              : fmt(shipping) + " · " + (day || "—")}
          </span>
          <span>Tax ({tax}%) {fmt(taxAmt)}</span>
        </div>
        <div className="sk-handwritten" style={{ fontSize: 32, color: "var(--accent)" }}>
          {fmt(total)}
        </div>
        <button
          type="button"
          className="sk-btn primary"
          onClick={goToCheckout}
          disabled={lineItems.length === 0}
          style={{ opacity: lineItems.length === 0 ? 0.5 : 1 }}
        >
          🛒 Checkout cart →
        </button>
      </div>
    </div>
  );
}
