import type { ReactNode } from 'react';
import type { ShopState } from '../useShop';
import { fmt } from '../useShop';
import { BrandHeader } from './BrandHeader';
import { Stepper } from './Stepper';

export function CheckoutScreen({ shop }: { shop: ShopState }) {
  const {
    info, lineItems, subtotal, shipping, taxAmt, total, itemCount,
    inc, dec, setQ, removeLine, backToShop, placeOrder, tax, flatShip,
  } = shop;

  const day = info.deliveryDate
    ? ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][new Date(info.deliveryDate + "T00:00:00").getDay()]
    : null;
  const deliveryStr = info.deliveryDate
    ? new Date(info.deliveryDate + "T00:00:00").toLocaleDateString("en-US", {
        weekday: "long", month: "long", day: "numeric", year: "numeric",
      })
    : "—";

  return (
    <div className="paper-grain" style={{ minHeight: "100%", padding: "32px 36px 40px" }}>
      <BrandHeader tagline="Review your cart before payment" />

      <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 6 }}>
        <button className="sk-btn small ghost" onClick={backToShop}>← back to shop</button>
        <div className="sk-tag">step 2 of 3 · review</div>
      </div>
      <h1 className="sk-handwritten" style={{ fontSize: 42, margin: "8px 0 4px" }}>
        Your <span className="scribble-underline">cart</span>
      </h1>
      <div className="sk-tag" style={{ marginBottom: 22 }}>
        {itemCount} items · {lineItems.length} SKUs · adjust quantities or remove items below
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 28, alignItems: "start" }}>
        {/* LEFT — line items + ship-to */}
        <div>
          {lineItems.length === 0 ? (
            <div className="sk-box dashed" style={{ padding: 60, textAlign: "center" }}>
              <div className="sk-handwritten" style={{ fontSize: 26, color: "var(--ink-3)" }}>~ your cart is empty ~</div>
              <button className="sk-btn primary" style={{ marginTop: 16 }} onClick={backToShop}>Back to shop →</button>
            </div>
          ) : (
            <div className="sk-box shadow" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 90px 150px 100px 40px",
                alignItems: "center", gap: 12,
                padding: "10px 16px",
                background: "var(--paper-2)",
                borderBottom: "1.5px solid var(--ink)",
                fontFamily: "var(--label)", fontSize: 11,
                letterSpacing: 0.5, textTransform: "uppercase" as const,
                color: "var(--ink-2)",
              }}>
                <div>Item</div>
                <div style={{ textAlign: "right" }}>Unit</div>
                <div style={{ textAlign: "center" }}>Qty (cases)</div>
                <div style={{ textAlign: "right" }}>Line total</div>
                <div />
              </div>
              {lineItems.map((l, i) => (
                <div key={l.id} style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 90px 150px 100px 40px",
                  alignItems: "center", gap: 12,
                  padding: "12px 16px",
                  borderBottom: i < lineItems.length - 1 ? "1px dashed var(--rule)" : "none",
                }}>
                  <div>
                    <div style={{ fontSize: 15, lineHeight: 1.25 }}>{l.name}</div>
                    <div className="sk-tag" style={{ marginTop: 2 }}>{l.cat} · {l.perCase}/case</div>
                  </div>
                  <span className="sk-price" style={{ textAlign: "right" }}>{fmt(l.price)}</span>
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <Stepper
                      value={l.cases}
                      onDec={() => dec(l.id)}
                      onInc={() => inc(l.id)}
                      onSet={(v) => setQ(l.id, v)}
                    />
                  </div>
                  <span className="sk-price" style={{ textAlign: "right", color: "var(--accent)" }}>
                    {fmt(l.lineTotal)}
                  </span>
                  <RemoveButton onClick={() => {
                    if (confirm("Remove " + l.name + " from your cart?")) removeLine(l.id);
                  }} />
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button className="sk-btn ghost small" onClick={backToShop}>+ add more items</button>
            <div className="sk-tag">prices in USD · per case</div>
          </div>

          {/* Ship-to summary */}
          <div className="sk-box shadow lined-paper" style={{ padding: 20, marginTop: 24 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10 }}>
              <div className="sk-handwritten" style={{ fontSize: 22 }}>Ship to & contact</div>
              <button className="sk-btn small ghost" onClick={backToShop}>edit</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, marginBottom: 12 }}>
              <Field label="Business" value={info.business} />
              <Field label="Name" value={info.name} />
              <Field label="Phone" value={info.phone} />
              <Field label="Email" value={info.email} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
              <Field label="Delivery address" value={info.address} />
              <Field
                label="Delivery date"
                value={deliveryStr}
                hint={shipping === 0
                  ? <span style={{ color: "var(--accent)", fontWeight: 700 }}>✓ {day} — free shipping</span>
                  : <span style={{ color: "var(--ink-3)" }}>{day} — flat ${flatShip}</span>}
              />
            </div>
          </div>
        </div>

        {/* RIGHT — payment summary */}
        <div className="sk-box shadow paper-grain" style={{ padding: 22, position: "sticky", top: 16 }}>
          <div className="sk-handwritten" style={{ fontSize: 26, marginBottom: 4 }}>Payment summary</div>
          <div className="sk-tag" style={{ marginBottom: 12 }}>review before placing order</div>

          <SummaryRow label="Items" hint={itemCount + " cases"} value={fmt(subtotal)} />
          <SummaryRow
            label="Shipping"
            hint={day ? (shipping === 0 ? "free · " + day : day + " · flat") : "select delivery date"}
            value={shipping === 0 ? <b style={{ color: "var(--accent)" }}>FREE</b> : fmt(shipping)}
          />
          <SummaryRow label="Tax" hint={tax + "%"} value={fmt(taxAmt)} />

          <hr className="sk-rule" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "6px 0" }}>
            <div className="sk-handwritten" style={{ fontSize: 22 }}>Total due</div>
            <div className="sk-handwritten" style={{ fontSize: 30, color: "var(--accent)" }}>
              {fmt(total)}
            </div>
          </div>

          <hr className="sk-divider" />

          <div className="sk-label" style={{ marginTop: 4 }}>Payment method</div>
          <div className="sk-box dashed" style={{ padding: 12, marginTop: 4, marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 14 }}>Card on file</div>
                <div className="sk-tag">•••• •••• •••• 4242</div>
              </div>
              <button type="button" className="sk-btn small ghost">change</button>
            </div>
          </div>

          <button
            type="button"
            className="sk-btn primary"
            style={{ width: "100%", fontSize: 18 }}
            disabled={lineItems.length === 0}
            onClick={placeOrder}
          >
            Pay {fmt(total)} & place order →
          </button>
          <div className="sk-tag" style={{ textAlign: "center", marginTop: 10, lineHeight: 1.4 }}>
            invoice will be emailed to {info.email || "—"}<br />
            Vihari Global LLC · est. order ticket
          </div>
        </div>
      </div>
    </div>
  );
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Remove from cart"
      style={{
        width: 32, height: 32,
        border: "1.5px solid var(--ink)",
        borderRadius: "50% 48% 52% 50%",
        background: "var(--paper)",
        cursor: "pointer",
        fontFamily: "var(--hand)", fontSize: 16, fontWeight: 700,
        color: "var(--ink)",
        display: "flex", alignItems: "center", justifyContent: "center",
        lineHeight: 1,
        transition: "background 0.1s, color 0.1s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--accent)";
        e.currentTarget.style.color = "var(--paper)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "var(--paper)";
        e.currentTarget.style.color = "var(--ink)";
      }}
    >×</button>
  );
}

function Field({ label, value, hint }: { label: string; value: string; hint?: ReactNode }) {
  return (
    <div>
      <div className="sk-label">{label}</div>
      <div style={{ fontSize: 15, lineHeight: 1.3 }}>
        {value || <span style={{ color: "var(--ink-3)" }}>—</span>}
      </div>
      {hint && <div style={{ fontSize: 12, marginTop: 2 }}>{hint}</div>}
    </div>
  );
}

function SummaryRow({ label, value, hint }: { label: string; value: ReactNode; hint?: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "5px 0" }}>
      <div>
        <span style={{ fontSize: 16 }}>{label}</span>
        {hint && <span className="sk-tag" style={{ marginLeft: 6 }}>{hint}</span>}
      </div>
      <span className="sk-price">{value}</span>
    </div>
  );
}
